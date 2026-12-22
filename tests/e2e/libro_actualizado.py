"""Un libro de la nube sustituido por otra versión con el mismo nombre.

Pasó con un documento corregido: se subió la versión nueva encima de la
antigua y PageKeeper seguía enseñando la portada, el título y el autor de la
primera, que se guardaban una sola vez por libro. Además, la descarga podía
salir de la caché del navegador y abrir el texto antiguo.

Se abre la versión A, se sustituye el archivo del servidor por la B y se
vuelve a abrir: la biblioteca tiene que enseñar el título y el autor de la B,
y el texto del lector tiene que ser el de la B.

Necesita rclone. Si no está, la prueba se salta.
"""

import io
import zipfile

from playwright.sync_api import sync_playwright

import comun

r = comun.Resultado('libro actualizado')

NOMBRE = 'documento-corregido.epub'
TROZO = 'documento-corregido'


def epub(titulo, autor, frase):
    """Un EPUB 3 mínimo, con su título, su autor y una frase en el capítulo."""
    opf = f"""<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id" xml:lang="es">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="id">urn:uuid:prueba-libro-actualizado</dc:identifier>
    <dc:title>{titulo}</dc:title>
    <dc:creator>{autor}</dc:creator>
    <dc:language>es</dc:language>
    <meta property="dcterms:modified">2026-12-22T00:00:00Z</meta>
  </metadata>
  <manifest>
    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
    <item id="c1" href="c1.xhtml" media-type="application/xhtml+xml"/>
  </manifest>
  <spine><itemref idref="c1"/></spine>
</package>"""
    nav = """<?xml version="1.0" encoding="UTF-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Índice</title></head>
<body><nav epub:type="toc"><ol><li><a href="c1.xhtml">Uno</a></li></ol></nav></body></html>"""
    capitulo = f"""<?xml version="1.0" encoding="UTF-8"?>
<html xmlns="http://www.w3.org/1999/xhtml"><head><title>Uno</title></head>
<body><h1>{titulo}</h1><p>{frase}</p></body></html>"""
    contenedor = """<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles>
</container>"""
    salida = io.BytesIO()
    with zipfile.ZipFile(salida, 'w') as z:
        z.writestr('mimetype', 'application/epub+zip', compress_type=zipfile.ZIP_STORED)
        z.writestr('META-INF/container.xml', contenedor, compress_type=zipfile.ZIP_DEFLATED)
        z.writestr('OEBPS/content.opf', opf, compress_type=zipfile.ZIP_DEFLATED)
        z.writestr('OEBPS/nav.xhtml', nav, compress_type=zipfile.ZIP_DEFLATED)
        z.writestr('OEBPS/c1.xhtml', capitulo, compress_type=zipfile.ZIP_DEFLATED)
    return salida.getvalue()


def configurar_nube(page, url):
    page.click('#btn-ajustes')
    page.fill('#campo-url', url)
    page.fill('#campo-usuario', 'usuario')
    page.fill('#campo-clave', 'clave')
    page.click('#formulario-webdav button[type="submit"]')
    page.wait_for_selector('#vista-biblioteca:not(.oculto)', timeout=20000)
    page.wait_for_timeout(1500)


def abrir_de_la_nube(page):
    encontrado = page.evaluate("""(trozo) => {
      const fila = [...document.querySelectorAll('#lista-libros li[data-id-libro]')]
        .find((l) => (l.dataset.idLibro || '').toLowerCase().includes(trozo));
      if (!fila) return false;
      (fila.querySelector('.nombre') || fila).click();
      return true;
    }""", TROZO)
    if not encontrado:
        raise AssertionError('no encuentro el libro en la lista de la nube')
    page.wait_for_selector('#vista-lector:not(.oculto)', timeout=30000)
    page.wait_for_timeout(3500)


def texto_del_lector(page):
    """El texto del capítulo, que epub.js pinta dentro de su iframe."""
    textos = []
    for marco in page.frames:
        if marco == page.main_frame:
            continue
        try:
            textos.append(marco.evaluate('() => document.body ? document.body.innerText : ""'))
        except Exception:
            pass
    return ' '.join(textos)


def volver_a_la_biblioteca(page):
    page.click('#btn-volver')
    page.wait_for_selector('#vista-biblioteca:not(.oculto)', timeout=20000)
    # La lista de la nube se vuelve a pedir al servidor al recargar.
    page.reload()
    page.wait_for_selector('#vista-biblioteca:not(.oculto)', timeout=20000)
    page.wait_for_timeout(3000)


def ficha(page):
    """El título que enseña la ficha y los metadatos guardados del libro."""
    return page.evaluate("""async (trozo) => {
      const fila = [...document.querySelectorAll('#lista-libros li[data-id-libro]')]
        .find((l) => (l.dataset.idLibro || '').toLowerCase().includes(trozo));
      const almacen = await import('./js/almacen.js');
      const metadatos = fila ? await almacen.obtenerMetadatos(fila.dataset.idLibro) : null;
      return {
        nombre: fila?.querySelector('.nombre')?.textContent ?? null,
        autor: metadatos?.autor ?? null,
        firma: metadatos?.firma ?? null,
        busqueda: fila?.dataset.busqueda ?? '',
      };
    }""", TROZO)


with comun.nube_webdav() as (url, carpeta):
    if not url:
        print('rclone no está instalado: se salta la prueba del libro actualizado.')
        raise SystemExit(0)

    (carpeta / NOMBRE).write_bytes(epub('Versión primera', 'Autora Antigua', 'Frase de la primera edición.'))

    with comun.servidor() as base, sync_playwright() as p:
        nav = comun.navegador(p)
        page = comun.pagina(nav, r, base)
        configurar_nube(page, url)

        abrir_de_la_nube(page)
        r.comprobar('primera edición' in texto_del_lector(page),
                    'la primera vez el lector debería enseñar la versión A')
        volver_a_la_biblioteca(page)
        antes = ficha(page)
        r.comprobar(antes['nombre'] == 'Versión primera',
                    f'la ficha debería titularse «Versión primera» y dice {antes["nombre"]!r}')

        # Se sustituye el archivo en el servidor, con el mismo nombre.
        (carpeta / NOMBRE).write_bytes(epub('Versión segunda', 'Autora Nueva (coord.)',
                                            'Frase de la segunda edición, corregida.'))
        page.wait_for_timeout(1500)
        page.reload()
        page.wait_for_selector('#vista-biblioteca:not(.oculto)', timeout=20000)
        page.wait_for_timeout(3000)

        abrir_de_la_nube(page)
        texto = texto_del_lector(page)
        r.comprobar('segunda edición' in texto and 'primera edición' not in texto,
                    'al volver a abrirlo, el lector debería enseñar la versión B')
        volver_a_la_biblioteca(page)
        despues = ficha(page)
        r.comprobar(despues['nombre'] == 'Versión segunda',
                    f'la ficha debería titularse «Versión segunda» y dice {despues["nombre"]!r}')
        r.comprobar(despues['autor'] == 'Autora Nueva (coord.)',
                    f'el autor guardado debería ser el nuevo y es {despues["autor"]!r}')
        r.comprobar(bool(despues['firma']), 'los metadatos deberían guardar la firma del archivo')
        r.comprobar(not despues['firma'] or despues['firma'] not in despues['busqueda'],
                    'la firma interna no debería entrar en el texto de búsqueda')

        page.screenshot(path=str(comun.SALIDA / 'libro_actualizado.png'))
        nav.close()

r.terminar()
