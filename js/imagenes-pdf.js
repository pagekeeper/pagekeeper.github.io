// Decide qué imágenes de una página de PDF son ilustraciones y cuáles son la
// página misma. Este módulo no toca el navegador para poder probarse aparte.
//
// Hace falta porque el modo noche invierte la página entera con un filtro: un
// PDF ya viene dibujado y no se puede oscurecer el papel sin oscurecer también
// la tinta. Esa inversión deja las fotos y los logotipos en negativo, y
// devolverles su color exige saber cuáles lo son.

// Composición de dos matrices afines, en el orden que usa PDF.js.
export function componerMatriz(a, b) {
  return [
    a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1],
    a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3],
    a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5],
  ];
}

// Proporción de la página que puede ocupar una imagen sin que haya que mirar
// qué es. Un documento escaneado es un bitmap del papel a toda plana, y a
// veces trae encima una capa de texto de OCR: que el PDF tenga texto
// seleccionable no basta para reconocerlo, hay que mirar cuánto ocupa.
const MAXIMO_POR_IMAGEN = 0.7;
// Y si entre todas cubren casi la página, puede ser un escaneo troceado en
// bandas, que una por una engañarían al límite anterior.
const MAXIMO_ENTRE_TODAS = 0.85;

const areaDe = (region) => Math.max(0, region.ancho) * Math.max(0, region.alto);

// Si alguna imagen, o todas juntas, tapan la página. Entonces no basta con el
// tamaño: puede ser el papel escaneado o una ilustración a sangre, como muchas
// portadas, y hay que mirar la página (proporcionPapel y esIlustracionAPlana).
export function cubreLaPagina(regiones, ancho, alto) {
  const areaPagina = ancho * alto;
  if (!areaPagina || !Array.isArray(regiones)) return false;
  if (regiones.some((region) => areaDe(region) >= areaPagina * MAXIMO_POR_IMAGEN)) return true;
  return regiones.reduce((suma, region) => suma + areaDe(region), 0) >= areaPagina * MAXIMO_ENTRE_TODAS;
}

// Las regiones que se dejan en su color. Lo que tapa la página se invierte con
// ella, salvo que se haya visto que es una ilustración (aPlanaEsIlustracion).
export function soloIlustraciones(regiones, ancho, alto, aPlanaEsIlustracion = false) {
  const areaPagina = ancho * alto;
  if (!areaPagina || !Array.isArray(regiones)) return [];
  if (aPlanaEsIlustracion) return regiones.slice();
  const ilustraciones = regiones.filter(
    (region) => areaDe(region) < areaPagina * MAXIMO_POR_IMAGEN,
  );
  const ocupado = ilustraciones.reduce((suma, region) => suma + areaDe(region), 0);
  return ocupado >= areaPagina * MAXIMO_ENTRE_TODAS ? [] : ilustraciones;
}

// Qué parte de la página es papel: píxeles claros y casi sin color. Recibe
// los datos RGBA de una copia pequeña del canvas (getImageData).
export function proporcionPapel(pixeles) {
  const total = Math.floor((pixeles?.length ?? 0) / 4);
  if (!total) return 0;
  let papel = 0;
  for (let i = 0; i < total * 4; i += 4) {
    const r = pixeles[i], g = pixeles[i + 1], b = pixeles[i + 2];
    const luz = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    if (luz > 170 && Math.max(r, g, b) - Math.min(r, g, b) < 40) papel++;
  }
  return papel / total;
}

// Una imagen que tapa la página es una ilustración si deja poco papel, o si
// deja algo más pero la página apenas lleva texto. Un escaneo es casi todo
// papel; una página de lectura con un fondo de imagen tiene cientos de letras
// y se invierte para leerla en oscuro. Los cortes salen de las 166 páginas
// con una imagen a toda plana de la Sala de lectura de ChatGPT-IA-edu: las
// portadas ilustradas y las páginas oscuras quedan por debajo del 60 % o casi
// sin texto, y las de texto sobre un fondo, entre el 60 y el 85 % con cientos
// de letras. Una página oscura con letra clara también se queda como está, que
// es como mejor se lee en modo noche.
export const PAPEL_ILUSTRACION = 0.6;
export const PAPEL_ESCANEO = 0.85;
export const LETRAS_PORTADA = 300;

export function esIlustracionAPlana(papel, letras) {
  if (papel < PAPEL_ILUSTRACION) return true;
  if (papel >= PAPEL_ESCANEO) return false;
  return letras < LETRAS_PORTADA;
}
