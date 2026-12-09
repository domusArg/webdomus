/* =====================================================================
   NOVEDADES Y GALERÍA DE DOMUS
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que hay que tocar para publicar contenido.
   El inicio, la página de Novedades, el detalle y la galería se arman
   solos a partir de lo que está acá.

   CÓMO AGREGAR UNA NOVEDAD
   1. Subí las fotos a assets/img/novedades/
   2. Copiá un bloque { ... } de la lista NOVEDADES y pegalo ARRIBA de todo.
   3. Cambiá los datos. El "id" tiene que ser único (por ejemplo "n7").
   4. La fecha va en formato AAAA-MM-DD (ej: "2025-03-03").
      Si no tiene fecha, dejala vacía: "".
   5. Las rutas de imágenes van SIN "./" ni "../" (ej: "assets/img/novedades/foto.jpg").

   CÓMO AGREGAR UN ÁLBUM A LA GALERÍA
   Lo mismo en la lista ALBUMES. Si el álbum es de una novedad, poné el
   id de la novedad en "novedad" y el id del álbum en "album" de la novedad:
   así las fotos aparecen en el detalle y en la galería.

   Tipos de bloque para "contenido" de la novedad:
     { tipo: "texto",  html: "Párrafo. Se puede usar <strong>negrita</strong> y <br>." }
     { tipo: "imagen", src: "assets/img/...", alt: "Descripción de la foto" }
     { tipo: "video",  src: "https://www.youtube.com/embed/ID" }
     { tipo: "lista",  titulo: "Bibliografía", items: ["...", "..."] }
     { tipo: "archivo", src: "domusinformador.pdf", texto: "Descargar periódico" }
   ===================================================================== */

/* Link de la web de recomendaciones de familias (pegar acá) */
const URL_RECOMENDACIONES = "PEGAR_AQUI_EL_LINK_DE_LA_WEB_DE_RECOMENDACIONES";

/* ORDEN DE LAS NOVEDADES
   "fecha"  → se ordenan solas, de la más reciente a la más antigua.
   "manual" → se muestran en el mismo orden en que están escritas abajo
              (la primera de la lista es la primera en la web).
   NOVEDAD PRINCIPAL: agregale  destacada: true,  a UNA novedad y pasa a ser
   la principal (la grande del inicio y la destacada de Novedades),
   sin importar la fecha ni el orden. Si ninguna la tiene, la principal es la primera. */
const ORDEN = "manual";

/* Categorías disponibles (el orden es el de los filtros) */
const CATEGORIAS = ["Eventos", "Capacitaciones", "Publicaciones", "Colaboraciones", "Prensa"];

const NOVEDADES = [
  {
    id: "proyectohospitales",
    titulo: "Proyecto TBL en hospitales públicos",
    fecha: "2026",
    categoria: "Publicaciones",
    imagen: "assets/img/novedades/portadaVideoHospitales.png",
    alt: "Portada video Youtube",
    resumen: "Conoce el proyecto de implementación de Terapia Basada en Lego en hospitales públicos de la Ciudad de Buenos Aires, Argentina.",
    contenido: [
      { tipo: "video", src: "https://www.youtube.com/embed/Tuk8wP9JAfM" },
      
    ]
  },
  {
    id: "apdeca",
    titulo: "Charla APDECA",
    fecha: "2026-11-13",
    categoria: "Eventos",
    imagen: "assets/img/novedades/apdeca1.jpeg",
    alt: "Fotografía Lic. Jazmín Ramírez dando charla de APDECA",
    resumen: "En la jornada de cierre de APDECA Desarrollo reflexionamos sobre cómo acompañar desde la infancia la comprensión respetuosa del diagnóstico de autismo, promoviendo la identidad, la autonomía y la propia voz de cada persona.",
    contenido: [
      { tipo: "texto", html: "Fue un honor ser parte de la jornada de cierre de año de la asociación de pediatras del desarrollo APDECA y compartir un espacio de reflexión sobre un tema tan importante y poco discutido: cómo acompañar la comunicación y la comprensión del diagnóstico de autismo. Conocer la propia condición puede ser el inicio de un camino hacia una vida independiente e interdependiente. <br> <br> Comprender cómo somos, participar en las decisiones sobre nuestra vida y reconocer los apoyos que necesitamos nos permite construir un recorrido propio y en relación con otros. Abrir estas conversaciones desde la infancia, de manera gradual y respetuosa, es reconocer la dignidad de cada persona y su derecho a acceder a información que le ayude a comprenderse y a construir su identidad. <br> <br> Una identidad que va mucho más allá del diagnóstico y que también se nutre de sus intereses, sus fortalezas, sus experiencias y sus vínculos. Acompañar este proceso es hacer lugar a la propia voz, a las preguntas, a las decisiones y a las distintas maneras de ser y de estar con otros." },
      { tipo: "carrusel", titulo: "Fotos de la jornada", fotos: [
    { src: "assets/img/novedades/apdeca2.png", alt: "foto APDECA"},
    { src: "assets/img/novedades/apdeca3.png", alt: "foto APDECA" },
    { src: "assets/img/novedades/apdeca4.png", alt: "foto APDECA" }
  ] },
    ]
  },
  {
    id: "informador",
    titulo: "Domus - El informador",
    fecha: "2025-03-03",
    categoria: "Publicaciones",
    imagen: "assets/img/novedades/domusInformador.png",
    alt: "Portada del periódico Domus - El informador",
    resumen: "Con mucha alegría les compartimos la versión digital del periódico de Domus. Para que conozcas un poco más sobre el espacio, el equipo y, por sobre todo, de los chicos y sus creaciones.",
    contenido: [
      { tipo: "texto", html: "Con mucha alegría les compartimos la versión digital del periódico de Domus. Para que conozcas un poco más sobre el espacio, el equipo y por sobre todo... de los chicos y sus creaciones!" },
      { tipo: "archivo", src: "domusinformador.pdf", texto: "Descargar el periódico (PDF)" }
    ]
  },
  {
    id: "n1",
    titulo: "Panel creatividad e inclusión en el Congreso de la Nación Argentina",
    fecha: "2024-11-24",
    categoria: "Eventos",
    imagen: "assets/img/novedades/panelCreatividad.png",
    alt: "Panel de creatividad e inclusión en el Congreso de la Nación",
    resumen: "Compartimos sobre creatividad e inclusión en una mesa realizada en el Congreso de la Nación Argentina, en el marco de la presentación del proyecto \"Sin ofender\".",
    contenido: [
      { tipo: "texto", html: "Hoy tuve la oportunidad de compartir sobre creatividad e inclusión junto a una mesa increíble que se llevó adelante en el Congreso de la Nación Argentina, en el marco de la presentación del proyecto 'Sin ofender'.<br><br>Fue un honor escuchar e intercambiar con Luciana Garabello (artista y autora de 'Sin ofender') Paola Jelonche y Graciela Suchowiercha (COPIDIS), junto a Adriana Tassotti y el equipo de Loros Parlantes.<br><br>Gracias por la invitación y por la confianza infinita a todo el equipo del Centro Cultural San Martín: Máximo Jacoby, Alejandro Cejas y equipo." },
      { tipo: "video", src: "https://www.youtube.com/embed/hXR4fvrNMyY" },
      { tipo: "texto", html: "Es fundamental involucrarnos y seguir trabajando en proyectos con significado y con impacto social. Y sobre todo, es esencial conectar e integrar salud, educación, arte y cultura para atender y acompañar a la comunidad neurodivergente.<br><br><strong>Palabras clave:</strong> Club Lego, Terapia Basada en Lego, Club de artistas, taller de autoconocimiento, Mindfulness, Paisajes emocionales" }
    ]
  },
  {
    id: "n2",
    titulo: "Capacitación en TBL - Posadas, Misiones",
    fecha: "2024-11-15",
    categoria: "Capacitaciones",
    imagen: "assets/img/novedades/capacitacionTBL.png",
    alt: "Capacitación en Terapia Basada en LEGO en Posadas, Misiones",
    resumen: "Capacitación en Terapia Basada en LEGO® para profesionales en Posadas, Misiones.",
    album: "a-posadas",
    contenido: []
  },
  {
    id: "n3",
    titulo: "“Construyendo conexiones”, Club LEGO® en el Centro Cultural San Martín",
    fecha: "2024-07-11",
    categoria: "Eventos",
    imagen: "assets/img/novedades/sanMartin.webp",
    alt: "Club LEGO abierto y gratuito en el Centro Cultural San Martín",
    resumen: "La primera experiencia abierta y gratuita de Club LEGO® en el Centro Cultural San Martín: 45 chicos y chicas construyendo juntos con sus familias.",
    album: "a-sanmartin",
    contenido: [
      { tipo: "texto", html: "<strong>Introducción</strong><br>Argentina es un país con una tradición de apertura y respeto por la diversidad cultural y ha tenido a lo largo de su historia hitos importantes en términos de derechos. Resulta fundamental seguir trabajando para ampliar el acceso, las oportunidades y la participación de las personas neurodivergentes en términos de salud, educación y empleo. Asimismo, es muy necesario abrir y expandir los apoyos a contextos no médicos, como el arte y la cultura.<br><br>Estos espacios no solo favorecen su desarrollo integral, sino que también permiten que sus aportes enriquezcan a la comunidad en su conjunto. Al abrir estos horizontes, rompemos con la visión tradicional que reduce a las personas neurodivergentes a sujetos de atención médica, y las reconocemos como actores activos, valiosos y creativos en la construcción de una comunidad más justa e inclusiva. La diversidad debe ser vista como una fuente de enriquecimiento que fortalece el sistema social, ya que su exclusión afecta el equilibrio y las conexiones que mantienen viva a la sociedad<br><br>En las últimas décadas se ha observado un incremento en la prevalencia de niños con condiciones del neurodesarrollo, desafíos en la comunicación y socialización. Del mismo modo, transitamos una época en la que han disminuido las oportunidades para jugar y para comunicarnos sin dispositivos de por medio. En este contexto, se ha evidenciado la necesidad de enfoques terapéuticos centrados en la construcción de la identidad social, la motivación y la colaboración entre pares, más allá de los enfoques tradicionales mediados por adultos. En esa línea se inscribe el surgimiento de la Terapia Basada en LEGO® (TBL), creada por el Dr. Daniel LeGoff hacia finales de los años '90.<br><br>El Dr. LeGoff desarrolló esta modalidad de terapia con el objetivo de mejorar la socialización de niños dentro del espectro autista. Se utilizan bloques LEGO® como herramienta principal, para fomentar la expresión, la comunicación y la resolución de problemas mediante la colaboración entre pares. Este método no solo ofrece una alternativa a las intervenciones tradicionales, sino que aborda de manera efectiva aspectos clave como la motivación social y el sentido de pertenencia. El Club LEGO® se plantea como un espacio en el que, a través del juego y la construcción, las personas neurodivergentes aprenden a colaborar y a generar vínculos significativos mientras se divierten.<br><br>La TBL se ha implementado e investigado en muchos países alrededor del mundo y se implementa de manera regular desde hace diez años en la región. En Argentina, se llevan adelante clubes de LEGO® especialmente en el ámbito clínico de forma privada." },
      { tipo: "texto", html: "<strong>El Club LEGO® en el San Martín</strong><br>El sábado 18 de mayo de 2024 se llevó a cabo la primera experiencia abierta y gratuita de Club LEGO® en el Centro Cultural San Martín en la Ciudad de Buenos Aires. Participaron un total de 45 chicos/as, de entre 5 a 20 años, los cuales fueron acompañados por sus padres, madres y/o cuidadores.<br><br>La organización de esta jornada estuvo a cargo de la Lic. Jazmín Ramírez Landazábal, quien fue invitada a desarrollar esta actividad por las autoridades del Centro Cultural San Martín (Mariana Ron, Máximo Jacoby), y la artista Luciana Garabello junto a su hija Luisa Oxenford, en el marco de la presentación de la muestra de arte \"Sin ofender\". Este ciclo de actividades artísticas y culturales, partió de la publicación del libro homónimo, escrito por madre e hija, el cual propone un mensaje de respeto y concientización sobre el espectro autista.<br><br>El Club LEGO®, presentado como \"Construyendo conexiones\", consistió en la organización de una jornada pública, abierta y gratuita en la que se invitaba a la comunidad a llevar a sus hijos/as a participar de un encuentro lúdico para construir con bloques de LEGO®. La participación requirió de una inscripción previa, realizada mediante un formulario online. En este formulario, además de los datos básicos como nombre y edad, se incluyeron preguntas sobre fortalezas, desafíos e intereses de los participantes. Esto permitió recopilar información relevante para utilizar durante la actividad, así como una mejor preparación del equipo facilitador, posibilitando identificar necesidades específicas de algunos de los participantes en cuanto al nivel de apoyo. Se solicitó además, el consentimiento para el uso de fotos, videos y otros materiales relacionados con la actividad para posterior difusión.<br><br>Asimismo, se envió a las familias antes del evento un recurso descargable con una historia social, a modo de anticipador para los participantes. El equipo facilitador contó con la participación de profesionales en psicología formados en TBL (Marina Cobian, Alejandro Lago, Alicia Paniagua y Florencia Navarro), quienes junto al personal del Centro Cultural (Alejandro Cejas) colaboraron con la recepción de los participantes y estuvieron disponibles para guiar y dar soporte durante toda la jornada. El taller se diseñó de esta manera para asegurar que el Club LEGO® sucediera con total fluidez y se pudieran ofrecer los apoyos respetando las necesidades individuales de cada participante.<br><br>La consigna de la jornada se basó en que los participantes construyeran un bosque y figuras de tigres, utilizando la temática del libro \"Sin ofender\". Se dispusieron mesas para la construcción colaborativa y cajas con piezas libres de diferentes colores. Se incluyó una \"zona de calma\", equipada con almohadones, papel, marcadores y una bolsa de objetos sensoriales, como una alternativa para aquellos participantes que necesitaran de un espacio con menos estímulos para descansar.<br><br>Para brindar contexto, se imprimieron hojas con las \"Reglas de la buena onda\" y se comunicó el plan de construcción con un lenguaje claro, así todos los participantes tenían información sobre la jornada y sobre el acuerdo para construir y hacer con otros en un marco de respeto, diversión y convivencia. Estas reglas incluían el uso de palabras amables, el respeto por el cuerpo y las ideas de los demás, y la disposición a ayudar o pedir ayuda cuando fuera necesario." },
      { tipo: "imagen", src: "assets/img/novedades/sanMartin2.webp", alt: "Jornada Construyendo conexiones en el Centro Cultural San Martín" },
      { tipo: "texto", html: "<strong>Reflexiones</strong><br>En \"Construyendo conexiones\", se generó un encuentro inesperado y enriquecedor entre personas que no se conocían. El espacio no solo sirvió como escenario físico, sino como un verdadero punto de conexión, donde los participantes, desde sus diferencias, pudieron compartir ideas y trabajar juntos en la creación de algo valioso. Lo más sorprendente fue cómo, sin una relación previa, surgió una comunidad vibrante y dinámica. Este proyecto evidenció el inmenso potencial de los espacios colaborativos en contextos culturales para transformar encuentros casuales en experiencias colectivas, donde la creatividad y el vínculo fortalecen el sentido de pertenencia. Fue muy emocionante no solo ver a los chicos, sino también a tantas familias conectando, sonriendo y sintiéndose parte de una comunidad valiosa.<br><br>Desde el lente de Gaston Bachelard en \"La poética del espacio\", estos lugares dejan de ser simples escenarios físicos y se convierten en espacios habitados simbólicamente. Los espacios en los que nos movemos y participamos nos conectan con lo íntimo y lo colectivo, permitiéndonos soñar y compartir. En nuestro proyecto, el San Martín trascendió lo material para volverse un lugar donde las personas se encontraron no solo con los otros, sino consigo mismas. Al colaborar, llenaron ese espacio de significado, y como sugiere Bachelard, crearon un lugar donde lo individual y lo colectivo se entrelazan, generando una experiencia transformadora.<br><br>Pertenecer es fundamental para el bienestar humano. La necesidad de ser parte de un todo más grande es intrínseca a nuestra naturaleza. La exclusión, por el contrario, rompe esa dinámica vital, generando aislamiento y sufrimiento. El \"entre\", como espacio de encuentro y colaboración, nos invita a valorar y fomentar una convivencia inclusiva, donde todos puedan contribuir y sentirse parte del sistema. Solo a través de la interacción y el reconocimiento mutuo, las sociedades logran florecer y desarrollar su verdadero potencial.<br><br>Michael Tomasello plantea que lo que nos hace verdaderamente humanos es nuestra capacidad única para colaborar y compartir objetivos comunes. A diferencia de otras especies, los seres humanos han desarrollado una habilidad sofisticada para trabajar en conjunto hacia metas compartidas, lo que da lugar a formas complejas de cultura, lenguaje y pensamiento. La socialización juega un rol crucial en este proceso, ya que es a través de la interacción con los demás que aprendemos las normas, valores y habilidades que nos permiten convivir y colaborar. La colaboración, por lo tanto, no es solo una estrategia de supervivencia, sino el fundamento de nuestra identidad como seres humanos. Es en este \"entre\" —en la relación con los otros— donde se construye nuestra humanidad.<br><br>Este proyecto permitió experimentar la sinergia creativa y la construcción de conexiones valiosas para la comunidad. Es importante continuar fomentando y expandiendo iniciativas que nos inspiran y conmueven. Proyectos que desde una perspectiva social, aumentan la participación y nos permiten seguir siendo y haciendo... a partir de las fortalezas y la humanidad compartida." },
      { tipo: "lista", titulo: "Bibliografía", items: [
        "Bachelard, G. (2000). La Poética del espacio. Fondo de Cultura Económica.",
        "Baron-Cohen, S., De La Cuesta, G. G., LeGoff, D. B., & Krauss, G. W. (2014). LEGO®-Based Therapy: How to build social competence through LEGO®-Based Clubs for children with autism and related conditions. Jessica Kingsley Publishers.",
        "LeGoff, D. B. (2024). Terapia Basada en Lego: teoría y práctica actual. Editorial Akadia.",
        "LeGoff, D. B. (2017). How LEGO®-based Therapy for Autism Works: Landing on My Planet. Jessica Kingsley Publishers.",
        "LeGoff, D.B. (2004). Use of LEGO© as a Therapeutic Medium for Improving Social Competence. Autism Dev Disord 34, 557–571.",
        "Narzisi, A., Sesso, G., Berloffa, S., Fantozzi, P., Muccio, R., Valente, E., Viglione, V., Villafranca, A., Milone, A., & Masi, G. (2021). Could You Give Me the Blue Brick? LEGO®-Based Therapy as a Social Development Program for Children with Autism Spectrum Disorder: A Systematic Review. Brain sciences, 11(6), 702.",
        "Tomasello, Michael (2021). Lo que nos hace humanos, una teoría de la ontogenia. Dr Buk."
      ] }
    ]
  },
  {
    id: "n4",
    titulo: "Colaboración en el proyecto \"Sin ofender\"",
    fecha: "2024-07-08",
    categoria: "Colaboraciones",
    imagen: "assets/img/novedades/sinofender.webp",
    alt: "Presentación del libro Sin ofender",
    resumen: "Presentación del libro \"Sin ofender\" junto a Luciana Garabello y Luisa Oxenford.",
    album: "a-sinofender",
    contenido: [
      { tipo: "texto", html: "Presentación del libro 'Sin ofender' junto a Luciana Garabello y Luisa Oxenford." }
    ]
  },
  {
    id: "n5",
    titulo: "Libro “Paisajes emocionales”",
    fecha: "",
    categoria: "Publicaciones",
    imagen: "assets/img/novedades/paisajesemocionales.png",
    alt: "Portada del libro Paisajes emocionales",
    resumen: "Un libro para acompañar a niños y niñas a explorar y comprender sus emociones de forma creativa, con actividades de Mindfulness y arte.",
    contenido: [
      { tipo: "texto", html: "“Paisajes emocionales” es un libro diseñado para acompañar a los niños y niñas en la exploración y comprensión de sus emociones de una manera creativa. Es una semilla para que puedan recorrer un camino de autoconocimiento por medio de diferentes actividades basadas en técnicas de Mindfulness y arte. El libro propone jugar, recortar, dibujar, pintar o hacer collage con actividades interactivas en cada una de sus páginas. El recorrido parte de la guía de un adulto (madres, padres, cuidadores, educadores o terapeutas) y les propone herramientas para que puedan acercar y regalar una habilidad que los niños y niñas van a tener cerca toda la vida... y que les va a permitir sentirse un poco más seguros, apoyados y valorados." },
      { tipo: "video", src: "https://www.youtube.com/embed/vpAy87lw940" },
      { tipo: "texto", html: "<strong>¿A quién está dirigido?</strong><br>Chicos/as a partir de los 6 años, padres, profesionales y docentes." },
      { tipo: "texto", html: "<strong>¿Dónde comprarlo?</strong><br>Podés adquirir el libro a la editorial AKADIA o en su red de librerías en todo el país. También podés contactarnos para poder realizar la compra de forma directa." }
    ]
  }
];

const ALBUMES = [
  {
    id: "a-posadas",
    titulo: "Capacitación en TBL, Posadas",
    fecha: "2024-11-15",
    categoria: "Capacitaciones",
    novedad: "n2",
    fotos: [
      { src: "assets/img/novedades/capacitacionTBL.png", alt: "Capacitación en TBL en Posadas, Misiones", epigrafe: "Capacitación en TBL, Posadas, Misiones" },
      { src: "assets/img/novedades/capacitacionTBL2.png", alt: "Profesionales en la capacitación en TBL en Posadas", epigrafe: "Capacitación en TBL, Posadas, Misiones" }
    ]
  },
  {
    id: "a-sanmartin",
    titulo: "Club LEGO® en el Centro Cultural San Martín",
    fecha: "2024-05-18",
    categoria: "Eventos",
    novedad: "n3",
    fotos: [
      { src: "assets/img/novedades/sanMartin.webp", alt: "Participantes construyendo con LEGO en el Centro Cultural San Martín", epigrafe: "Construyendo conexiones, Centro Cultural San Martín" },
      { src: "assets/img/novedades/sanMartin2.webp", alt: "Familias en la jornada Construyendo conexiones", epigrafe: "Construyendo conexiones, Centro Cultural San Martín" }
    ]
  },
  {
    id: "a-sinofender",
    titulo: "Presentación de \"Sin ofender\"",
    fecha: "2024-07-08",
    categoria: "Colaboraciones",
    novedad: "n4",
    fotos: [
      { src: "assets/img/novedades/sinofender.webp", alt: "Presentación del libro Sin ofender", epigrafe: "Presentación del libro \"Sin ofender\"" },
      { src: "assets/img/novedades/sinofender2.webp", alt: "Presentación del libro Sin ofender", epigrafe: "Presentación del libro \"Sin ofender\"" },
      { src: "assets/img/novedades/sinofender3.webp", alt: "Presentación del libro Sin ofender", epigrafe: "Presentación del libro \"Sin ofender\"" }
    ]
  },
  {
    id: "a-drdaniel",
    titulo: "Curso de Lego Based Therapy con el Dr. Daniel LeGoff",
    fecha: "2023-01-01",
    categoria: "Capacitaciones",
    fotos: [
      { src: "assets/img/novedades/drDaniel.png", alt: "Equipo de Domus en el curso de Lego Based Therapy con el Dr. Daniel LeGoff", epigrafe: "Compartiendo nuevamente la experiencia de Domus en el curso 2023 de Lego Based Therapy junto al Dr. Daniel" }
    ]
  },
  {
    id: "a-uba",
    titulo: "Capacitación en la Facultad de Psicología (UBA)",
    fecha: "",
    categoria: "Capacitaciones",
    fotos: [
      { src: "assets/img/novedades/UBA.png", alt: "Capacitación en la Facultad de Psicología de la UBA", epigrafe: "Capacitación en Facultad de Psicología (UBA)" }
    ]
  },
  {
    id: "a-tolombon",
    titulo: "Paisajes emocionales en Tolombón, Salta",
    fecha: "",
    categoria: "Publicaciones",
    fotos: [
      { src: "assets/img/novedades/paisajesHospital.png", alt: "Actividad de Paisajes emocionales en la escuela María Luisa López de Tolombón", epigrafe: "Paisajes emocionales en la escuela María Luisa López en Tolombón, Salta" }
    ]
  }
];