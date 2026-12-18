import test from 'node:test';
import assert from 'node:assert/strict';

import {
  componerMatriz, cubreLaPagina, esIlustracionAPlana, proporcionPapel, soloIlustraciones,
} from '../js/imagenes-pdf.js';

// Página A4 a escala 1, como la que devuelve PDF.js.
const ANCHO = 595;
const ALTO = 842;
const region = (ancho, alto) => ({ x: 0, y: 0, ancho, alto });
// Una imagen que ocupe esta proporción del área de la página.
const porArea = (proporcion) => region(ANCHO * proporcion, ALTO);

test('compone matrices como PDF.js', () => {
  const identidad = [1, 0, 0, 1, 0, 0];
  assert.deepEqual(componerMatriz(identidad, [2, 0, 0, 3, 4, 5]), [2, 0, 0, 3, 4, 5]);
  // Escalar por dos y luego trasladar acumula ambas transformaciones.
  assert.deepEqual(componerMatriz([2, 0, 0, 2, 0, 0], [1, 0, 0, 1, 10, 20]), [2, 0, 0, 2, 20, 40]);
});

test('conserva las ilustraciones pequeñas', () => {
  const logos = [region(221, 48), region(252, 45), region(154, 191)];
  assert.deepEqual(soloIlustraciones(logos, ANCHO, ALTO), logos);
});

test('descarta la imagen que hace de página', () => {
  // Un escaneo: un solo bitmap que cubre la hoja entera.
  assert.deepEqual(soloIlustraciones([region(ANCHO, ALTO)], ANCHO, ALTO), []);
});

test('descarta también una foto de fondo a sangre', () => {
  // Cubre el 88 % de la página: no es el escaneo, pero hace de papel igual, y
  // devolverle su color dejaría la hoja clara justo en modo noche.
  const fondo = region(596, 744);
  const logos = [region(221, 48), region(252, 45)];
  assert.deepEqual(soloIlustraciones([...logos, fondo], ANCHO, ALTO), logos);
});

test('descarta un escaneo troceado en bandas', () => {
  // Ninguna banda llega al límite por separado, pero entre todas son la hoja.
  const bandas = Array.from({ length: 5 }, () => region(ANCHO, ALTO / 5));
  assert.deepEqual(soloIlustraciones(bandas, ANCHO, ALTO), []);
});

test('unas pocas ilustraciones repartidas sí sobreviven', () => {
  const fotos = Array.from({ length: 4 }, () => region(ANCHO / 2, ALTO / 5));
  assert.equal(soloIlustraciones(fotos, ANCHO, ALTO).length, 4);
});

test('el límite por imagen está en el 70 % del área', () => {
  assert.equal(soloIlustraciones([porArea(0.69)], ANCHO, ALTO).length, 1);
  assert.equal(soloIlustraciones([porArea(0.71)], ANCHO, ALTO).length, 0);
});

test('tolera entradas vacías o sin página medible', () => {
  assert.deepEqual(soloIlustraciones([], ANCHO, ALTO), []);
  assert.deepEqual(soloIlustraciones([region(10, 10)], 0, 0), []);
  assert.deepEqual(soloIlustraciones(null, ANCHO, ALTO), []);
});

test('una ilustración a toda plana, si se ha visto que lo es, conserva su color', () => {
  // Una portada: un solo bitmap que cubre la hoja.
  const portada = [region(ANCHO, ALTO)];
  assert.equal(cubreLaPagina(portada, ANCHO, ALTO), true);
  assert.deepEqual(soloIlustraciones(portada, ANCHO, ALTO, true), portada);
  // Con logos encima, también se quedan.
  const conLogos = [...portada, region(100, 40)];
  assert.equal(soloIlustraciones(conLogos, ANCHO, ALTO, true).length, 2);
});

test('cubreLaPagina distingue las páginas que hay que mirar', () => {
  assert.equal(cubreLaPagina([porArea(0.69)], ANCHO, ALTO), false);
  assert.equal(cubreLaPagina([porArea(0.71)], ANCHO, ALTO), true);
  assert.equal(cubreLaPagina(Array.from({ length: 5 }, () => region(ANCHO, ALTO / 5)), ANCHO, ALTO), true);
  assert.equal(cubreLaPagina([], ANCHO, ALTO), false);
  assert.equal(cubreLaPagina(null, ANCHO, ALTO), false);
});

test('proporcionPapel cuenta los píxeles claros y sin color', () => {
  const pixel = (r, g, b) => [r, g, b, 255];
  const datos = new Uint8ClampedArray([
    ...pixel(255, 255, 255), // papel
    ...pixel(235, 230, 215), // papel amarillento: sigue siendo papel
    ...pixel(20, 20, 20),    // tinta
    ...pixel(120, 190, 240), // cielo de una ilustración: claro pero con color
  ]);
  assert.equal(proporcionPapel(datos), 0.5);
  assert.equal(proporcionPapel(new Uint8ClampedArray()), 0);
});

test('esIlustracionAPlana: poco papel, o algo más sin apenas texto', () => {
  assert.equal(esIlustracionAPlana(0.40, 0), true);     // portada ilustrada
  assert.equal(esIlustracionAPlana(0.05, 1900), true);  // página oscura con letra clara
  assert.equal(esIlustracionAPlana(0.74, 250), true);   // portada clara con su título
  assert.equal(esIlustracionAPlana(0.72, 2200), false); // texto sobre un fondo de imagen
  assert.equal(esIlustracionAPlana(0.92, 0), false);    // escaneo sin capa de texto
  assert.equal(esIlustracionAPlana(0.90, 3000), false); // escaneo con OCR
});
