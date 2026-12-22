// Posiciones de EPUB (CFI) que ya no encajan en el libro.
//
// Un CFI dice por qué párrafo y por qué letra se iba. Si el archivo se
// sustituye por una versión corregida, el párrafo que ahora ocupa ese sitio
// puede ser más corto, o no existir. epub.js no lo contempla: al buscar una
// letra que no está lanza un error en mitad de una tarea que nadie espera, y
// la apertura del libro no termina nunca. En pantalla se quedaba el aviso de
// «Descargando… 100 %» para siempre, y volvía a pasar en cada intento, porque
// la posición guardada seguía siendo la misma.
//
// Aquí se le enseña a conformarse con el sitio válido más cercano: el final
// del párrafo si se ha quedado corto, o el apartado que lo contenía si ha
// desaparecido. Se abre casi por donde se iba en vez de por el principio.

const TEXTO = 3;

// El nodo al que llevan los pasos del CFI o, si ya no está, el antepasado más
// próximo que siga en el capítulo.
function nodoMasCercano(cfi, pasos, doc, ignorar) {
  for (let cuantos = pasos.length; cuantos > 0; cuantos--) {
    let nodo = null;
    try { nodo = cfi.findNode(pasos.slice(0, cuantos), doc, ignorar); } catch { /* no está */ }
    if (nodo) return { nodo, exacto: cuantos === pasos.length };
  }
  return null;
}

function largoDe(nodo) {
  return nodo.nodeType === TEXTO ? nodo.data.length : nodo.childNodes.length;
}

export function rangoAproximado(cfi, doc, ignorar = null) {
  const punto = (extremo) => {
    const pasos = extremo ? cfi.path.steps.concat(extremo.steps) : cfi.path.steps;
    const hallado = nodoMasCercano(cfi, pasos, doc, ignorar);
    if (!hallado) return null;
    const pedido = hallado.exacto ? (extremo ?? cfi.path).terminal?.offset ?? 0 : 0;
    return { nodo: hallado.nodo, letra: Math.min(pedido, largoDe(hallado.nodo)) };
  };

  const inicio = punto(cfi.range ? cfi.start : null);
  if (!inicio) return null;
  const rango = doc.createRange();
  if (cfi.range) {
    // Un subrayado: cada extremo se recorta por su lado. Si no queda nada
    // entre los dos, el tramo sale vacío y no se pinta.
    const fin = punto(cfi.end) ?? inicio;
    rango.setStart(inicio.nodo, inicio.letra);
    rango.setEnd(fin.nodo, fin.letra);
    return rango;
  }
  // Una posición: epub.js mide dónde cae el tramo, y uno vacío al final del
  // texto no ocupa sitio en todos los navegadores. Se le da siempre algo.
  const largo = largoDe(inicio.nodo);
  rango.setStart(inicio.nodo, Math.max(0, Math.min(inicio.letra, largo - 1)));
  rango.setEnd(inicio.nodo, largo);
  return rango;
}

// Cambia la conversión de CFI a rango de epub.js por una que no falla. Lo que
// epub.js resuelve bien se deja como está. Se hace sobre la clase, y no en
// cada llamada, porque quien la usa es el propio epub.js: al abrir, al saltar
// a un marcador y al pintar los subrayados.
export function hacerTolerante(CFI) {
  const original = CFI?.prototype?.toRange;
  if (!original || original.tolerante) return;
  const toRange = function (doc, ignorar) {
    let rango = null;
    try { rango = original.call(this, doc, ignorar); } catch { /* ya no encaja */ }
    return rango ?? rangoAproximado(this, doc ?? document, ignorar);
  };
  toRange.tolerante = true;
  CFI.prototype.toRange = toRange;
}
