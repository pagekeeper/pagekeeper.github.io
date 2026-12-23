# Novedades de PageKeeper

Lo que cambia en cada versión, de lo más reciente a lo más antiguo. Las
versiones se numeran MAYOR.MENOR.PARCHE (ver `js/version.js`) y cada una lleva
su etiqueta en git (`v1.0.0`).

Antes de la 1.0.0 no había versiones numeradas: el detalle de aquel periodo
está en el historial de commits.

## 1.8.6 — 23 de diciembre de 2026

### Cambiado
- El título de la página dice qué es PageKeeper («Lector de PDF y EPUB en el
  navegador»), y no solo su nombre. Se ve en la pestaña del navegador.
- Al compartir la dirección en redes o en un chat sale una imagen con una
  descripción, y los buscadores encuentran también esa descripción.

## 1.8.5 — 22 de diciembre de 2026

### Arreglado
- Un EPUB sustituido por una versión corregida se quedaba en «Descargando…
  100 %» y no llegaba a abrirse, si el cambio tocaba el párrafo por el que se
  iba leyendo. Ahora se abre por el punto más cercano que siga existiendo, o
  por el principio si ese capítulo ya no está. Lo mismo al saltar a un
  marcador y al pintar los subrayados.

## 1.8.4 — 22 de diciembre de 2026

### Arreglado
- Cuando un libro de la nube se sustituye por otra versión con el mismo
  nombre, PageKeeper ya lo nota. Al abrirlo, renueva la portada, el título y
  el autor que enseña la biblioteca, que antes se quedaban para siempre con
  los de la primera versión. Los libros que ya estaban en la biblioteca
  rehacen su portada una vez, la próxima vez que se abren.
- Al abrir un libro de la nube se descarga siempre la versión actual. El
  navegador podía abrir la copia que había guardado la vez anterior.

## 1.8.3 — 18 de diciembre de 2026

### Arreglado
- El enlace `#libro=` ya abre los libros alojados en Zenodo. La dirección que
  Zenodo deja descargar desde otra página acaba en `libro.pdf/content`, y se
  rechazaba por no terminar en `.pdf`.

## 1.8.2 — 18 de diciembre de 2026

### Arreglado
- En el tema oscuro, con «Imágenes en su color», una ilustración que ocupa la
  página entera, como muchas portadas, ya conserva su color. Antes se tomaba
  por una página escaneada y salía en negativo. Las páginas escaneadas y las de
  texto sobre un fondo de imagen se siguen invirtiendo con la página.

## 1.8.1 — 17 de diciembre de 2026

### Cambiado
- El nombre del autor en el pie lleva a IES Bilateria.

## 1.8.0 — 11 de diciembre de 2026

### Añadido
- **Un enlace puede decir con qué nombre se guarda el libro.** Detrás de
  `#libro=<dirección>` puede ir `&nombre=<nombre>`, también codificado. Sirve
  para las webs que guardan sus documentos con un número («53647.pdf»): el
  libro entra en la biblioteca, y en la nube si se elige, con su título. La
  extensión sigue siendo la del archivo que se descarga. La primera en usarlo
  es la Sala de lectura de ChatGPT-IA-edu.

## 1.7.3 — 19 de noviembre de 2026

### Cambiado
- **En el móvil, los EPUB empiezan sin margen lateral.** Hasta ahora el
  margen de partida era del 10 % por lado en cualquier pantalla, y en un
  móvil eso dejaba renglones de pocas palabras. En tabletas y ordenadores
  sigue en el 10 %. Quien ya hubiera movido el margen conserva lo que eligió;
  «Restablecer» lleva ahora al valor de partida de cada dispositivo.

## 1.7.2 — 2 de noviembre de 2026

### Cambiado
- **La app de Android ya está en Google Play.** En la ayuda de primeros pasos,
  «app de Android» lleva ahora a su ficha en Google Play, en todos los idiomas.

## 1.7.1 — 26 de octubre de 2026

### Arreglado
- **Las palabras que no caben en la pantalla ya no se cortan.** En un móvil,
  una palabra más ancha que la columna —un título en letra muy grande, una
  dirección web larga— se cortaba, y lo que sobraba aparecía en la pantalla
  siguiente, encima de otro texto. Pasaba con el título del Lazarillo de
  ejemplo. Ahora una palabra así se parte en dos renglones, y en los títulos
  la letra se reduce lo justo para que cada palabra quepa entera. El resto del
  libro no cambia.

## 1.7.0 — 26 de octubre de 2026

### Añadido
- **App de Android.** PageKeeper se puede instalar como una app más, con su
  icono y sin barra de dirección. Es la misma web: lo que cambia en la web
  llega a la app sin actualizarla.
- **Abrir libros desde otras aplicaciones.** Con la app de Android, un PDF o un
  EPUB se abre con PageKeeper desde el gestor de archivos («Abrir con») o se le
  manda desde otra aplicación («Compartir»). Entra en este dispositivo como uno
  añadido con «+» y se abre al momento, aunque hubiera otro libro abierto; si
  ya estaba en la biblioteca, se abre el que había. Lo que llega sin
  extensión, como pasa con algunas aplicaciones, entra igual.
- **Política de privacidad completa**, en su propia página y en los ocho
  idiomas, enlazada desde el aviso de privacidad del pie.

## 1.6.2 — 28 de septiembre de 2026

### Arreglado
- Los lectores de pantalla anuncian bien los botones de cada ficha de libro o
  carpeta, el «⋯» y el círculo de terminado. La ficha entera era un botón con
  esos botones dentro, y así no se podían anunciar. Con el teclado todo
  funciona como antes: el tabulador se detiene en cada ficha, Intro la abre y
  el siguiente tabulador pasa a sus botones. Con el ratón y el dedo no cambia
  nada.

## 1.6.1 — 28 de septiembre de 2026

### Cambiado
- **PageKeeper ya no cuenta las visitas.** Se ha retirado el contador que
  registraba cada visita en bilateria.org. Además de ser analítica, enviaba la
  dirección completa de la página, y con ella la de un libro abierto por
  enlace. Ahora la aplicación solo habla con su propio sitio, con tu nube y con
  la web de un libro que abras por enlace. El aviso de «Privacidad» del pie lo
  explica.
- El pie indica que PageKeeper se ha creado con IA (nivel 4 del MIAE), y los
  créditos cuentan qué comprueba el autor y de dónde salen los libros de
  ejemplo, con su autoría y su licencia.

### Arreglado
- Los botones de añadir un libro o una carpeta, y de subirlos a la nube, se
  alcanzan con el tabulador y se pulsan con Intro o la barra espaciadora. Antes
  solo respondían al ratón o al dedo.
- La ayuda de los libros de ejemplo describe lo que pasa de verdad: llegan
  solos la primera vez, dos por idioma, en vez de ofrecerse uno cuando la
  biblioteca está vacía.

## 1.6.0 — 28 de septiembre de 2026

### Cambiado
- **Llevar un libro de la nube al dispositivo, o al revés, ahora lo mueve.**
  Donde ponía «Subir a la nube» y «Guardar en este dispositivo» pone «Mover a
  la nube» y «Mover a este dispositivo», y hacen lo que dicen: el libro deja de
  estar donde estaba en vez de quedarse duplicado en los dos sitios. Se lleva
  consigo la página por la que ibas, los marcadores y las anotaciones. Lo mismo
  al arrastrarlo de una sección a la otra.

  El original solo se retira cuando la copia del destino ya está completa, así
  que un fallo por el camino deja el libro donde estaba. Si lo que falla es la
  retirada, se avisa de que ha quedado en los dos sitios.

  Un libro que llega por enlace y se pide en la nube se lee ya desde allí, para
  que lo que se avance en esa sesión viaje entre dispositivos.

## 1.5.1 — 18 de agosto de 2026

### Cambiado
- **El libro que llega por enlace pregunta dónde guardarlo.** Donde había una
  casilla para subirlo «también» a la nube ahora hay dos opciones: guardarlo en
  la nube o guardarlo solo en este dispositivo. Viene marcada la nube, que es
  lo que hace que el libro acompañe a quien lee en todos sus dispositivos.
  Igual que antes, la pregunta solo aparece si hay nube configurada.

## 1.5.0 — 18 de agosto de 2026

### Cambiado
- **Un libro que llega por enlace se pregunta una sola vez.** Antes salían dos
  avisos seguidos del navegador: uno para descargarlo y otro, ya con el libro
  abierto, para decidir si además subía a la nube. Ahora es un único cuadro,
  con el nombre del libro y el servidor del que viene, una casilla para
  guardarlo también en la nube —solo si la hay configurada— y los botones de
  cancelar o añadir. Sin nube, el cuadro se queda en la pregunta de siempre.

  La casilla parte desmarcada: subir a la nube de quien lee es una decisión
  suya, no lo que ocurre si no se fija.

### Arreglado
- **Una casilla dentro de un formulario ya no queda encima de su texto.** La
  regla que apila etiqueta y campo —la que quieren los campos de texto— se
  llevaba por delante a las casillas. Solo se notaba en el cuadro nuevo, que
  es la primera que vive dentro de un formulario.

## 1.4.1 — 18 de agosto de 2026

### Arreglado
- **Los enlaces de un libro a una web de fuera vuelven a abrirse.** Pulsar un
  enlace a YouTube (o a cualquier otra página) dentro de un EPUB no hacía
  nada: el capítulo se pinta en un marco con permisos recortados y el
  navegador bloqueaba en silencio la apertura de la pestaña. Con el botón
  derecho sí funcionaba, porque abrir en otra pestaña ya no lo decide la
  página, y de ahí que pareciera un capricho. Ahora la pestaña la abre el
  lector, que está fuera de ese marco, en lugar de darle más permisos al
  libro. Los enlaces internos —el índice, los saltos entre capítulos— siguen
  resolviéndose dentro como hasta ahora.

## 1.4.0 — 18 de agosto de 2026

### Añadido
- **Un enlace puede abrir un libro directamente.** Una página que publique
  EPUB o PDF ya puede poner un botón «Leer con PageKeeper»: al pulsarlo, el
  libro se descarga, entra en la biblioteca y se abre para leer, sin pasar por
  descargarlo a mano y volver a añadirlo. El enlace se escribe apuntando a
  `pagekeeper.github.io/#libro=<dirección del archivo>`.

  Como la dirección la escribe quien publica la página y no quien lee, la
  descarga se pregunta antes y se enseña de qué servidor viene; solo se
  aceptan direcciones `https` que terminen en `.epub` o `.pdf`. Si el libro ya
  está en la biblioteca no se vuelve a descargar: se abre el que hay. Y con
  una nube configurada se pregunta aparte si además se quiere guardar allí,
  porque esa nube es de quien lee, no del sitio que enlaza.

## 1.3.3 — 16 de agosto de 2026

### Arreglado
- **Los libros se ven con su propia tipografía.** La política de seguridad
  bloqueaba las letras que trae incrustadas un EPUB, así que un libro con
  fórmulas —que casi siempre trae la suya— se leía con la letra del sistema y
  los símbolos salían donde podían. Ahora se cargan, en la pantalla y también
  al imprimir.

## 1.3.2 — 16 de agosto de 2026

### Arreglado
- **Después de imprimir, la flecha vuelve a la biblioteca a la primera.**
  Hacían falta una, dos o más pulsaciones sin que se supiera de qué dependía:
  el documento que se compone para imprimir apuntaba una navegación en el
  historial del navegador cada vez que pasaba por el marco, y la flecha se
  gastaba en deshacer esos pasos invisibles. Dependía de cuántas veces se
  hubiera imprimido y de si habían pasado ya los veinte segundos tras los que
  el documento se suelta.

## 1.3.1 — 15 de agosto de 2026

### Cambiado
- **La biblioteca se abre en cuadrícula.** Quien no haya elegido vista verá
  ahora las portadas en lugar de la lista: una biblioteca se reconoce por las
  cubiertas mucho antes que por los títulos. Los dos botones de siempre siguen
  ahí, y quien elija la lista se queda con ella.

### Arreglado
- **El libro se llama igual en todas partes.** La biblioteca enseñaba el
  título del libro y la cabecera del lector, el nombre del archivo, así que el
  mismo libro aparecía con dos nombres. Ahora manda el mismo en los dos sitios
  —el que hayas puesto tú, si lo has puesto, y si no el del propio libro—, y
  también en el menú «⋯», en la exportación de anotaciones y en la hoja de
  título de la impresión.

## 1.3.0 — 15 de agosto de 2026

### Añadido
- **La hoja de título de la impresión se puede quitar.** El documento empezaba
  siempre con una hoja con el nombre del libro y el autor, incluso desmarcando
  la cubierta y los primeros capítulos, que es justo cuando no se quiere: al
  imprimir un capítulo suelto, esa hoja sobra. Ahora es una casilla, marcada de
  partida, y lo que elijas se recuerda.

## 1.2.0 — 15 de agosto de 2026

### Añadido
- **Las medidas de la impresión se pueden escribir exactas.** Las tres listas
  del diálogo —papel, márgenes y letra— tienen ahora «Personalizado»: el papel
  admite el ancho y el alto en milímetros (un A5 son 148 × 210), el margen sus
  milímetros y la letra sus puntos, con medios puntos. Se recuerda lo escrito
  aunque después se vuelva a A4, y un número imposible se recorta a lo que cabe
  en cuanto se suelta el campo, para verlo antes de que salga en el papel.

## 1.1.1 — 15 de agosto de 2026

### Cambiado
- **La ayuda explica cómo imprimir.** La pestaña «Lector» tiene un apartado
  nuevo con cómo llevar un EPUB al papel, cómo imprimir solo un capítulo y qué
  pasa con los subrayados y las notas. En los ocho idiomas.

## 1.1.0 — 15 de agosto de 2026

### Añadido
- **Los EPUB se pueden imprimir, o guardar en PDF.** En el lector hay un botón
  nuevo (y su entrada en el menú «⋯») que compone el libro para el papel y
  abre el diálogo de impresión del navegador, donde está «Guardar como PDF».
  Se elige el tamaño de la hoja —A4 o Carta—, los márgenes y el cuerpo de
  letra, y qué capítulos van: por omisión el libro entero, pero se puede
  desmarcar lo que no interese e imprimir solo un capítulo.
- **Los subrayados y las notas pueden ir al papel.** Los pasajes salen con su
  color y cada nota, con su llamada, se recoge al final del capítulo junto al
  fragmento al que acompaña. Es una casilla, así que también se puede imprimir
  el texto limpio.

El libro se compone con su propia maquetación —sus hojas de estilo y sus
ilustraciones—, cada capítulo empieza en hoja nueva y los títulos no se quedan
colgando al pie. En los PDF no aparece la opción: esos ya se imprimen
descargándolos.

## 1.0.4 — 15 de agosto de 2026

### Cambiado
- **La versión se ve al pie de la biblioteca**, junto al aviso de copyright.
  Estaba solo al final de los ajustes, y para saber qué versión se está usando
  —lo primero que hace falta cuando algo no va— había que ir a buscarla.

## 1.0.3 — 15 de agosto de 2026

### Arreglado
- **El espacio vuelve a avanzar siempre.** Si lo último que se había pulsado
  con el ratón era el margen de retroceder, ese margen se quedaba con el foco y
  el espacio lo volvía a activar: en vez de seguir leyendo, se retrocedía otra
  vez. Mayúsculas+espacio sigue siendo el camino de vuelta.

## 1.0.2 — 15 de agosto de 2026

### Cambiado
- **La última página ya no finge que pasa.** En los EPUB, al llegar al final
  del libro la página hacía la animación entera y volvía a aparecer la misma,
  como si algo no se hubiera pintado. Ahora el libro sabe cuándo se ha
  terminado: la página se asoma un poco y vuelve, igual que cuando se arrastra
  con el dedo contra el tope. Lo mismo al principio, hacia atrás.
- **El tope se nota también sin dedo.** Pulsando el margen o con las flechas,
  en la primera y la última página no ocurría absolutamente nada, y no
  moverse se parece demasiado a que el toque no se haya registrado. Ahora
  responde con el mismo rebote corto.

## 1.0.1 — 15 de agosto de 2026

### Arreglado
- **Se acabaron los avisos de «en otro dispositivo» que no venían de ningún
  otro dispositivo.** Al ir y volver deprisa —cambiar el zoom, abrir una nota,
  retroceder— mientras se estaba subiendo la posición, lo que bajaba de la nube
  era la lectura de uno mismo de hace unos segundos, y aparecía el cartel
  preguntando adónde ir. Ahora la posición lleva apuntado qué aparato la
  escribió: si fue este, no se pregunta nada y se deja anotado el sitio por el
  que se va de verdad.

## 1.0.0 — 15 de agosto de 2026

Primera versión numerada. Recoge el estado de la aplicación a día de hoy y los
cambios de esta tanda:

### Añadido
- **Las estadísticas conservan los libros borrados.** Al quitar un libro de la
  biblioteca se aparta lo que se leyó de él, así que sigue contando en la lista
  y en su ficha, marcado con un «ya no está en la biblioteca». Se sincroniza
  entre dispositivos, se poda a los 400 días y desaparece al borrar las
  estadísticas.
- **Ocultar un libro de la lista de estadísticas**, desde su ficha. No borra
  nada: vuelve solo en cuanto se lea otro rato.

### Cambiado
- **La comparación entre periodos se hace a la misma altura.** Un tramo en
  curso nunca está terminado, así que enfrentarlo entero al anterior solo decía
  qué día de la semana era hoy («72 % menos» un martes). Ahora la semana y el
  mes se comparan con los mismos días transcurridos del anterior, y el año, con
  los mismos meses cerrados.
- **Repaginar deja de contar como lectura.** Girar el móvil, abrir el índice o
  cambiar el ancho de la ventana reajusta la vista sin que nadie pase de
  página; eso cerraba el tramo de tiempo abierto y regalaba minutos al tiempo
  dedicado.

### Arreglado
- **El mismo libro ya no entra dos veces en el dispositivo.** Se compara el
  contenido y no el nombre del archivo, así que una copia con otro nombre —o el
  ejemplo precargado— ya no aparece como un libro aparte.
