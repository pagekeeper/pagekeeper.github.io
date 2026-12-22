// Firma de los bytes de un libro, para saber si la miniatura y los metadatos
// guardados siguen correspondiendo al archivo que se acaba de abrir.
//
// Antes se generaban una sola vez por id y no se miraban más: si el archivo
// cambiaba en la nube con el mismo nombre (una edición corregida, un título
// nuevo), la biblioteca seguía enseñando la portada, el título y el autor de
// la primera versión para siempre.
//
// No hace falta un hash criptográfico, solo distinguir una versión de otra
// del mismo libro, y tiene que ser síncrono y barato porque se calcula en
// cada apertura. Se recorren el principio y el final enteros —en un EPUB el
// final es el directorio del ZIP, con el CRC de cada archivo; en un PDF, la
// tabla de referencias y el tráiler— y una muestra repartida por el medio.

const EXTREMO = 64 * 1024;
const MUESTRAS = 64 * 1024;

// FNV-1a de 32 bits.
function mezclar(hash, byte) {
  return Math.imul(hash ^ byte, 0x01000193) >>> 0;
}

export function firmaDeDatos(datos) {
  const bytes = datos instanceof Uint8Array ? datos : new Uint8Array(datos);
  const largo = bytes.length;
  let hash = 0x811c9dc5;
  if (largo <= 2 * EXTREMO + MUESTRAS) {
    for (let i = 0; i < largo; i++) hash = mezclar(hash, bytes[i]);
  } else {
    for (let i = 0; i < EXTREMO; i++) hash = mezclar(hash, bytes[i]);
    const paso = (largo - 2 * EXTREMO) / MUESTRAS;
    for (let i = 0; i < MUESTRAS; i++) hash = mezclar(hash, bytes[EXTREMO + Math.floor(i * paso)]);
    for (let i = largo - EXTREMO; i < largo; i++) hash = mezclar(hash, bytes[i]);
  }
  return `${largo}:${hash.toString(16)}`;
}

// Lo guardado vale si están la portada y los metadatos y se generaron con
// estos mismos bytes. Lo que se guardó antes de existir la firma no la lleva:
// se regenera una vez, la próxima vez que se abra el libro.
export function miniaturaVigente({ portada, metadatos, firma }) {
  return Boolean(portada && metadatos && metadatos.firma && metadatos.firma === firma);
}
