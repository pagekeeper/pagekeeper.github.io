# PageKeeper

Lector de PDF y EPUB que funciona en el navegador y guarda la posición, las
notas y los subrayados en un servidor WebDAV propio. Se sirve como sitio
estático en GitHub Pages.

## Lo que no se toca

- **No hay build ni empaquetador.** Lo que está en el repositorio es lo que se
  sirve. Nada de compilar, transpilar ni minificar.
- **No hay dependencias que se instalen.** Las librerías de terceros viven en
  `vendor/` y se sirven desde ahí. No se añaden CDN: la aplicación tiene que
  funcionar sin conexión y con una política de seguridad estricta.
- **No hay `package.json`.** Las pruebas se lanzan con el `node --test` que
  trae Node, sin nada alrededor.
- **No hay analítica ni contadores de visitas** (ADR 7). La aplicación no se
  comunica con más servidores que el propio sitio, la nube de cada persona y
  la web de un libro que se abre por enlace.

Si una tarea parece pedir cualquiera de esas cosas, casi siempre hay otro
camino. Antes de introducirlas, pregunta.

## Dónde va el código nuevo

`js/app.js` es el arranque de la aplicación: crea los oyentes, monta el DOM y
reparte el trabajo. Es grande por acumulación histórica, y la regla que evita
que siga creciendo es esta:

> **Lo que se puede decidir sin mirar la pantalla va a un módulo de `js/`, con
> su archivo de pruebas. En `app.js` solo se queda lo que necesita el DOM.**

En la práctica, al escribir algo nuevo, sepáralo en dos:

- **Las cuentas y las decisiones** —umbrales, orden de una lista, qué se
  muestra y qué se omite, cómo se arma un texto, qué límites tiene un valor—
  van a un módulo propio que exporta funciones puras. Se prueban con
  `node --test` y no tocan `document`, `window` ni `localStorage`.
- **Montar y pintar** —crear elementos, leer cajas, oír eventos— se queda en
  `app.js`, llamando a esas funciones.

Cuando una función necesita algo del navegador para decidir (el ancho de la
ventana, el comparador de CFI de epub.js), pásaselo como parámetro en vez de
que vaya a buscarlo. Es lo que la hace comprobable.

Módulos que ya siguen este reparto y sirven de ejemplo: `gestos.js`,
`panel-navegacion.js`, `marcadores.js`, `vista-anotaciones.js`,
`vista-estadisticas.js`, `ritmo.js`, `recorte.js`, `copia-local.js`.

Y al revés: no muevas código de `app.js` solo porque el archivo sea largo. Si
lo que hay es orquestación —encadenar peticiones al servidor, sincronizar,
tocar IndexedDB— mudarlo de archivo no añade ninguna prueba y sí arriesga una
regresión. Se trocea cuando hay decisiones atrapadas, no por tamaño.

## Estilo

- **Todo en español**: nombres de archivo, funciones, variables y comentarios.
- **Los comentarios explican el porqué**, no el qué. El código ya dice lo que
  hace; el comentario está para la decisión que no se ve: por qué ese umbral,
  qué pasaba antes de ponerlo, qué caso raro se está esquivando. Lee un módulo
  cualquiera antes de escribir para coger el tono.
- **No se renombran las claves guardadas en el navegador**: ni las de
  `localStorage` (`lector.*`) ni la base de IndexedDB (`lector-pdf`), aunque
  vengan del nombre antiguo de la aplicación. Cambiarlas borraría la biblioteca
  y el progreso de quien ya la usa.
- Los textos de la interfaz nunca van escritos en el código: se añaden a
  `js/i18n.js`, que lleva **ocho idiomas (`es`, `ca`, `gl`, `eu`, `en`, `fr`,
  `de`, `pt`)**. Una clave nueva se añade a los ocho. La ayuda larga de cada
  idioma va aparte, en el objeto `ayudas` del mismo archivo (la española está
  en `index.html`).

## Pruebas

Dos niveles, y los dos importan:

```bash
node --test tests/*.test.mjs      # la lógica, sin navegador (rápido)
python3 tests/e2e/todas.py        # Chromium de verdad (tarda minutos)
python3 tests/e2e/todas.py ayuda  # solo una
```

Las de `tests/*.test.mjs` comprueban las cuentas. Las de `tests/e2e/` conducen
un navegador: abren libros, pulsan botones y miran lo que sale. Cada una
levanta su propio servidor; no hay que preparar nada. Hay más detalle en
`tests/e2e/README.md`.

Para probar a mano algo que las pruebas no cubren, la skill `verify` explica
cómo levantar la aplicación y conducirla con Playwright, incluidas las trampas
conocidas (paneles que se ocultan en vez de desmontarse, arrastres que
Playwright no dispara solos, el service worker cacheando).

## Antes de dar por terminado un cambio

1. `node --test tests/*.test.mjs` en verde.
2. Si tocaste el lector o la interfaz, compruébalo en un navegador de verdad.
   Que la lógica pase no demuestra que la página se pinte.
3. **Si tocaste `css/`, `js/` o `index.html`, sube la versión de `sw.js`**
   (`pagekeeper-vNN`). Si no, quien ya tenga la aplicación instalada seguirá
   viendo la anterior.
4. **Si añadiste un archivo a `js/`, añádelo a la lista `RECURSOS` de
   `sw.js`.** Si falta, la aplicación deja de arrancar sin conexión.
5. Al cambiar el comportamiento de algo que ya funcionaba —aunque sea para
   mejor— dilo explícitamente en el mensaje del commit y al usuario.
6. **Sube la versión y anótala** (ver «Versiones», aquí debajo).
7. **Si tomaste una decisión que condiciona el trabajo futuro, regístrala en
   `docs/adr/`** (plantilla y lista en `docs/adr/README.md`). Si cambias algo
   que un ADR describe, actualízalo.

Una forma barata de comprobar que un refactor no ha cambiado nada: escribe el
guion de Playwright, ejecútalo, guarda la salida, haz `git stash` para volver
al código anterior, ejecútalo otra vez y compara. Si las dos salidas son
idénticas, el comportamiento se ha conservado.

## Versiones

Desde la 1.0.0, cada cambio que llega a `main` lleva número de versión. Sirve
para saber qué se está usando cuando algo falla y para poder decir «esto entró
en la 1.2.0» sin bucear en el historial.

Se numera **MAYOR.MENOR.PARCHE**:

- **MAYOR**: algo deja de funcionar como antes para quien ya lo usaba (un dato
  que hay que migrar, una forma de trabajar distinta).
- **MENOR**: se añade algo —una función, una pantalla—, aunque además arregle
  cosas.
- **PARCHE**: arreglos y retoques que no añaden nada nuevo.

Un cambio que no toca la aplicación (pruebas, documentación, este archivo) no
sube versión.

Al cerrar un cambio:

1. Sube `VERSION` en **`js/version.js`**.
2. Añade su apartado a **`CHANGELOG.md`**, arriba del todo, con la fecha y las
   secciones que hagan falta (Añadido / Cambiado / Arreglado). En español y en
   el tono de los comentarios: qué cambia para quien lee libros, no qué archivo
   se tocó.
3. Sube también la caché de `sw.js` (`pagekeeper-vNN`), que es otra cosa: ese
   número sube en **cada** despliegue, aunque la versión no cambie.
4. Etiqueta el commit y sube la etiqueta:

   ```bash
   git tag -a v1.2.0 -m "Resumen de una línea"
   git push origin main --tags
   ```

Si un mismo trabajo se parte en varios commits, la versión sube una vez, en el
último, y la etiqueta va ahí.

## Despliegue

Empujar a `main` lanza el flujo `.github/workflows/desplegar.yml`, que pasa las
pruebas de lógica y publica el repositorio en GitHub Pages. Se ve en la
pestaña «Actions» del repositorio, y desde ahí se puede relanzar a mano.

No vuelvas a la compilación heredada de Pages (la que se configuraba con una
rama): dejaba de dispararse cada dos por tres y había que pedirla por la API
sin que nada avisara. Si el sitio no se actualiza, mira primero si el flujo ha
corrido y qué dice; comprobar la versión publicada es un `curl` a
`https://pagekeeper.github.io/js/version.js`.

`google0f64171555c8a8ac.html` verifica la web en Google Search Console: si se
borra, se pierde el acceso a sus datos.

## Git

El usuario prefiere que los cambios terminados se confirmen y se suban a
`main` sin preguntar. Los mensajes de commit van en español y en el mismo tono
que los comentarios: qué cambia y por qué, no un listado de archivos.
