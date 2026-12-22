import test from 'node:test';
import assert from 'node:assert/strict';

import { hacerTolerante, rangoAproximado } from '../js/cfi-tolerante.js';

const texto = (data) => ({ nodeType: 3, data });
const elemento = (...childNodes) => ({ nodeType: 1, childNodes });

// Documento de mentira: solo hace falta que sepa crear rangos.
const doc = {
  createRange: () => ({
    setStart(nodo, letra) { this.inicio = [nodo, letra]; },
    setEnd(nodo, letra) { this.fin = [nodo, letra]; },
  }),
};

// Un CFI cuyos pasos son índices de hijos a partir de `raiz`.
function cfi(raiz, { pasos, letra = null, desde = null, hasta = null }) {
  return {
    range: Boolean(desde),
    path: { steps: pasos, terminal: { offset: letra } },
    start: desde && { steps: desde[0], terminal: { offset: desde[1] } },
    end: hasta && { steps: hasta[0], terminal: { offset: hasta[1] } },
    findNode: (camino) => camino.reduce((nodo, i) => nodo?.childNodes?.[i] ?? null, raiz),
  };
}

test('una letra que ya no existe se queda en el final del párrafo', () => {
  const corto = texto('Texto corto');
  const rango = rangoAproximado(cfi(elemento(elemento(corto)), { pasos: [0, 0], letra: 259 }), doc);
  assert.deepEqual(rango.inicio, [corto, 10]);
  assert.deepEqual(rango.fin, [corto, 11]);
});

test('si el párrafo ha desaparecido vale el apartado que lo contenía', () => {
  const apartado = elemento(elemento(texto('Uno')), elemento(texto('Dos')));
  const rango = rangoAproximado(cfi(elemento(apartado), { pasos: [0, 7, 0], letra: 20 }), doc);
  assert.deepEqual(rango.inicio, [apartado, 0]);
  assert.deepEqual(rango.fin, [apartado, 2]);
});

test('en un párrafo vacío no se pide una letra negativa', () => {
  const vacio = texto('');
  const rango = rangoAproximado(cfi(elemento(vacio), { pasos: [0], letra: 5 }), doc);
  assert.deepEqual(rango.inicio, [vacio, 0]);
});

test('un subrayado recorta cada extremo y no se extiende a lo que no era', () => {
  const corto = texto('Doce letras.');
  const rango = rangoAproximado(cfi(elemento(corto), {
    pasos: [], desde: [[0], 4], hasta: [[0], 90],
  }), doc);
  assert.deepEqual(rango.inicio, [corto, 4]);
  assert.deepEqual(rango.fin, [corto, 12]);

  const perdido = rangoAproximado(cfi(elemento(corto), {
    pasos: [], desde: [[0], 40], hasta: [[0], 90],
  }), doc);
  assert.deepEqual(perdido.inicio, perdido.fin);
});

test('sin nada a lo que agarrarse no hay rango', () => {
  assert.equal(rangoAproximado(cfi(null, { pasos: [0, 0], letra: 1 }), doc), null);
});

test('lo que epub.js resuelve bien no se toca, y solo se envuelve una vez', () => {
  class CFI { toRange() { return 'exacto'; } }
  hacerTolerante(CFI);
  const envuelto = CFI.prototype.toRange;
  hacerTolerante(CFI);
  assert.equal(CFI.prototype.toRange, envuelto);
  assert.equal(new CFI().toRange(doc), 'exacto');
});

test('cuando epub.js falla se da el rango aproximado', () => {
  const corto = texto('Corto');
  class CFI { toRange() { throw new Error('IndexSizeError'); } }
  hacerTolerante(CFI);
  const posicion = Object.assign(new CFI(), cfi(elemento(corto), { pasos: [0], letra: 99 }));
  assert.deepEqual(posicion.toRange(doc).inicio, [corto, 4]);
});

test('sin epub.js cargado no hace nada', () => {
  assert.doesNotThrow(() => hacerTolerante(undefined));
});
