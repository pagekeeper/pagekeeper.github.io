// Un libro puede llegar por enlace: una página enlaza un EPUB o un PDF y
// PageKeeper lo descarga y lo guarda en la biblioteca. Aquí solo están las
// comprobaciones que deciden si esa dirección es aceptable; no se toca la red
// ni la pantalla, para poder probarlas por separado.
//
// La cautela viene de que el enlace lo escribe alguien de fuera: puede llegar
// por correo o por un mensaje, y quien lo abre no siempre mira a dónde apunta.
// Por eso la dirección se acota aquí y la descarga se confirma antes, con el
// servidor a la vista.

// Un EPUB de texto rara vez pasa de unas decenas de megas; los PDF con
// imágenes sí. Este techo deja pasar un manual escaneado y corta las
// descargas que llenarían el almacenamiento del navegador sin avisar.
export const TAMANO_MAXIMO = 200 * 1024 * 1024;

// Una dirección más larga que esto no es un enlace a un archivo, es otra cosa.
const LARGO_MAXIMO_URL = 2000;

// El mismo límite que usa la biblioteca para los nombres que entran por
// carpeta, para que un libro no se llame distinto según por dónde llegue.
const LARGO_MAXIMO_NOMBRE = 120;

const EXTENSION = /\.(pdf|epub)$/i;

// El fragmento que trae el enlace: `#libro=<dirección>`, y si la página que
// enlaza quiere que el libro se guarde con un nombre mejor que el de su
// archivo (un almacén que guarda «53647.pdf»), `&nombre=<nombre>` detrás. Las
// dos partes van codificadas con `encodeURIComponent`, así que un `&` sin
// codificar solo puede ser el que las separa. Se devuelve la dirección tal
// cual llegó, sin validar; de eso se encarga `validarUrlLibro`.
const FRAGMENTO = /^#libro=(.+?)(?:&nombre=([^&]*))?$/;

function descodificar(texto) {
  try {
    return decodeURIComponent(texto);
  } catch {
    // Un `%` suelto rompe la descodificación; el enlace no sirve.
    return null;
  }
}

export function leerEnlaceDeLibro(hash) {
  const coincidencia = String(hash ?? '').match(FRAGMENTO);
  if (!coincidencia) return null;
  return descodificar(coincidencia[1]);
}

// El nombre propuesto en el enlace, o '' si no trae ninguno o no se entiende.
export function leerNombreDeEnlace(hash) {
  const coincidencia = String(hash ?? '').match(FRAGMENTO);
  if (!coincidencia?.[2]) return '';
  return descodificar(coincidencia[2]) ?? '';
}

// El nombre con el que el libro entra en la biblioteca sale del último tramo
// de la ruta, que es lo que el servidor considera el archivo. Se descarta la
// consulta y el fragmento porque no forman parte del nombre.
//
// Algunos almacenes ponen un tramo más detrás del archivo: la dirección de
// Zenodo que deja descargar desde otra página acaba en `libro.pdf/content`. Si
// el último tramo no es un libro, se mira el anterior.
export function nombreDesdeUrl(url) {
  const tramos = url.pathname.split('/').filter(Boolean).slice(-2).reverse();
  const tramo = tramos.find((uno) => EXTENSION.test(uno)) ?? tramos[0] ?? '';
  let nombre;
  try {
    nombre = decodeURIComponent(tramo);
  } catch {
    nombre = tramo;
  }
  return nombreSeguro(nombre);
}

// Lo que se pide a cualquier nombre antes de guardarlo: sin barras ni
// contrabarras, que harían que pareciera una carpeta, con extensión de libro y
// sin pasar del largo de la biblioteca.
function nombreSeguro(texto) {
  const nombre = String(texto ?? '').replace(/[\\/]/g, ' ').trim();
  if (!EXTENSION.test(nombre)) return '';
  const punto = nombre.lastIndexOf('.');
  const extension = nombre.slice(punto);
  const cuerpo = nombre.slice(0, punto).slice(0, LARGO_MAXIMO_NOMBRE - extension.length).trim();
  return cuerpo ? cuerpo + extension : '';
}

export function formatoDesdeNombre(nombre) {
  return /\.epub$/i.test(nombre) ? 'epub' : 'pdf';
}

// Devuelve los datos que hacen falta para pedir la confirmación y descargar, o
// lanza si la dirección no vale. Se prefiere lanzar a devolver null para que
// quien llama tenga que decir algo en pantalla y no se quede en silencio.
//
// `nombrePropuesto` es el que trae el enlace en `&nombre=`: si sirve, manda
// sobre el del archivo. Se le pone la extensión de la dirección si no la
// lleva, y si lleva otra se cambia, porque lo que se descarga es lo que dice
// la dirección y no lo que dice el nombre.
export function validarUrlLibro(texto, nombrePropuesto = '') {
  const crudo = String(texto ?? '').trim();
  if (!crudo || crudo.length > LARGO_MAXIMO_URL) throw new Error('INVALID_BOOK_URL');

  let url;
  try {
    url = new URL(crudo);
  } catch {
    throw new Error('INVALID_BOOK_URL');
  }

  // Solo https. La aplicación se sirve cifrada, así que un enlace `http:` lo
  // bloquearía el navegador de todas formas por contenido mixto; y `blob:`,
  // `data:` o `file:` no son sitios de los que descargar un libro ajeno.
  // La excepción es la máquina de quien lee, que el propio navegador trata
  // como origen seguro: es lo que permite probar la aplicación en local.
  const enLocal = url.hostname === 'localhost' || url.hostname === '127.0.0.1' ||
    url.hostname === '[::1]' || url.hostname === '::1';
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && enLocal)) {
    throw new Error('INVALID_BOOK_URL');
  }

  const delArchivo = nombreDesdeUrl(url);
  if (!delArchivo) throw new Error('INVALID_BOOK_URL');
  const nombre = nombreConExtension(nombrePropuesto, delArchivo) || delArchivo;

  return { url: url.href, host: url.host, nombre, formato: formatoDesdeNombre(nombre) };
}

function nombreConExtension(propuesto, delArchivo) {
  const base = String(propuesto ?? '').replace(/\.(pdf|epub)\s*$/i, '').trim();
  if (!base) return '';
  return nombreSeguro(base + delArchivo.slice(delArchivo.lastIndexOf('.')));
}

// Un libro que ya está en la biblioteca no se vuelve a traer: se abre el que
// hay. Se compara por nombre porque es lo único que se conoce del enlace sin
// haberlo descargado todavía, y evitar la descarga es justo lo que se busca.
// Del contenido repetido con otro nombre ya se encarga `duplicados` cuando el
// libro entra de verdad.
export function libroYaDescargado(libros, nombre) {
  const buscado = String(nombre ?? '').trim().toLowerCase();
  if (!buscado) return null;
  return (libros ?? []).find(
    (libro) => String(libro?.nombre ?? '').trim().toLowerCase() === buscado,
  ) ?? null;
}

// El tamaño se mira dos veces: con lo que anuncia la cabecera, para no empezar
// una descarga inútil, y con lo que de verdad llegó, porque la cabecera puede
// faltar o mentir.
export function tamanoAceptable(bytes) {
  const tamano = Number(bytes);
  if (!Number.isFinite(tamano) || tamano <= 0) return true; // desconocido: se mira al terminar
  return tamano <= TAMANO_MAXIMO;
}
