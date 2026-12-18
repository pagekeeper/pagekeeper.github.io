# 📖 PageKeeper: lector de PDF y EPUB

Lector de libros **PDF y EPUB** pensado para leer desde varios dispositivos
**continuando siempre en la misma página**. Disponible en
https://pagekeeper.github.io/. Es una web estática (funciona en GitHub Pages,
sin servidor propio) y cada persona conecta **su propia nube** para guardar los
libros y sincronizar el progreso de lectura.

## Características

- 📚 **Biblioteca en tu nube**: lista los PDF y EPUB de una carpeta de tu
  Nextcloud, ownCloud o cualquier servidor **WebDAV**.
- 📐 **EPUB con fórmulas matemáticas**: los EPUB se leen con epub.js y las
  fórmulas (MathML o LaTeX) se dibujan con MathML nativo del navegador o
  MathJax incrustado, también sin conexión. En los EPUB el progreso se guarda
  como posición exacta (CFI) y porcentaje del libro, y los botones de zoom
  ajustan el tamaño de letra.
- 🔄 **Sincronización de posición**: la página por la que vas se guarda en un
  archivo `lector-progreso.json` en esa misma carpeta. Al abrir el libro en
  otro dispositivo, continúas donde lo dejaste (gana siempre la lectura más
  reciente).
- 📱 **Multidispositivo**: funciona en móvil, tablet y ordenador. Es una PWA:
  se puede instalar y la aplicación funciona sin conexión (el progreso se
  guarda en local y se sube al recuperar la red). En Android hay además una
  [app en Google Play](https://play.google.com/store/apps/details?id=io.github.pagekeeper), la misma web dentro de una Trusted Web Activity (`android/`, ADR 9), que
  abre los PDF y EPUB desde el gestor de archivos («Abrir con») o desde
  «Compartir».
- ▶️ **Continuar leyendo**: al abrir la aplicación, el último libro aparece
  destacado; desde Ajustes → Biblioteca se elige cuántas lecturas enseñar y se
  puede ocultar el recuadro entero. Los demás recientes se pueden desplegar y quitar individualmente;
  vuelven a aparecer al abrirlos de nuevo. Los terminados y los archivos que ya
  no están disponibles se excluyen automáticamente. El menú «⋯» de cada ficha
  ofrece las mismas acciones que en la biblioteca, según de dónde venga el
  libro: renombrar, mover a otra carpeta, mover a la nube o a este dispositivo,
  dejarlo disponible sin conexión, descargar y borrar.
- 🗂️ **Biblioteca organizada**: permite ordenar por lectura reciente, título,
  autor o progreso; filtrar por pendientes, en lectura y terminados; y marcar
  manualmente cualquier libro como terminado o quitar la etiqueta pulsándola.
  Si se abre de nuevo un libro terminado, la etiqueta desaparece sin reiniciar
  su progreso. Los libros con 0 % leído se consideran pendientes aunque ya se
  hayan abierto.
- 📖 **Libros de ejemplo**: la primera vez que se abre en un navegador, si no
  hay nube configurada ni libros en el dispositivo, la biblioteca trae dos
  obras, un EPUB y un PDF, que se pueden leer, conservar o borrar. Hay parejas
  en español, catalán e inglés; con los demás idiomas se usa la española. Una
  vez en la biblioteca se leen sin red, como cualquier libro local.
- 📴 **Libros de la nube sin conexión**: cada PDF o EPUB remoto se puede fijar
  en el dispositivo. PageKeeper guarda una copia en IndexedDB, la actualiza
  cuando cambia en WebDAV y la abre automáticamente si falla la conexión, sin
  confundirla con un libro local ni borrar nunca el original de la nube.
- 📂 **Biblioteca local**: también puedes añadir PDF y EPUB del propio dispositivo
  sin configurar nada. Quedan guardados en el navegador (IndexedDB), aparecen
  en la sección «En este dispositivo» y se reabren sin volver a elegir el
  archivo (la posición solo se recuerda en ese navegador). La sección se puede
  organizar en **carpetas**: se crean, se renombran y se borran desde la propia
  lista, y tanto los libros como las propias carpetas se mueven con su menú o
  arrastrándolos. Como aquí la carpeta es solo una etiqueta del registro y no
  forma parte del identificador del libro, mover uno conserva intactos su
  página, sus marcadores y sus anotaciones. El buscador sigue mirando en todas
  las carpetas.
- 🌗 **Claro, sepia y oscuro**: el botón de la cabecera pasa por cuatro estados
  (el del sistema, claro, sepia y oscuro) y el icono indica en cuál estás; la
  elección se recuerda en ese navegador. De partida sigue al sistema, también
  mientras la aplicación está abierta.
- 📜 **El tema es el papel del libro**: no hay dos ajustes que cuadrar. Claro es
  papel blanco, sepia el tostado de los lectores de tinta electrónica y oscuro
  el modo noche de la página. En EPUB se cambian los colores del texto,
  así que las ilustraciones se ven tal cual; en PDF se tiñe la página. Con el
  tema oscuro, un segundo botón devuelve su color a las fotos y logotipos del
  PDF, dejando intactas las páginas escaneadas, donde la hoja entera es una
  imagen.
- ↔️ **De la nube al dispositivo y al revés**: un libro remoto pasa al
  dispositivo con «Mover a este dispositivo» o arrastrándolo hasta la sección
  local; uno local pasa a la nube con «Mover a la nube» o arrastrándolo hasta
  «En la nube». Es un traslado, no una copia: el libro deja de estar donde
  estaba y se lleva la página por la que ibas, los marcadores y las
  anotaciones.
- 💾 **Copias portables de la biblioteca**: la pantalla «Importar y exportar»
  descarga en ZIP tanto la biblioteca del dispositivo como, por separado,
  toda la biblioteca WebDAV con sus subcarpetas. Conserva progreso, marcadores
  y anotaciones, y permite restaurar cada copia en otro navegador o servidor.
  Las credenciales WebDAV no se incluyen en esos ZIP. Desde Ajustes se pueden
  guardar y restaurar por separado en un archivo de configuración que incluye
  la URL, el usuario y la contraseña de aplicación.
- ☁️ **Subir a la nube**: con una nube configurada puedes subir un PDF
  directamente desde la biblioteca (botón ➕) o arrastrarlo hasta la sección
  «En la nube».
- 🗑️ **Borrar documentos**: cada libro tiene una papelera para eliminarlo,
  tanto de la nube (se borra del servidor) como del dispositivo.
- 🖱️ **Arrastrar y soltar**: admite uno o varios PDF/EPUB sobre la sección
  local para guardarlos en el dispositivo o sobre la sección remota para
  subirlos directamente por WebDAV.
- ⬅️ **Retroceder navega por las carpetas**: cada carpeta que se abre ocupa una
  entrada del historial, así que el botón (o el gesto) de volver atrás del
  navegador sube un nivel en lugar de salir de la aplicación. Desde la raíz sí
  se sale, como siempre.
- 📥 **Descargar carpetas enteras**: el menú «⋯» de cualquier carpeta (de la
  nube o del dispositivo) la guarda completa, con sus subcarpetas y todos sus
  libros. En los navegadores que permiten escribir en el disco (Chrome, Edge y
  Opera de escritorio) eliges dónde ponerla y se copia tal cual; en el resto se
  entrega como un único ZIP.
- 🏷️ **De dónde sale cada libro**: en la vista de cuadrícula, cada ficha lleva
  una chapita con la nube o el dispositivo, porque las dos bibliotecas pueden
  tener el mismo título y la cabecera de la sección queda lejos al bajar. Bajo
  el título va además la etiqueta del formato, la misma que en la lista y en
  «Continuar leyendo»: PDF, EPUB o «PDF · SIN TEXTO» si el documento está
  escaneado y por tanto no se puede buscar, seleccionar ni leer en voz alta. En
  pantallas anchas esa cabecera además se queda fija mientras recorres su
  lista. Las carpetas se agrupan en una banda propia encima de los libros, con
  fichas bajas que no gastan el alto de una portada, y el menú «⋯» y el círculo
  de «terminado» solo aparecen al pasar el ratón por encima (en pantallas
  táctiles siguen siempre a la vista).
- 📝 **Resumen del libro**: cuando el archivo trae una sinopsis en sus
  metadatos (la descripción del EPUB o el «asunto» del PDF), dejar el ratón
  sobre la ficha la enseña en un recuadro flotante, en «Continuar leyendo» y en
  las dos bibliotecas. También aparece bajo el título en el menú «⋯», que es
  como se lee en una pantalla táctil, donde no hay «encima» y el toque abre el
  libro.
- 🖱️ **Menú con el botón derecho**: pulsar con el botón derecho sobre la ficha
  de un libro o de una carpeta abre ahí mismo el menú «⋯», con las mismas
  opciones que ofrece ese botón. Sobre el título no, porque ahí la pulsación
  larga sigue sirviendo para ver el nombre completo. Mientras se lee, el botón
  derecho sobre la página despliega en el puntero las acciones de lectura
  (índice, anotaciones, voz alta, modo de página, zoom…). Si hay texto
  seleccionado se deja pasar el menú del navegador, para poder copiarlo, y en
  las pantallas táctiles no se toca la pulsación larga, que sirve para
  seleccionar y resaltar.
- 🗂️ **Añadir carpetas enteras**: cada sección tiene un botón para elegir una
  carpeta del dispositivo, y también se pueden soltar carpetas arrastrándolas.
  Se recogen todos los PDF y EPUB que haya dentro, subcarpetas incluidas, y se
  rehace esa misma estructura en la biblioteca (en la nube las carpetas se
  crean en el servidor). Se ignoran las carpetas ocultas y los archivos de
  otros formatos.
- 📁 **Subcarpetas en la nube**: la biblioteca muestra las carpetas de tu
  nube y permite navegar por ellas, crear carpetas nuevas, cambiarles el
  nombre, borrarlas y mover
  libros de una carpeta a otra (con el botón de mover o arrastrando el libro
  hasta la carpeta) conservando el progreso y los marcadores. Las subidas
  van a la carpeta que tengas abierta. Las carpetas también se mueven, con su
  menú «⋯» o arrastrándolas hasta otra carpeta o hasta un tramo de la ruta. Al moverlas o renombrarlas, todo lo que guardan se recoloca
  solo: los libros de dentro y sus subcarpetas conservan la página, los
  marcadores, las anotaciones y las notas.
- 🔖 **Marcadores**: guarda las posiciones que quieras de cada libro y vuelve
  a ellas desde un panel. En los libros de la nube se sincronizan entre
  dispositivos junto con la posición de lectura.
- 📝 **Resaltados y notas**: selecciona texto en PDF o EPUB para resaltarlo
  en uno de los cuatro colores (amarillo, verde, azul o rosa) o añadir una
  nota; el color se puede cambiar después. Funcionan sin conexión; en los
  libros WebDAV se fusionan y sincronizan entre dispositivos mediante un
  JSON lateral por libro.
- 📤 **Exportar anotaciones**: descarga todos los resaltados y notas de un
  libro en un archivo Markdown, con la página o posición de cada uno, listo
  para llevar a tus apuntes u Obsidian.
- 🔊 **Lectura en voz alta**: lee el libro con la voz del navegador (sin
  servicios externos), empezando en la página actual, con pausa, elección de voz
  y velocidad. La frase que suena se resalta y la vista la sigue: cuando la voz
  llega al final de lo que hay en pantalla, el lector pasa de página o de
  capítulo solo, así que se puede leer escuchando. El panel de la voz se retira
  al empezar para no tapar el texto: mientras suena queda un control pequeño
  abajo para pausar, continuar y detener (en pantalla ancha, el propio botón del
  altavoz pausa y reanuda).
- ✂️ **Texto y enlaces en PDF**: se puede seleccionar y copiar el texto del
  PDF, y sus enlaces funcionan: los internos (índice, referencias) saltan a
  su página y los externos se abren en otra pestaña.
- 🔑 **PDF protegidos**: solicita la contraseña al abrir un PDF cifrado y la
  utiliza solo durante esa apertura, sin guardarla.
- 🖨️ **PDF escaneados**: si un documento no contiene texto seleccionable,
  lo marca en la biblioteca, avisa una vez y explica cómo preparar una copia
  con OCR en una herramienta externa para descargarla y volver a subirla.
- 🔎 **Dos buscadores**: filtra la biblioteca por título, autor, formato y
  metadatos, y encuentra palabras o frases dentro del PDF o EPUB con salto
  al punto exacto del resultado, que queda resaltado unos segundos.
- 🗂️ **Índice y miniaturas**: el botón nombra lo que abre según el libro
  (índice, miniaturas o ambos) y, al abrirlo, el capítulo en curso queda
  resaltado y a la vista. El panel de navegación muestra los capítulos o
  marcadores del PDF y del EPUB, y en los PDF una segunda pestaña con las
  miniaturas de todas las páginas, con la actual señalada. Si el PDF no trae
  índice (lo habitual en los escaneados), el panel se abre directamente en las
  miniaturas. En pantallas anchas de escritorio es una barra lateral a la
  izquierda que estrecha el documento en vez de taparlo y se queda abierta
  mientras navegas; su ancho se ajusta arrastrando el borde (o con las flechas
  del teclado) y se recuerda en cada dispositivo, igual que si se deja
  abierta: sigue abierta con el siguiente libro hasta que se cierre a mano. En
  móvil y tablet sigue siendo un panel flotante que se cierra al saltar.
- 🖥️ **Modo inmersivo**: un toque en el centro de la página oculta la barra
  para leer a pantalla completa; otro toque la recupera.
- 👆 **Gestos táctiles**: arrastrar hacia los lados pasa de página con la
  hoja siguiendo al dedo (en PDF asoma la página vecina, ya renderizada de
  antemano) y vuelve atrás si no se completa el recorrido. El pellizco amplía:
  el zoom en los PDF y el tamaño de letra en los EPUB, cuyos toques se
  reenvían desde el iframe del capítulo.
- 📄 **Dos modos de lectura** (botón 📜/📄 en la barra): *página a página*
  como un libro (cómodo en móvil/tablet) o *páginas continuas* con scroll
  vertical (mejor en ordenador). La elección se recuerda entre sesiones.
- 📖 **Dos páginas juntas**: en modo página a página se pueden ver las
  páginas de dos en dos, como un libro abierto (ideal en pantallas anchas).
  En EPUB el texto se reparte en dos columnas cuando el área es ancha.
- 🔄 **Girar el PDF**: rota el documento 90° cada vez, para escaneos
  torcidos o apaisados. El giro se recuerda por libro en cada dispositivo.
- 📊 **Barra de datos al pie**: una línea discreta al final del lector con el
  tiempo que llevas dedicado al libro (que abre su ficha al pulsarlo), la
  pantalla dentro del capítulo, la pantalla del libro entero y el tiempo que
  queda (en PDF, la página y el porcentaje). Un EPUB no tiene páginas fijas:
  las pantallas se estiman midiendo cuánto texto cabe en la tuya, así que el
  número cambia —como debe— al tocar el tamaño de letra, el margen o al girar
  el móvil. En el modo de **páginas continuas** el texto no se reparte en
  columnas y no hay pantallas que contar, así que en su lugar va el porcentaje
  leído, igual que en los PDF. La pantalla del capítulo se calla cuando el
  capítulo cabe entero en una: «1 / 1» no dice nada, y en pantalla ancha pasa a
  menudo. Se puede apagar en los ajustes.
- ⏱️ **Tiempo restante estimado**: tras unos minutos de lectura, la barra
  muestra cuánto falta para terminar el libro según tu ritmo real de
  lectura (medido y guardado solo en el dispositivo). La estimación sigue el
  ritmo reciente: lo leído hace mucho va pesando cada vez menos, así que se
  adapta si aceleras o si llegas a un tramo más denso.
- 📊 **Estadísticas de lectura, sumando todos tus dispositivos**: el botón del
  gráfico de la cabecera (o Ajustes → Datos) abre el tiempo que dedicas a leer:
  el total, el de hoy y el de la semana, la media por día leído, los días
  seguidos que llevas con tu mejor racha, una barra por cada uno de los últimos
  treinta días y los libros a los que más rato les echas. **El tiempo de cada
  libro suma lo leído en cada aparato**, y bajo su barra aparece el desglose
  («este dispositivo 2 h · Chrome en Linux 45 min»), así que sabes cuánto te ha
  costado leerlo aunque lo hayas leído a ratos en el móvil y a ratos en el
  ordenador. Los días también son comunes: uno en el que hayas leído en dos
  aparatos cuenta como un solo día de la racha. Se alimentan de las mismas
  muestras que el ritmo, así que solo cuenta el tiempo con un libro abierto y
  pasando páginas: dejar la pestaña abierta no suma. En PDF se cuentan además
  las páginas; en EPUB no hay páginas fijas y la medida es el tiempo. Se pueden
  borrar desde la misma pantalla, en todos los dispositivos a la vez, sin tocar
  los libros ni el progreso.
- ⏱️ **Cuánto llevas con este libro**: la barra del pie del lector abre con el
  tiempo que le has dedicado, y al pulsarlo se despliega su ficha: el total, lo
  leído, las páginas, el ritmo (minutos por página en los PDF), lo que falta
  para terminarlo y el reparto por dispositivos. La misma ficha está en el menú
  «⋯» de cada libro de la biblioteca, porque la barra del pie se puede apagar y
  en el modo inmersivo no aparece.
- 🔍 **Ajuste del PDF**: permite encajar el documento al ancho de la pantalla
  o mostrar la página completa, además del zoom manual y el gesto de pellizco.
  El aumento se ve en tanto por ciento entre las dos lupas, y al pulsarlo se
  abre un panel con los ajustes automáticos, los aumentos más usados y un hueco
  para escribir el que se quiera. En EPUB ese porcentaje es el tamaño de la
  letra. El aumento es de cada libro: el facsímil escaneado se queda al 160 %
  sin que la novela de al lado crezca con él, y un libro que se estrena se abre
  al 100 %, ajustado al ancho.
- ✂️ **Recortar los márgenes**: el botón ✂ analiza el documento, detecta el
  blanco que rodea al texto y lo quita, de modo que en móvil la letra se ve
  bastante más grande. Cada página se comprueba por separado antes de
  pintarla, así que las portadas y las láminas a toda página siguen viéndose
  enteras. La preferencia se recuerda en cada dispositivo.
- 🌙 Papel claro, sepia u oscuro (el tema de la aplicación), zoom, paso de página con botones, teclado (←/→, espacio,
  AvPág/RePág) o deslizando el dedo.
- 👆 **La página asoma mientras se desliza**: al arrastrar con el dedo, la
  página vecina entra de verdad por el lado, en PDF y también en EPUB, en
  lugar de dejar un hueco vacío hasta terminar el gesto. Si el recorrido se
  queda corto, la página vuelve a su sitio y no se pasa nada. Al pulsar los
  márgenes o con el teclado, la página hace sola ese mismo recorrido, así que
  el efecto también se ve en el ordenador.
- 🔠 **Ajustes de texto en EPUB**: tipo de letra (la del libro, con serifa o
  sin serifa), alineación, interlineado, margen lateral y partido de palabras
  al final de línea, con las preferencias guardadas localmente en cada
  dispositivo. Están en dos sitios que enseñan lo mismo: el botón de la letra
  del lector, para tocarlos mientras se lee, y **Ajustes → Lector**, para
  encontrarlos sin abrir un libro. El margen y la alineación son de cada libro
  cuando se cambian leyendo; lo que se elige en **Ajustes → Lector** es el
  punto de partida de los libros que aún no los han tocado. El partido viene activado y se aplica aunque el EPUB no lo
  contemple (lo hace el navegador con el diccionario del idioma del libro, que
  se toma de sus metadatos si el capítulo no lo declara); se puede dejar como
  venga en cada libro o desactivarlo.
- 🗂️ **Ajustes por pestañas**: la pantalla de ajustes se reparte en «Nube»,
  «Biblioteca», «Lector» y «Datos», y recuerda en cuál estabas.
- 🔗 **Configuración portátil**: desde Ajustes puedes copiar un enlace que
  lleva la configuración de la nube (URL, usuario y contraseña, codificados
  en el fragmento `#cfg=…`, que nunca se envía a ningún servidor). Al abrirlo
  en otro dispositivo, el lector queda configurado automáticamente.
- 🔒 **Privacidad**: no hay ningún servidor intermedio, ni analítica ni
  contadores de visitas. El navegador habla directamente con tu nube y las
  credenciales se guardan solo en tu navegador (`localStorage`).
- 🛡️ **Los libros no ejecutan código**: cada capítulo EPUB se limpia antes de
  mostrarse (se quitan los `<script>`, los atributos `on…` y los enlaces
  `javascript:`) y se abre con una política propia, `default-src 'none'`, que
  además le impide conectarse a ninguna parte. Solo el MathJax de PageKeeper
  puede ejecutarse ahí dentro, con un permiso distinto en cada capítulo. La
  aplicación entera lleva a su vez su propia política, que acota de dónde puede
  salir cualquier cosa que se cargue.

## Cómo usarlo

1. Abre la web del lector (o instálala como aplicación desde el navegador).
2. Pulsa ⚙️ **Ajustes** y rellena:
   - **URL de la carpeta WebDAV**, por ejemplo en Nextcloud:
     `https://tu-nube.com/remote.php/dav/files/TU_USUARIO/Libros`
   - **Usuario** y **contraseña de aplicación**.
3. Pulsa **Probar conexión** y después **Guardar**.
4. Tus PDF aparecerán en la biblioteca. Abre uno y lee: la posición se guarda
   sola.

### Enlazar un libro desde otra página

Una web que publique EPUB o PDF puede ofrecer un botón «Leer con PageKeeper»
que abra el libro directamente en el lector:

```html
<a href="https://pagekeeper.github.io/#libro=https%3A%2F%2Ftu-sitio.org%2Flibro.epub">
  Leer con PageKeeper
</a>
```

La dirección del archivo va **codificada** en el fragmento `#libro=` (con
`encodeURIComponent`). Al pulsarlo, PageKeeper pregunta si descargarlo —
enseñando de qué servidor viene—, lo guarda en la biblioteca y lo abre. Si ese
libro ya está en la biblioteca no lo vuelve a descargar: abre el que hay.

Si el archivo se llama con un número o un código, el enlace puede decir con
qué nombre guardarlo, también codificado, detrás de `&nombre=`:

```html
<a href="https://pagekeeper.github.io/#libro=https%3A%2F%2Ftu-sitio.org%2F53647.pdf&nombre=Gu%C3%ADa%20de%20IA">
  Leer con PageKeeper
</a>
```

La extensión es siempre la del archivo que se descarga.

Condiciones para que funcione:

- La dirección debe ser `https` y terminar en `.epub` o `.pdf`,
  o llevar un solo tramo más detrás, como las de la API de Zenodo
  (`…/files/libro.pdf/content`).
- El servidor que aloja el archivo debe permitir la descarga desde otro origen
  (cabecera `Access-Control-Allow-Origin`). GitHub Pages ya lo hace.

### Configuración necesaria en Nextcloud

1. **Contraseña de aplicación**: en Nextcloud ve a *Ajustes → Seguridad →
   Dispositivos y sesiones* y crea una contraseña de aplicación para el
   lector. No uses nunca tu contraseña principal.
2. **Permitir CORS**: los navegadores bloquean por defecto que una web acceda
   a otro dominio. Instala en Nextcloud la app
   [**WebAppPassword**](https://apps.nextcloud.com/apps/webapppassword) y, en
   *Ajustes de administración → WebAppPassword*, añade el dominio donde esté
   publicado el lector (por ejemplo `https://tu-usuario.github.io`).

Con otros servidores WebDAV el requisito es el mismo: deben enviar cabeceras
CORS que permitan el dominio del lector (métodos `GET`, `PUT`, `DELETE`,
`PROPFIND`, `MKCOL` y `MOVE`, y cabeceras `Authorization`, `Content-Type`,
`Depth`, `Destination` y `Overwrite`; las carpetas y el mover libros
  necesitan estos dos últimos métodos). Para detectar escrituras simultáneas,
  conviene además permitir las cabeceras `If-Match` e `If-None-Match`, y
  exponer `ETag` mediante `Access-Control-Expose-Headers`.

## Publicar tu propia copia

1. Haz un *fork* de este repositorio (o súbelo a tu cuenta).
2. En GitHub: *Settings → Pages → Source: GitHub Actions*. El flujo
   `.github/workflows/desplegar.yml` pasa las pruebas de lógica y publica el
   sitio cada vez que se sube algo a `main`.
3. Tu lector quedará en `https://tu-usuario.github.io/<nombre-del-repositorio>/`.

No hay proceso de compilación: es HTML, CSS y JavaScript planos.

### Probarlo en local

```bash
npx serve .
# o bien
python3 -m http.server 8000
```

Y abre `http://localhost:8000`. (Hace falta un servidor; abrir `index.html`
con doble clic no funciona porque la app usa módulos ES.)

Las pruebas automatizadas de sincronización y WebDAV se ejecutan con:

```bash
node --test
```

Esas comprueban la lógica sin navegador. Las de `tests/e2e/` conducen un
Chromium de verdad —que el PDF se pinta, que la barra del pie cabe en un
móvil, que dos dispositivos acaban viendo el mismo tiempo de lectura— y se
lanzan aparte:

```bash
python3 tests/e2e/todas.py
```

Necesitan Playwright de Python, y rclone solo para las que usan la nube (sin
él se saltan). Hay más detalle en `tests/e2e/README.md`.

## Cómo funciona la sincronización

- Cada vez que pasas de página, el progreso se apunta en `localStorage` y, a
  los pocos segundos, se fusiona con el archivo `lector-progreso.json` de tu
  carpeta WebDAV.
- La posición y cada marcador se fusionan por separado. Los marcadores tienen
  identificadores estables y los borrados dejan una marca interna para que una
  copia antigua no los haga reaparecer.
- Los resaltados y las notas se guardan primero en IndexedDB. Cada libro de la
  nube usa un archivo lateral `<nombre>.pagekeeper.json`; cada anotación se
  fusiona por separado y los borrados también dejan una marca interna.
- El tiempo de lectura viaja en ese mismo archivo, desglosado por dispositivo:
  cada aparato solo escribe su casilla y lo que se enseña es la suma, así que
  dos dispositivos leyendo a la vez no se pisan la cuenta y no hace falta
  ninguna marca temporal para fusionarla. Al borrar las estadísticas se apunta
  la fecha del borrado, y cada dispositivo la obedece la primera vez que
  sincroniza (si no, repondría su copia).
- Los cambios pendientes de este navegador prevalecen durante la siguiente
  sincronización aunque su reloj esté desajustado. Cuando WebDAV expone un
  `ETag`, el guardado usa `If-Match` y vuelve a leer y fusionar si otro
  dispositivo ha escrito al mismo tiempo.
- Si no hay conexión, se sigue leyendo con normalidad y el progreso se sube en
  la siguiente sincronización.

## Tecnología

- [PDF.js](https://mozilla.github.io/pdf.js/) (Mozilla) para renderizar los
  PDF, incluido en `vendor/`.
- [epub.js](https://github.com/futurepress/epub.js) + JSZip para los EPUB y
  [MathJax](https://www.mathjax.org/) para las fórmulas, también en `vendor/`
  (se cargan solo al abrir un EPUB).
- JavaScript sin dependencias externas en tiempo de ejecución ni
  empaquetadores.
- Service worker + manifiesto PWA para instalación y uso sin conexión.
- Política de seguridad (CSP) declarada en `index.html`, porque GitHub Pages no
  permite enviar cabeceras propias. `connect-src` queda abierto a propósito: la
  nube WebDAV la elige cada persona y puede estar en cualquier dominio.

## Licencia

© 2026 Juan José de Haro. Código propio bajo licencia MIT (archivo `LICENSE`).

Componentes de terceros incluidos en `vendor/`: PDF.js (Mozilla Foundation,
Apache 2.0), epub.js (FuturePress, BSD), JSZip (MIT), MathJax (Apache 2.0)
e iconos Lucide (ISC).

Libros de ejemplo, en `ejemplos/`:

- *Lazarillo de Tormes* (anónimo), *Alice's Adventures in Wonderland* (Lewis
  Carroll) y *L'auca del senyor Esteve* (Santiago Rusiñol, con dibujos de
  Ramon Casas): dominio público, ediciones de
  [Project Gutenberg](https://www.gutenberg.org/).
- *Orientaciones sobre el uso de herramientas digitales en el ámbito educativo
  desde la perspectiva de la protección de datos*, INTEF,
  [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es).
- *Competència digital docent en intel·ligència artificial*, Generalitat de
  Catalunya, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es).
- *[Artificial intelligence in science education: global insights and future
  directions](https://doi.org/10.1186/s43031-026-00154-2)*, Peng He y Joseph
  Krajcik, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es).

## Uso de inteligencia artificial

PageKeeper se ha programado en diálogo con asistentes de IA, entre ellos
Claude Code, con un nivel de uso de
[cocreación (nivel 4 del MIAE)](https://jjdeharo.github.io/miae/?nivel=4). El
autor decide qué hace el programa y cómo se usa, prueba cada cambio en
pantalla y corrige lo que no funciona; cada versión pasa además pruebas
automáticas de la lógica (`node --test`) y en un navegador (`tests/e2e/`). Las
decisiones de diseño y su motivo están en [`docs/adr/`](docs/adr/).
