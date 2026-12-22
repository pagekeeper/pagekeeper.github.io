import test from 'node:test';
import assert from 'node:assert/strict';

import { firmaDeDatos, miniaturaVigente } from '../js/firma-libro.js';

function bytesAleatorios(largo, semilla = 1) {
  const bytes = new Uint8Array(largo);
  let x = semilla;
  for (let i = 0; i < largo; i++) {
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    bytes[i] = x >>> 24;
  }
  return bytes;
}

test('los mismos bytes dan la misma firma, también si llegan como ArrayBuffer', () => {
  const bytes = bytesAleatorios(5000);
  assert.equal(firmaDeDatos(bytes), firmaDeDatos(bytes.slice().buffer));
});

test('un libro corto cambia de firma aunque cambie un solo byte y no el tamaño', () => {
  const antes = bytesAleatorios(150 * 1024);
  const despues = antes.slice();
  despues[70 * 1024] ^= 1;
  assert.notEqual(firmaDeDatos(antes), firmaDeDatos(despues));
});

test('en un libro grande cuenta el final, donde el EPUB guarda el CRC de cada archivo', () => {
  const antes = bytesAleatorios(3 * 1024 * 1024, 7);
  const despues = antes.slice();
  despues[despues.length - 100] ^= 0x40;
  assert.notEqual(firmaDeDatos(antes), firmaDeDatos(despues));
});

test('una edición con otro tamaño cambia la firma', () => {
  const bytes = bytesAleatorios(3 * 1024 * 1024, 3);
  assert.notEqual(firmaDeDatos(bytes), firmaDeDatos(bytes.subarray(0, bytes.length - 1)));
});

test('lo guardado vale solo si se generó con los mismos bytes', () => {
  const portada = {};
  assert.equal(miniaturaVigente({ portada, metadatos: { titulo: 'A', firma: 'x' }, firma: 'x' }), true);
  assert.equal(miniaturaVigente({ portada, metadatos: { titulo: 'A', firma: 'x' }, firma: 'y' }), false);
});

test('lo guardado antes de existir la firma se regenera', () => {
  assert.equal(miniaturaVigente({ portada: {}, metadatos: { titulo: 'A' }, firma: 'x' }), false);
});

test('sin portada o sin metadatos se genera, como antes', () => {
  assert.equal(miniaturaVigente({ portada: null, metadatos: { firma: 'x' }, firma: 'x' }), false);
  assert.equal(miniaturaVigente({ portada: {}, metadatos: null, firma: 'x' }), false);
});
