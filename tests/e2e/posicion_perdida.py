"""Un EPUB corregido cuya posición guardada ya no existe tal cual.

Pasó con un documento propio: se añadió un párrafo justo antes del que se
estaba leyendo y el que quedó en su sitio era más corto que la letra guardada.
epub.js lanzaba un error a mitad de la apertura y el libro se quedaba para
siempre en «Descargando… 100 %».

Se siembra una posición que no encaja en el libro y se abre: tiene que
abrirse, cerca de donde se iba, también con un subrayado que tampoco encaja.
"""

import io
import json
import pathlib
import tempfile
import zipfile

from playwright.sync_api import sync_playwright

import comun

r = comun.Resultado('posición perdida')

RELLENO = 'Una frase cualquiera para que el capítulo ocupe varias pantallas. ' * 12


def epub(ruta):
    """Dos capítulos; en el segundo, un párrafo corto tras mucho texto."""
    def pagina(titulo, cuerpo):
        return ('<?xml version="1.0" encoding="UTF-8"?><html xmlns="http://www.w3.org/1999/xhtml">'
                f'<head><title>{titulo}</title></head><body>{cuerpo}</body></html>')
    archivos = {
        'META-INF/container.xml': '<?xml version="1.0"?><container version="1.0" '
        'xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile '
        'full-path="c.opf" media-type="application/oebps-package+xml"/></rootfiles></container>',
        'c.opf': '<?xml version="1.0"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" '
        'unique-identifier="id"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/">'
        '<dc:identifier id="id">urn:uuid:posicion-perdida</dc:identifier><dc:title>Corregido</dc:title>'
        '<dc:language>es</dc:language></metadata><manifest>'
        '<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>'
        '<item id="c1" href="c1.xhtml" media-type="application/xhtml+xml"/>'
        '<item id="c2" href="c2.xhtml" media-type="application/xhtml+xml"/></manifest>'
        '<spine><itemref idref="c1"/><itemref idref="c2"/></spine></package>',
        'nav.xhtml': pagina('Índice', '<nav xmlns:epub="http://www.idpf.org/2007/ops" epub:type="toc">'
                            '<ol><li><a href="c1.xhtml">Uno</a></li></ol></nav>'),
        'c1.xhtml': pagina('Uno', f'<h1>Uno</h1><p>{RELLENO}</p>'),
        # /4 (body) /10 es el quinto elemento: el párrafo corto, con un <em>
        # para que tenga más de un trozo de texto, como el del caso real.
        'c2.xhtml': pagina('Dos', f'<h1>Dos</h1><p>{RELLENO}</p><p>{RELLENO}</p><p>{RELLENO}</p>'
                           '<p>Párrafo <em>muy</em> corto.</p>' + f'<p>{RELLENO}</p>' * 2),
    }
    salida = io.BytesIO()
    with zipfile.ZipFile(salida, 'w') as z:
        z.writestr('mimetype', 'application/epub+zip')
        for nombre, contenido in archivos.items():
            z.writestr(nombre, contenido)
    ruta.write_bytes(salida.getvalue())


# (caso, posición guardada, capítulo en el que tiene que abrirse)
CASOS = [
    ('letra que ya no está', 'epubcfi(/6/4!/4/10/3:259)', 1),
    ('párrafo que ya no está', 'epubcfi(/6/4!/4/40/1:20)', 1),
    ('capítulo que ya no está', 'epubcfi(/6/20!/4/2/1:5)', 0),
]


def probar(page, id_libro, caso, cfi, capitulo, modo):
    etiqueta = f'{caso}, {modo}'
    page.evaluate("""async ([id, cfi, modo]) => {
      const datos = JSON.parse(localStorage.getItem('lector.progreso') || '{"version":2,"libros":{}}');
      const ahora = new Date().toISOString();
      datos.libros[id] = { pagina: 50, paginas: 100, cfi, posicionActualizada: ahora, actualizado: ahora };
      localStorage.setItem('lector.progreso', JSON.stringify(datos));
    }""", [id_libro, cfi, modo])
    page.reload()
    page.wait_for_selector('#btn-estadisticas')
    page.wait_for_timeout(800)
    comun.abrir_libro(page, id_libro.lower())
    try:
        page.wait_for_selector('#cargando', state='hidden', timeout=6000)
    except Exception:
        r.fallo(f'[{etiqueta}] el libro no termina de abrirse')
        return
    page.wait_for_timeout(700)
    r.comprobar(page.is_visible('#vista-lector'), f'[{etiqueta}] el lector no está a la vista')
    if modo == 'continuo' and page.locator('#vista-lector.modo-continuo').count() == 0:
        page.evaluate("() => document.getElementById('btn-modo').click()")
        page.wait_for_timeout(1500)
    titulos = [marco.evaluate('() => document.title') for marco in page.frames[1:]]
    esperado = ['Uno', 'Dos'][capitulo]
    r.comprobar(esperado in titulos, f'[{etiqueta}] debería abrirse en «{esperado}» y está en {titulos}')
    page.screenshot(path=str(comun.SALIDA / f'posicion_perdida_{capitulo}_{modo}.png'))


with tempfile.TemporaryDirectory() as carpeta, comun.servidor() as base, sync_playwright() as p:
    ruta = pathlib.Path(carpeta) / 'corregido.epub'
    epub(ruta)
    nav = comun.navegador(p)
    page = comun.pagina(nav, r, base, ancho=360, alto=640, movil=True)
    comun.anadir_libro(page, ruta)
    id_libro = page.evaluate("""() => [...document.querySelectorAll('#lista-locales li[data-id-libro]')]
      .map((l) => l.dataset.idLibro).find((id) => id.toLowerCase().includes('corregido'))""")
    # Un subrayado cuyo texto ya no existe: no puede impedir que se abra.
    page.evaluate("""async (id) => {
      const anotaciones = await import('./js/anotaciones.js');
      await anotaciones.crear('local', id, { formato: 'epub', texto: 'perdido', color: 'amarillo',
        cfi: 'epubcfi(/6/4!/4/10,/3:200,/3:240)' });
      await anotaciones.crear('local', id, { formato: 'epub', texto: 'perdido', color: 'verde',
        cfi: 'epubcfi(/6/4!/4,/40/1:3,/40/1:9)' });
    }""", id_libro)
    # La segunda vuelta va en continuo: el modo se recuerda por libro.
    for modo in ('pagina', 'continuo'):
        for caso, cfi, capitulo in CASOS:
            probar(page, id_libro, caso, cfi, capitulo, modo)
    nav.close()

r.terminar()
