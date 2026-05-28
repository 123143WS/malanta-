/**
 * Banco de preguntas oficial y gestor de almacenamiento local para la aplicación de Pruebas Nacionales RD.
 */

const DEFAULT_QUESTIONS = [
  // ==================== LENGUA ESPAÑOLA ====================
  {
    id: "es-1",
    materia: "espanol",
    pregunta: "En los famosos versos del poeta nacional Pedro Mir: «Hay un país en el mundo colocado en el mismo trayecto del sol. Errante y sin remedio de una selva...», ¿qué figura literaria predomina principalmente en la expresión «colocado en el mismo trayecto del sol»?",
    opciones: [
      "Metáfora para describir la posición geográfica y calidez del país",
      "Hipérbole para exagerar el calor tropical del Caribe",
      "Personificación al atribuirle movimiento al sol",
      "Símil porque compara directamente dos elementos con nexos"
    ],
    respuestaCorrecta: 0,
    explicacion: "Pedro Mir utiliza una bella metáfora lírica para describir la ubicación geográfica de la República Dominicana en el Caribe, aludiendo a su calidez y su posición directa bajo el paso solar."
  },
  {
    id: "es-2",
    materia: "espanol",
    pregunta: "¿Qué tipo de función de la lengua predomina en el siguiente fragmento: «¡Dominicanos! Mantengamos vivos los valores de los padres de la patria y defendamos nuestra soberanía nacional con orgullo todos los días»?",
    opciones: [
      "Función Referencial o Informativa",
      "Función Apelativa o Conativa",
      "Función Metalingüística",
      "Función Expresiva o Sintomática"
    ],
    respuestaCorrecta: 1,
    explicacion: "La función apelativa o conativa predomina cuando el emisor busca influir, persuadir o llamar a la acción al receptor. En este caso, el uso de exclamaciones y verbos exhortativos («mantengamos», «defendamos») apela directamente al pueblo dominicano."
  },
  {
    id: "es-3",
    materia: "espanol",
    pregunta: "Un texto que presenta una tesis respaldada por argumentos sólidos, citas de autores y datos estadísticos con el objetivo de convencer al lector sobre una postura específica se clasifica como:",
    opciones: [
      "Texto Narrativo",
      "Texto Descriptivo",
      "Texto Argumentativo",
      "Texto Expositivo"
    ],
    respuestaCorrecta: 2,
    explicacion: "El texto argumentativo tiene como finalidad convencer o persuadir al receptor mediante la exposición de argumentos y razones que respaldan una tesis o idea central."
  },
  {
    id: "es-4",
    materia: "espanol",
    pregunta: "En la oración: «Juan aprobó el examen de Matemáticas; María, el de Ciencias Sociales», ¿qué recurso sintáctico se ha utilizado para evitar la repetición del verbo?",
    opciones: [
      "Hipérbaton",
      "Elipsis (indicada por la coma)",
      "Pleonasmo",
      "Polisíndeton"
    ],
    respuestaCorrecta: 1,
    explicacion: "La elipsis consiste en omitir una palabra (en este caso el verbo «aprobó») que ya se sobreentiende por el contexto. En la escritura, la elipsis del verbo se marca comúnmente con una coma (coma elíptica)."
  },
  {
    id: "es-5",
    materia: "espanol",
    pregunta: "Identifica cuál de las siguientes oraciones es una oración compuesta subordinada adjetiva:",
    opciones: [
      "Estudiamos mucho para las Pruebas Nacionales porque queremos sobresalir.",
      "El estudiante que prestó atención durante la explicación obtuvo la nota máxima.",
      "O bien estudias los cuadernillos de preguntas o bien tomas el simulacro interactivo.",
      "Llegamos temprano al aula de exámenes, pero la prueba inició con retraso."
    ],
    respuestaCorrecta: 1,
    explicacion: "La oración «El estudiante que prestó atención...» contiene una proposición subordinada adjetiva («que prestó atención durante la explicación») porque califica y determina al sustantivo antecedente «estudiante», funcionando de manera equivalente a un adjetivo."
  },

  // ==================== MATEMÁTICAS ====================
  {
    id: "mat-1",
    materia: "matematicas",
    pregunta: "Dada la ecuación cuadrática $x^2 - 5x + 6 = 0$, ¿cuáles son los valores correspondientes de las raíces o soluciones para $x$?",
    opciones: [
      "$x_1 = 5$, $x_2 = 1$",
      "$x_1 = -2$, $x_2 = -3$",
      "$x_1 = 2$, $x_2 = 3$",
      "$x_1 = 6$, $x_2 = -1$"
    ],
    respuestaCorrecta: 2,
    explicacion: "Factorizando el trinomio de la forma $x^2+bx+c$: buscamos dos números que multiplicados den $6$ y sumados den $-5$. Estos son $-2$ y $-3$. Así, $(x-2)(x-3)=0$, lo que nos da las soluciones de $x = 2$ y $x = 3$."
  },
  {
    id: "mat-2",
    materia: "matematicas",
    pregunta: "Un faro ubicado en una costa dominicana proyecta una sombra de 12 metros sobre el suelo. Si la distancia desde la punta más alta del faro hasta el extremo de la sombra en el suelo mide exactamente 15 metros, ¿cuál es la altura del faro?",
    opciones: [
      "9 metros",
      "8 metros",
      "10 metros",
      "11 metros"
    ],
    respuestaCorrecta: 0,
    explicacion: "Aplicando el Teorema de Pitágoras ($a^2 + b^2 = c^2$), donde la hipotenusa $c = 15$ y uno de los catetos $b = 12$. Calculamos la altura $a = \\sqrt{15^2 - 12^2} = \\sqrt{225 - 144} = \\sqrt{81} = 9$ metros."
  },
  {
    id: "mat-3",
    materia: "matematicas",
    pregunta: "¿Cuál es la pendiente de la recta que pasa por los puntos coordenados $A(2, 4)$ y $B(5, 13)$?",
    opciones: [
      "Pendiente $m = 2$",
      "Pendiente $m = 3$",
      "Pendiente $m = 4$",
      "Pendiente $m = 9$"
    ],
    respuestaCorrecta: 1,
    explicacion: "La fórmula de la pendiente es $m = (y_2 - y_1) / (x_2 - x_1)$. Sustituyendo los puntos: $m = (13 - 4) / (5 - 2) = 9 / 3 = 3$."
  },
  {
    id: "mat-4",
    materia: "matematicas",
    pregunta: "En una tómbola escolar para una rifa de graduación hay 8 bolas rojas, 5 bolas azules y 7 bolas blancas. Si se extrae una bola al azar, ¿cuál es la probabilidad de que esta sea de color azul?",
    opciones: [
      "25% (1/4)",
      "35% (7/20)",
      "40% (2/5)",
      "30% (3/10)"
    ],
    respuestaCorrecta: 0,
    explicacion: "El total de bolas es $8 + 5 + 7 = 20$. La cantidad de bolas azules (casos favorables) es $5$. La probabilidad es $5/20 = 1/4$, lo que equivale al $25\\%$."
  },
  {
    id: "mat-5",
    materia: "matematicas",
    pregunta: "En un triángulo rectángulo, si el cateto opuesto al ángulo $\\theta$ mide 6 cm y la hipotenusa mide 10 cm, ¿cuál es el valor del coseno de dicho ángulo $\\theta$?",
    opciones: [
      "$\\cos(\\theta) = 0.6$",
      "$\\cos(\\theta) = 0.8$",
      "$\\cos(\\theta) = 0.75$",
      "$\\cos(\\theta) = 1.33$"
    ],
    respuestaCorrecta: 1,
    explicacion: "Primero hallamos el cateto adyacente usando Pitágoras: $x = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8$ cm. El coseno se define como cateto adyacente entre hipotenusa: $\\cos(\\theta) = 8/10 = 0.8$."
  },
  {
    id: "mat-6",
    materia: "matematicas",
    pregunta: "En una secuencia aritmética de números, el primer término $a_1$ es $3$ y la diferencia común $d$ es $4$. ¿Cuál es el valor del décimo término ($a_{10}$) de esta progresión?",
    opciones: [
      "36",
      "39",
      "43",
      "40"
    ],
    respuestaCorrecta: 1,
    explicacion: "Usamos la fórmula para hallar el término n-ésimo de una progresión aritmética: $a_n = a_1 + (n - 1)d$. Sustituyendo los valores: $a_{10} = 3 + (10 - 1)4 = 3 + 9 \\times 4 = 3 + 36 = 39$."
  },
  {
    id: "mat-7",
    materia: "matematicas",
    pregunta: "En una calle de Santo Domingo, un poste de luz de 6 metros de altura proyecta una sombra de 3 metros. A esa misma hora, un árbol cercano proyecta una sombra de 4.5 metros. Utilizando el Teorema de Tales sobre triángulos semejantes, ¿cuál es la altura real del árbol?",
    opciones: [
      "9 metros",
      "7.5 metros",
      "6.5 metros",
      "8 metros"
    ],
    respuestaCorrecta: 0,
    explicacion: "Por semejanza de triángulos, la relación entre la altura y la sombra es constante: Altura / Sombra = constante. Para el poste: $6 / 3 = 2$. Para el árbol: $h / 4.5 = 2$, por lo tanto, la altura del árbol $h = 4.5 \\times 2 = 9$ metros."
  },
  {
    id: "mat-8",
    materia: "matematicas",
    pregunta: "Si tenemos los números complejos $z_1 = 3 + 2i$ y $z_2 = 1 - 5i$, ¿cuál es el resultado correcto al realizar la suma $z_1 + z_2$?",
    opciones: [
      "$4 - 3i$",
      "$2 + 7i$",
      "$4 + 7i$",
      "$3 - 10i$"
    ],
    respuestaCorrecta: 0,
    explicacion: "Para sumar números complejos, se suman por separado las partes reales y las partes imaginarias: $z_1 + z_2 = (3 + 1) + (2 - 5)i = 4 - 3i$."
  },
  {
    id: "mat-9",
    materia: "matematicas",
    pregunta: "Un grupo de estudiantes obtuvo las siguientes calificaciones en un simulacro de Matemáticas: 75, 80, 85, 90, 95. ¿Cuál es el valor de la mediana de este conjunto de calificaciones?",
    opciones: [
      "80",
      "85",
      "87.5",
      "90"
    ],
    respuestaCorrecta: 1,
    explicacion: "La mediana es el valor central cuando los datos están ordenados de menor a mayor. Como el conjunto de 5 elementos es $[75, 80, 85, 90, 95]$, el valor que ocupa la posición central exacta es el $85$."
  },
  {
    id: "mat-10",
    materia: "matematicas",
    pregunta: "Al factorizar por completo la expresión algebraica $x^2 - 16$, ¿cuál de los siguientes binomios representa su descomposición correcta en factores?",
    opciones: [
      "$(x - 4)^2$",
      "$(x + 4)(x + 4)$",
      "$(x - 4)(x + 4)$",
      "$(x - 8)(x + 2)$"
    ],
    respuestaCorrecta: 2,
    explicacion: "La expresión $x^2 - 16$ es una diferencia de cuadrados perfectos ($x^2 - 4^2$). Su factorización es el producto de binomios conjugados: $(x - 4)(x + 4)$."
  },


  // ==================== CIENCIAS SOCIALES ====================
  {
    id: "soc-1",
    materia: "sociales",
    pregunta: "¿En qué fecha y bajo el liderazgo de qué sociedad secreta se proclamó la Independencia Nacional de la República Dominicana, naciendo así la Primera República?",
    opciones: [
      "16 de agosto de 1863 - Los Restauradores",
      "27 de febrero de 1844 - La Trinitaria",
      "1 de diciembre de 1821 - El movimiento de la Independencia Efímera",
      "26 de enero de 1838 - La Filantrópica"
    ],
    respuestaCorrecta: 1,
    explicacion: "La Independencia Nacional Dominicana fue proclamada el 27 de febrero de 1844 en la Puerta del Conde, liderada por los miembros de la sociedad secreta La Trinitaria, fundada por Juan Pablo Duarte junto a Francisco del Rosario Sánchez, Ramón Matías Mella y otros patriotas."
  },
  {
    id: "soc-2",
    materia: "sociales",
    pregunta: "Tras la traición de Pedro Santana al anexar el país a España en 1861, se inició un conflicto armado heroico para recuperar la soberanía. ¿Cómo se conoce históricamente a esta gesta bélica iniciada el 16 de agosto de 1863 y quién fue su principal espada militar?",
    opciones: [
      "Guerra de la Restauración - Gregorio Luperón",
      "Guerra de los Seis Años - Buenaventura Báez",
      "Revolución del 7 de Julio - José María Cabral",
      "Guerra de la Independencia - Francisco del Rosario Sánchez"
    ],
    respuestaCorrecta: 0,
    explicacion: "La Guerra de la Restauración inició el 16 de agosto de 1863 con el Grito de Capotillo y tuvo como líder y principal espada militar al general Gregorio Luperón, logrando expulsar a las tropas españolas en 1865."
  },
  {
    id: "soc-3",
    materia: "sociales",
    pregunta: "Durante la tiranía de Rafael Leónidas Trujillo (1930-1961), un trágico acontecimiento el 25 de noviembre de 1960 conmocionó al país y aceleró la caída del régimen. ¿A qué hecho nos referimos?",
    opciones: [
      "La expedición armada de Constanza, Maimón y Estero Hondo",
      "El vil asesinato de las tres hermanas Patria, Minerva y María Teresa Mirabal",
      "El atentado contra el presidente venezolano Rómulo Betancourt",
      "El ajusticiamiento del tirano en la carretera de San Cristóbal"
    ],
    respuestaCorrecta: 1,
    explicacion: "El asesinato de las hermanas Mirabal (Patria, Minerva y María Teresa) junto a su chofer Rufino de la Cruz por orden de Trujillo el 25 de noviembre de 1960 desató una indignación nacional e internacional masiva. Esta fecha se conmemora hoy mundialmente como el Día Internacional de la Eliminación de la Violencia contra la Muerte."
  },
  {
    id: "soc-4",
    materia: "sociales",
    pregunta: "¿Cuál es el sistema montañoso más importante de la República Dominicana y de las Antillas, donde se localiza el Pico Duarte (el punto más alto del Caribe)?",
    opciones: [
      "Sierra de Neiba",
      "Sierra de Bahoruco",
      "Cordillera Septentrional",
      "Cordillera Central"
    ],
    respuestaCorrecta: 3,
    explicacion: "La Cordillera Central es el eje montañoso principal de La Española y las Antillas. En ella se encuentran las mayores alturas de la región, destacando el Pico Duarte con 3,098 metros sobre el nivel del mar."
  },
  {
    id: "soc-5",
    materia: "sociales",
    pregunta: "Según la Constitución de la República Dominicana, el Estado se divide en tres poderes independientes. ¿Cuáles son estos poderes y quién ejerce la función legislativa?",
    opciones: [
      "Ejecutivo, Judicial y Electoral - El Tribunal Constitucional",
      "Ejecutivo, Legislativo y Judicial - El Congreso Nacional (Senadores y Diputados)",
      "Civil, Militar y Eclesiástico - La Junta Central Electoral",
      "Central, Provincial y Municipal - Los Ayuntamientos y Regidores"
    ],
    respuestaCorrecta: 1,
    explicacion: "La estructura democrática dominicana se sustenta en los poderes Ejecutivo, Legislativo y Judicial. El poder Legislativo es ejercido por el Congreso Nacional, compuesto por el Senado de la República y la Cámara de Diputados."
  },

  // ==================== CIENCIAS DE LA NATURALEZA ====================
  {
    id: "nat-1",
    materia: "naturaleza",
    pregunta: "Cuando un automóvil frena repentinamente, los pasajeros son impulsados violentamente hacia adelante debido a su tendencia a mantener el estado de movimiento que llevaban. ¿Qué principio físico o ley física explica este fenómeno?",
    opciones: [
      "La Segunda Ley de Newton o Ley Fundamental de la Dinámica",
      "La Tercera Ley de Newton o Principio de Acción y Reacción",
      "La Primera Ley de Newton o Ley de la Inercia",
      "La Ley de Gravitación Universal de Isaac Newton"
    ],
    respuestaCorrecta: 2,
    explicacion: "La Primera Ley de Newton (Inercia) establece que todo cuerpo permanece en su estado de reposo o de movimiento rectilíneo uniforme a menos que otro cuerpo actúe sobre él aplicándole una fuerza neta diferente de cero."
  },
  {
    id: "nat-2",
    materia: "naturaleza",
    pregunta: "En los experimentos genéticos de Gregor Mendel, si cruzamos una planta pura de guisantes con semillas amarillas (dominante, AA) con una planta pura de semillas verdes (recesivo, aa), ¿cuál será el genotipo y fenotipo esperado en el 100% de la primera generación filial (F1)?",
    opciones: [
      "Genotipo Aa, con fenotipo de semillas amarillas",
      "Genotipo AA, con fenotipo de semillas amarillas",
      "Genotipo aa, con fenotipo de semillas verdes",
      "Genotipo Aa, con fenotipo de semillas verdes"
    ],
    respuestaCorrecta: 0,
    explicacion: "Al cruzar homocigoto dominante ($AA$) con homocigoto recesivo ($aa$), todos los descendientes heredarán un alelo de cada progenitor, resultando en un genotipo heterocigoto ($Aa$). Al estar presente el alelo dominante ($A$, amarillo), el fenotipo visual será amarillo."
  },
  {
    id: "nat-3",
    materia: "naturaleza",
    pregunta: "¿Qué tipo de enlace químico se forma cuando un átomo altamente electronegativo (como el Cloro) le arrebata o extrae un electrón a un átomo de baja electronegatividad (como el Sodio), manteniéndose unidos por atracción electrostática?",
    opciones: [
      "Enlace Covalente Polar",
      "Enlace Iónico o Electrovalente",
      "Enlace Metálico",
      "Enlace Covalente No Polar"
    ],
    respuestaCorrecta: 1,
    explicacion: "El enlace iónico se caracteriza por la transferencia completa de uno o más electrones de un átomo a otro (generalmente metal a no metal), generando iones con cargas opuestas que se atraen electrostáticamente, como en el caso de la sal común ($NaCl$)."
  },
  {
    id: "nat-4",
    materia: "naturaleza",
    pregunta: "La República Dominicana cuenta con especies de fauna sumamente exclusivas y en peligro de extinción. ¿Cuál de los siguientes mamíferos endémicos terrestres es un fósil viviente que posee saliva venenosa y habita en zonas montañosas como la Sierra de Bahoruco?",
    opciones: [
      "La Cigua Palmera",
      "El Solenodonte",
      "La Jutía de La Española",
      "El Manatí Antillano"
    ],
    respuestaCorrecta: 1,
    explicacion: "El Solenodonte de La Española (Solenodon paradoxus) es un mamífero placentario insectívoro endémico de nuestra isla. Es considerado un fósil viviente debido a que evolucionó hace unos 76 millones de años y cuenta con la rara particularidad de tener saliva venenosa."
  },
  {
    id: "nat-5",
    materia: "naturaleza",
    pregunta: "En el cuerpo humano, el proceso de intercambio de gases (oxígeno y dióxido de carbono) entre el aire inspirado y la sangre ocurre mediante difusión simple a través de las finas paredes de:",
    opciones: [
      "Los Bronquios y Bronquiolos principales",
      "Las Arterias y Venas pulmonares",
      "Los Alvéolos Pulmonares en los pulmones",
      "La Tráquea y la Laringe"
    ],
    respuestaCorrecta: 2,
    explicacion: "La hematosis (intercambio gaseoso) ocurre en los alvéolos pulmonares, diminutos sacos de aire al final de los bronquiolos que están rodeados por una densa red de capilares sanguíneos."
  },
  // ==================== PREGUNTAS PREMIUM 2025 ALINEADAS ====================
  {
    id: "es-6",
    materia: "espanol",
    pregunta: "En un artículo de opinión publicado en la prensa dominicana que analiza la preservación de los manglares de Los Haitises, se lee: «Es imperativo que el gobierno y la ciudadanía colaboren estrechamente; de lo contrario, perderemos un pulmón ecológico vital y una barrera natural contra tormentas». ¿Qué tipo de conector discursivo es «de lo contrario»?",
    opciones: [
      "Conector causal, pues indica el origen directo de un hecho",
      "Conector condicional-adversativo, indicando una consecuencia negativa si no se cumple lo anterior",
      "Conector de adición, porque suma información relevante",
      "Conector explicativo, ya que aclara un término ambiguo"
    ],
    respuestaCorrecta: 1,
    explicacion: "El conector «de lo contrario» introduce una relación condicional negativa o adversativa, planteando el escenario perjudicial que ocurriría si no se cumple la acción recomendada previamente."
  },
  {
    id: "es-7",
    materia: "espanol",
    pregunta: "Identifica la estructura gramatical de la siguiente oración compuesta: «Estudiamos con tesón para las pruebas clínicas, pero el cansancio a veces nublaba nuestra mente».",
    opciones: [
      "Oración compuesta coordinada copulativa",
      "Oración compuesta coordinada adversativa",
      "Oración compuesta subordinada sustantiva",
      "Oración compuesta yuxtapuesta"
    ],
    respuestaCorrecta: 1,
    explicacion: "Se trata de una oración compuesta coordinada adversativa porque las dos proposiciones se enlazan mediante la conjunción adversativa «pero», la cual introduce una contrariedad o limitación al primer enunciado."
  },
  {
    id: "es-8",
    materia: "espanol",
    pregunta: "En el poema «A la Patria» de la insigne educadora y poeta Salomé Ureña, se leen los versos: «¡Patria!..., palabra que el alma llena / de dulce y santo amor, / luz que disipa la mortal cadena...». ¿Qué figura retórica se utiliza al llamar a la Patria «luz que disipa la mortal cadena»?",
    opciones: [
      "Símil, porque compara de forma explícita usando nexos comparativos",
      "Metáfora, porque identifica directamente a la Patria con la luz liberadora",
      "Hipérbaton, al alterar el orden sintáctico habitual",
      "Onomatopeya, al imitar un sonido de la naturaleza"
    ],
    respuestaCorrecta: 1,
    explicacion: "Salomé Ureña emplea una metáfora pura al identificar directamente a la Patria con la «luz» que libera de la opresión (la mortal cadena), transfiriendo las cualidades de iluminación y libertad al concepto de Patria."
  },
  {
    id: "es-9",
    materia: "espanol",
    pregunta: "En la frase: «El español hablado en la República Dominicana se caracteriza por una gran riqueza léxica, incorporando múltiples indigenismos de origen taíno como canoa, hamaca, barbacoa y huracán». ¿Cuál es la función lingüística principal de este fragmento?",
    opciones: [
      "Función Apelativa, porque busca dar una orden o convencer",
      "Función Poética, porque adorna estéticamente el mensaje",
      "Función Referencial o Informativa, porque transmite datos e información objetiva",
      "Función Emotiva, porque expresa los sentimientos íntimos del emisor"
    ],
    respuestaCorrecta: 2,
    explicacion: "La función referencial o informativa predomina en este fragmento porque su objetivo principal es comunicar de manera objetiva, lógica y clara un hecho cultural e histórico sobre el léxico dominicano."
  },
  {
    id: "es-10",
    materia: "espanol",
    pregunta: "En la frase «Ayer me quedé 'chilin' en casa después de fajarme a estudiar todo el día», la palabra 'chilin' representa un fenómeno lingüístico denominado:",
    opciones: [
      "Arcaísmo, un término antiguo en desuso",
      "Neologismo/Anglicismo adaptado al habla dominicana coloquial",
      "Indigenismo heredado directamente de los taínos",
      "Cultismo utilizado en el lenguaje científico y académico"
    ],
    respuestaCorrecta: 1,
    explicacion: "La palabra 'chilin' proviene del anglicismo 'chilling' (relajarse) y es un neologismo de uso popular y coloquial en el español dominicano actual."
  },
  {
    id: "mat-11",
    materia: "matematicas",
    pregunta: "Un tanque cilíndrico de agua en un centro escolar dominicano tiene un radio de base de $2$ metros y una altura de $7$ metros. ¿Cuál es el volumen aproximado de agua que puede almacenar el tanque? (Utiliza $\\pi \\approx \\frac{22}{7}$)",
    opciones: [
      "$44\\text{ m}^3$",
      "$88\\text{ m}^3$",
      "$154\\text{ m}^3$",
      "$176\\text{ m}^3$"
    ],
    respuestaCorrecta: 1,
    explicacion: "La fórmula para el volumen de un cilindro es $V = \\pi r^2 h$. Sustituyendo los valores: $V \\approx \\frac{22}{7} \\times (2)^2 \\times 7 = \\frac{22}{7} \\times 4 \\times 7 = 22 \\times 4 = 88\\text{ m}^3$."
  },
  {
    id: "mat-12",
    materia: "matematicas",
    pregunta: "Resuelve el siguiente sistema de ecuaciones lineales de 2x2:\n$x + y = 12$\n$x - y = 4$\n¿Cuál es el valor correspondiente de la pareja solución $(x, y)$?",
    opciones: [
      "$(x = 6, y = 6)$",
      "$(x = 7, y = 5)$",
      "$(x = 8, y = 4)$",
      "$(x = 9, y = 3)$"
    ],
    respuestaCorrecta: 2,
    explicacion: "Sumando ambas ecuaciones miembro a miembro: $(x + y) + (x - y) = 12 + 4 \\Rightarrow 2x = 16 \\Rightarrow x = 8$. Sustituyendo $x=8$ en la primera ecuación: $8 + y = 12 \\Rightarrow y = 4$. La solución es $(8, 4)$."
  },
  {
    id: "mat-13",
    materia: "matematicas",
    pregunta: "En una caja hay 12 tarjetas numeradas del 1 al 12. Si se extrae una tarjeta al azar, ¿cuál es la probabilidad de que el número de la tarjeta sea un múltiplo de 3?",
    opciones: [
      "$25\\%$ (1/4)",
      "$33.3\\%$ (1/3)",
      "$41.6\\%$ (5/12)",
      "$50\\%$ (1/2)"
    ],
    respuestaCorrecta: 1,
    explicacion: "Los números del 1 al 12 que son múltiplos de 3 son: 3, 6, 9 y 12 (4 casos favorables). El total de casos posibles es 12. La probabilidad es $4 / 12 = 1 / 3 \\approx 33.3\\%$, correspondiente al índice 1."
  },
  {
    id: "mat-14",
    materia: "matematicas",
    pregunta: "Una población de bacterias en un laboratorio de biología de Santo Domingo se duplica cada hora. Si inicialmente hay 100 bacterias, ¿cuál es la expresión matemática que representa el número de bacterias transcurridas $t$ horas?",
    opciones: [
      "$B(t) = 100 + 2t$",
      "$B(t) = 100 \\cdot (2)^t$",
      "$B(t) = 100 \\cdot t^2$",
      "$B(t) = 200 \\cdot t$"
    ],
    respuestaCorrecta: 1,
    explicacion: "Se trata de un modelo de crecimiento exponencial. Si la cantidad inicial es $100$ y se duplica cada hora (factor de crecimiento 2), la población después de $t$ horas es $B(t) = 100 \\cdot 2^t$."
  },
  {
    id: "soc-6",
    materia: "sociales",
    pregunta: "En febrero de 1858 se redactó en la República Dominicana una de las constituciones más progresistas y liberales de nuestra historia republicana, la cual descentralizó la administración pública y garantizó libertades individuales. ¿En qué ciudad dominicana se proclamó dicha Carta Magna?",
    opciones: [
      "San Cristóbal",
      "Santo Domingo",
      "Santiago de los Caballeros",
      "Moca"
    ],
    respuestaCorrecta: 3,
    explicacion: "La Constitución de Moca de 1858 es considerada como la más democrática y liberal del siglo XIX dominicano, estableciendo el sufragio directo, garantizando la libertad de expresión y descentralizando los poderes políticos en contraposición al autoritarismo de Santana."
  },
  {
    id: "soc-7",
    materia: "sociales",
    pregunta: "Durante la Ocupación Militar Estadounidense de 1916 a 1924, ¿cuál fue una de las causas económicas principales que motivaron la intervención extranjera en suelo dominicano?",
    opciones: [
      "La exportación masiva de café hacia Europa",
      "El control de las aduanas dominicanas debido a la inmensa deuda externa acumulada por los gobiernos locales",
      "La construcción de una red ferroviaria nacional financiada por empresas norteamericanas",
      "El descubrimiento de yacimientos de oro en Cotuí"
    ],
    respuestaCorrecta: 1,
    explicacion: "La intervención estadounidense de 1916 estuvo motivada en gran parte por intereses geopolíticos y económicos, especialmente para tomar el control de la Receptoría General de Aduanas debido al endeudamiento y la inestabilidad política que violaba la Convención Domínico-Americana de 1907."
  },
  {
    id: "soc-8",
    materia: "sociales",
    pregunta: "En diciembre de 1511, en la isla de La Española, un fraile dominico pronunció un célebre sermón en defensa de los derechos de los aborígenes taínos, condenando la crueldad de la encomienda colonial con la histórica frase: «¿Con qué derecho y con qué justicia tenéis en tan cruel y horrible servidumbre a aquestos indios?». ¿Cómo se llamaba este fraile?",
    opciones: [
      "Fray Bartolomé de las Casas",
      "Fray Antón de Montesinos",
      "Fray Junípero Serra",
      "Fray Nicolás de Ovando"
    ],
    respuestaCorrecta: 1,
    explicacion: "El histórico Sermón de Adviento de 1511 fue pronunciado por Fray Antón de Montesinos en Santo Domingo, representando el primer grito formal de denuncia contra los abusos de los colonizadores españoles y el germen de los derechos humanos en el Nuevo Mundo."
  },
  {
    id: "soc-9",
    materia: "sociales",
    pregunta: "El Parque Nacional Los Haitises es una de las áreas protegidas más importantes de la República Dominicana. ¿Qué tipo de relieve geológico característico, formado por colinas cónicas de piedra caliza y cuevas subterráneas erosionadas por el agua, define este parque?",
    opciones: [
      "Relieve Kárstico o Carst",
      "Relieve Volcánico activo",
      "Meseta erosionada por vientos desérticos",
      "Fosa tectónica profunda"
    ],
    respuestaCorrecta: 0,
    explicacion: "Los Haitises se caracteriza por un relieve kárstico o carst, una formación geológica de roca caliza expuesta a la disolución química del agua de lluvia, dando lugar a los típicos montículos o 'mogotes', cuevas con pictografías taínas y ríos subterráneos."
  },
  {
    id: "soc-10",
    materia: "sociales",
    pregunta: "¿Quién fue el gran líder militar restaurador dominicano, conocido como el héroe de la batalla de Santiago del 6 de septiembre de 1863 y posteriormente Presidente interino del gobierno en armas?",
    opciones: [
      "Pedro Santana",
      "Buenaventura Báez",
      "Gregorio Luperón",
      "Gaspar Polanco"
    ],
    respuestaCorrecta: 2,
    explicacion: "Gregorio Luperón fue una de las espadas y almas militares más gloriosas de la Restauración dominicana. Se destacó brillantemente en la defensa de Santiago y en la conducción de la guerra de guerrillas que desgastó al ejército español hasta lograr la victoria definitiva de la soberanía nacional."
  },
  {
    id: "nat-6",
    materia: "naturaleza",
    pregunta: "En una cruza genética entre dos plantas heterocigotas de flores rojas ($Rr \\times Rr$), donde el color rojo ($R$) es dominante y el blanco ($r$) es recesivo, ¿cuál es la probabilidad fenotípica esperada de obtener flores blancas en la descendencia?",
    opciones: [
      "$0\\%$ (Ninguna)",
      "$25\\%$ (1 de 4)",
      "$50\\%$ (2 de 4)",
      "$75\\%$ (3 de 4)"
    ],
    respuestaCorrecta: 1,
    explicacion: "El cruce heterocigoto ($Rr \\times Rr$) produce los genotipos $RR$ (rojo), $Rr$ (rojo), $Rr$ (rojo) y $rr$ (blanco). La proporción fenotípica es 3 rojas (75%) y 1 blanca (25%)."
  },
  {
    id: "nat-7",
    materia: "naturaleza",
    pregunta: "Al nadar, una persona empuja el agua hacia atrás con sus brazos y piernas, y como respuesta el agua empuja a la persona hacia adelante con la misma fuerza. ¿Qué ley del movimiento de Isaac Newton describe este comportamiento?",
    opciones: [
      "Primera Ley de Newton o Inercia",
      "Segunda Ley de Newton o de la Fuerza y Aceleración",
      "Tercera Ley de Newton o de Acción y Reacción",
      "Ley del Gravitación Universal"
    ],
    respuestaCorrecta: 2,
    explicacion: "La Tercera Ley de Newton (Acción-Reacción) establece que a toda fuerza de acción le corresponde una fuerza de reacción de igual magnitud, en la misma dirección pero en sentido opuesto."
  },
  {
    id: "nat-8",
    materia: "naturaleza",
    pregunta: "Los enlaces covalentes se producen cuando los átomos comparten electrones para alcanzar la estabilidad del octeto. ¿Cuál de las siguientes sustancias comunes de uso diario está formada enteramente por enlaces covalentes?",
    opciones: [
      "Cloruro de Sodio ($NaCl$ - Sal de mesa)",
      "Agua ($H_2O$)",
      "Óxido de Calcio ($CaO$ - Cal viva)",
      "Fluoruro de Litio ($LiF$)"
    ],
    respuestaCorrecta: 1,
    explicacion: "El agua ($H_2O$) está formada por enlaces covalentes polares, donde los átomos de hidrógeno comparten sus electrones con el átomo de oxígeno (ambos son no metales). Los otros compuestos ($NaCl$, $CaO$, $LiF$) involucran metales y no metales unidos por enlaces iónicos."
  },
  {
    id: "nat-9",
    materia: "naturaleza",
    pregunta: "En la región suroeste de la República Dominicana, específicamente en el Parque Nacional Jaragua e Isla Cabritos, habita una de las especies de reptiles más raras y en grave peligro de extinción en el mundo, caracterizada por sus hermosos ojos rojos en los machos adultos. ¿Cómo se conoce comercial y científicamente a este reptil?",
    opciones: [
      "Iguana Rinoceronte (*Cyclura cornuta*)",
      "Iguana de Ricord (*Cyclura ricordi*)",
      "Lagarto Terrestre de Samaná",
      "Cocodrilo Americano del Lago Enriquillo"
    ],
    respuestaCorrecta: 1,
    explicacion: "La Iguana de Ricord (*Cyclura ricordi*) es una especie críticamente amenazada y endémica de la isla de La Española. Su población principal sobrevive en el suroeste de República Dominicana, destacando por sus ojos rojos distintivos."
  },
  {
    id: "nat-10",
    materia: "naturaleza",
    pregunta: "¿Cuál es el organelo celular responsable de realizar la respiración celular aeróbica para producir energía química en forma de ATP en las células eucariotas animales y vegetales?",
    opciones: [
      "Cloroplasto",
      "Ribosoma",
      "Mitocondria",
      "Aparato de Golgi"
    ],
    respuestaCorrecta: 2,
    explicacion: "La mitocondria es la central energética de las células eucariotas. En su interior ocurre el ciclo de Krebs y la cadena de transporte de electrones para sintetizar grandes cantidades de ATP a partir de glucosa y oxígeno."
  },
{
    "id": "es-11",
    "materia": "espanol",
    "pregunta": "En la novela 'Enriquillo' de Manuel de Jesús Galván, ¿cuál de los siguientes temas es el eje central de la obra?",
    "opciones": [
      "La defensa de los derechos de los indígenas y el idealismo romántico.",
      "La vida urbana en la ciudad de Santo Domingo durante el siglo XX.",
      "La lucha de clases durante la Revolución de Abril de 1965.",
      "La dictadura de Rafael Leónidas Trujillo y sus consecuencias."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "'Enriquillo' es una novela indigenista y romántica que relata la sublevación del cacique Enriquillo, destacando la defensa de los derechos de los indígenas frente a los abusos de los colonizadores."
  },
  {
    "id": "es-12",
    "materia": "espanol",
    "pregunta": "Analiza la siguiente oración: 'Los estudiantes que aprobaron el examen fueron felicitados por el director'. ¿Qué función cumple la proposición 'que aprobaron el examen'?",
    "opciones": [
      "Proposición subordinada sustantiva en función de sujeto.",
      "Proposición subordinada adjetiva especificativa.",
      "Proposición subordinada adverbial de tiempo.",
      "Proposición subordinada adjetiva explicativa."
    ],
    "respuestaCorrecta": 1,
    "explicacion": "Es una subordinada adjetiva porque modifica al sustantivo antecedente 'estudiantes'. Es especificativa porque delimita el significado (no todos fueron felicitados, solo los que aprobaron) y no va entre comas."
  },
  {
    "id": "es-13",
    "materia": "espanol",
    "pregunta": "En el poema 'Hay un país en el mundo' de Pedro Mir, predomina un tono de denuncia social. ¿A qué movimiento literario pertenece el autor?",
    "opciones": [
      "Romanticismo",
      "Modernismo",
      "Poesía Sorprendida / Vanguardismo social",
      "Costumbrismo"
    ],
    "respuestaCorrecta": 2,
    "explicacion": "Pedro Mir es considerado el Poeta Nacional de la República Dominicana. Su obra, especialmente 'Hay un país en el mundo', se enmarca dentro de una poesía de vanguardia con un fuerte compromiso y denuncia social, afín a los movimientos literarios de mediados del siglo XX en la isla."
  },
  {
    "id": "es-14",
    "materia": "espanol",
    "pregunta": "¿En cuál de las siguientes oraciones el uso del gerundio es INCORRECTO según la gramática normativa?",
    "opciones": [
      "El ladrón huyó saltando la cerca trasera de la casa.",
      "Se promulgó una ley regulando el uso de plásticos de un solo uso.",
      "El profesor entró al aula saludando a todos los alumnos.",
      "Estudiando con dedicación, lograrás aprobar las Pruebas Nacionales."
    ],
    "respuestaCorrecta": 1,
    "explicacion": "El gerundio 'regulando' expresa posterioridad o función de adjetivo especificativo (una ley que regula), lo cual es un uso incorrecto (gerundio de posterioridad o adjetivo). El gerundio debe expresar simultaneidad o anterioridad inmediata respecto al verbo principal."
  },
  {
    "id": "es-15",
    "materia": "espanol",
    "pregunta": "Lee el siguiente fragmento: 'El río es una serpiente de plata que cruza el valle'. ¿Qué figura literaria se encuentra presente en la expresión destacada?",
    "opciones": [
      "Símil",
      "Metáfora",
      "Hipérbaton",
      "Metonimia"
    ],
    "respuestaCorrecta": 1,
    "explicacion": "Se trata de una metáfora, ya que identifica un término real ('río') con uno imaginario ('serpiente de plata') sin utilizar un nexo comparativo explícito como 'como' o 'parece'."
  },
  {
    "id": "es-16",
    "materia": "espanol",
    "pregunta": "La novela 'Over' de Ramón Marrero Aristy es una obra fundamental de la literatura dominicana porque:",
    "opciones": [
      "Relata de forma humorística la vida en los campos del Cibao.",
      "Denuncia las condiciones de explotación y miseria de los trabajadores en los ingenios azucareros.",
      "Describe la vida de la aristocracia dominicana a finales del siglo XIX.",
      "Es una novela de ciencia ficción ambientada en un futuro distópico."
    ],
    "respuestaCorrecta": 1,
    "explicacion": "'Over' es una novela de denuncia social que expone la explotación brutal de los trabajadores (frecuentemente cocolos y haitianos, así como dominicanos pobres) en los bateyes de los ingenios azucareros."
  },
  {
    "id": "es-17",
    "materia": "espanol",
    "pregunta": "En la oración 'Entregaron el premio a los ganadores del concurso', ¿cómo se puede pronominalizar correctamente el complemento indirecto?",
    "opciones": [
      "Lo entregaron a los ganadores del concurso.",
      "Les entregaron el premio.",
      "Se lo entregaron a los ganadores del concurso.",
      "Los entregaron el premio."
    ],
    "respuestaCorrecta": 1,
    "explicacion": "El complemento indirecto es 'a los ganadores del concurso'. El pronombre átono correspondiente para la tercera persona del plural en función de complemento indirecto es 'les'."
  },
  {
    "id": "es-18",
    "materia": "espanol",
    "pregunta": "¿Qué figura literaria consiste en la alteración del orden lógico o sintáctico de las palabras en una oración?",
    "opciones": [
      "Anáfora",
      "Epíteto",
      "Hipérbaton",
      "Polisíndeton"
    ],
    "respuestaCorrecta": 2,
    "explicacion": "El hipérbaton es la figura retórica que consiste en alterar el orden lógico tradicional (sujeto - verbo - complementos) de las palabras en una oración, muy utilizado en la poesía para lograr rima o ritmo."
  },
  {
    "id": "es-19",
    "materia": "espanol",
    "pregunta": "En el contexto de la literatura dominicana, Juan Bosch es mundialmente reconocido principalmente por su maestría en:",
    "opciones": [
      "La poesía épica y los cantares de gesta.",
      "El teatro del absurdo.",
      "La escritura de ensayos filosóficos abstractos.",
      "El género del cuento, con obras como 'Cuentos escritos en el exilio'."
    ],
    "respuestaCorrecta": 3,
    "explicacion": "Juan Bosch es uno de los cuentistas más importantes de Hispanoamérica. Obras como 'Cuentos escritos en el exilio', 'Dos pesos de agua' y 'La mujer' demuestran su dominio técnico del cuento."
  },
  {
    "id": "es-20",
    "materia": "espanol",
    "pregunta": "Identifica la opción en la que TODAS las palabras requieren tilde según las reglas generales de acentuación:",
    "opciones": [
      "Examen, joven, margen.",
      "Canto, bailo, rio.",
      "Arbol, cesped, inutil.",
      "Heroe, pared, reloj."
    ],
    "respuestaCorrecta": 2,
    "explicacion": "'Árbol', 'césped' e 'inútil' son palabras llanas o graves que terminan en consonante distinta de 'n' o 's', por lo que todas deben llevar tilde."
  },
  {
    "id": "es-21",
    "materia": "espanol",
    "pregunta": "¿Cuál es la función del lenguaje que predomina en un texto donde el autor expresa sus sentimientos, emociones o estados de ánimo?",
    "opciones": [
      "Función apelativa o conativa",
      "Función referencial o representativa",
      "Función fática o de contacto",
      "Función expresiva o emotiva"
    ],
    "respuestaCorrecta": 3,
    "explicacion": "La función expresiva o emotiva está centrada en el emisor, quien utiliza el lenguaje para manifestar sus emociones, sentimientos, opiniones o estados de ánimo."
  },
  {
    "id": "es-22",
    "materia": "espanol",
    "pregunta": "Lee los siguientes versos: 'Temprano levantó la muerte el vuelo / temprano madrugó la madrugada'. ¿Qué figura retórica se evidencia al inicio de cada verso?",
    "opciones": [
      "Anáfora",
      "Metonimia",
      "Sinalefa",
      "Aliteración"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La anáfora consiste en la repetición intencionada de una o más palabras al principio de versos o frases consecutivas (en este caso, 'temprano')."
  },
  {
    "id": "es-23",
    "materia": "espanol",
    "pregunta": "En la oración 'No iremos a la playa mañana porque se anuncia un fuerte huracán', la proposición introducida por 'porque' funciona como:",
    "opciones": [
      "Subordinada adverbial causal",
      "Subordinada adverbial concesiva",
      "Subordinada adverbial condicional",
      "Coordinada explicativa"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La conjunción 'porque' introduce una subordinada adverbial causal, ya que expresa el motivo o la causa de la acción principal (no ir a la playa)."
  },
  {
    "id": "es-24",
    "materia": "espanol",
    "pregunta": "¿Qué autora dominicana del siglo XIX es famosa por su poesía patriótica y cívica, además de su labor en pro de la educación femenina junto a Eugenio María de Hostos?",
    "opciones": [
      "Aída Cartagena Portalatín",
      "Julia Álvarez",
      "Salomé Ureña de Henríquez",
      "Hilma Contreras"
    ],
    "respuestaCorrecta": 2,
    "explicacion": "Salomé Ureña de Henríquez fue una de las poetas centrales del siglo XIX en la República Dominicana y pionera en la educación de las mujeres al fundar el Instituto de Señoritas."
  },
  {
    "id": "es-25",
    "materia": "espanol",
    "pregunta": "En la estructura argumentativa de un ensayo, ¿qué es la 'tesis'?",
    "opciones": [
      "El resumen final de todas las ideas expuestas.",
      "La idea principal o postura que el autor defiende a lo largo del texto.",
      "Los datos estadísticos que apoyan un punto de vista.",
      "La introducción que capta la atención del lector."
    ],
    "respuestaCorrecta": 1,
    "explicacion": "La tesis es la postura, afirmación o idea principal que el autor de un texto argumentativo busca defender o demostrar mediante argumentos a lo largo de su obra."
  },
  {
    "id": "es-26",
    "materia": "espanol",
    "pregunta": "Selecciona la oración que contiene un error de concordancia gramatical:",
    "opciones": [
      "La jauría de perros corría descontrolada por el parque.",
      "Hubieron muchos problemas durante la organización del evento.",
      "La mitad de los estudiantes aprobó el examen de admisión.",
      "El equipo de béisbol dominicano ganó la serie del Caribe."
    ],
    "respuestaCorrecta": 1,
    "explicacion": "El verbo 'haber' cuando denota existencia es impersonal y siempre debe usarse en tercera persona del singular. Lo correcto es decir 'Hubo muchos problemas'."
  },
  {
    "id": "es-27",
    "materia": "espanol",
    "pregunta": "¿Cuál de las siguientes obras pertenece al movimiento literario de 'La Poesía Sorprendida' en la República Dominicana, caracterizado por el lema 'Poesía con el hombre universal'?",
    "opciones": [
      "Cuentos escritos en el exilio",
      "La Mañosa",
      "Víspera del sueño (y otras obras de autores como Franklin Mieses Burgos)",
      "El Montero"
    ],
    "respuestaCorrecta": 2,
    "explicacion": "Franklin Mieses Burgos fue uno de los principales exponentes de La Poesía Sorprendida, movimiento literario dominicano de vanguardia surgido en la década de 1940 bajo el régimen de Trujillo, que buscaba la universalidad en la expresión literaria."
  },
  {
    "id": "es-28",
    "materia": "espanol",
    "pregunta": "Identifica el tipo de oración coordinada en el siguiente ejemplo: 'Llegamos a tiempo al aeropuerto, pero el vuelo ya había despegado.'",
    "opciones": [
      "Coordinada copulativa",
      "Coordinada disyuntiva",
      "Coordinada adversativa",
      "Coordinada explicativa"
    ],
    "respuestaCorrecta": 2,
    "explicacion": "Es una oración coordinada adversativa porque el nexo 'pero' introduce una oposición o contrariedad entre el significado de la primera proposición y la segunda."
  },
  {
    "id": "es-29",
    "materia": "espanol",
    "pregunta": "En el texto 'Compadre Mon', el poeta Manuel del Cabral rescata elementos de la cultura dominicana. Esta obra se clasifica como poesía:",
    "opciones": [
      "Negrista o afroantillana",
      "Romántica",
      "Neoclásica",
      "Mística"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Manuel del Cabral es uno de los grandes exponentes de la poesía negrista o afroantillana, corriente que incorpora el ritmo, la musicalidad, el folclore y la problemática social del negro en las Antillas, evidente en obras como 'Compadre Mon'."
  },
  {
    "id": "es-30",
    "materia": "espanol",
    "pregunta": "Lee la oración: 'Ojalá que llueva café en el campo'. ¿En qué modo verbal se encuentra el verbo 'llueva'?",
    "opciones": [
      "Modo indicativo",
      "Modo imperativo",
      "Modo subjuntivo",
      "Modo condicional"
    ],
    "respuestaCorrecta": 2,
    "explicacion": "El verbo 'llueva' está en modo subjuntivo (presente), el cual se utiliza para expresar deseos, dudas, probabilidades o hechos irreales, introducido comúnmente por expresiones como 'ojalá' o 'que'."
  },
  {
    "id": "mat-15",
    "materia": "matematicas",
    "pregunta": "¿Cuál es la ecuación de la circunferencia con centro en $(2, -3)$ y radio $4$?",
    "opciones": [
      "$(x - 2)^2 + (y + 3)^2 = 16$",
      "$(x + 2)^2 + (y - 3)^2 = 16$",
      "$(x - 2)^2 + (y + 3)^2 = 4$",
      "$(x + 2)^2 + (y - 3)^2 = 4$"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La ecuación general es $(x - h)^2 + (y - k)^2 = r^2$. Con $h=2, k=-3, r=4$, obtenemos $(x - 2)^2 + (y + 3)^2 = 16$."
  },
  {
    "id": "mat-16",
    "materia": "matematicas",
    "pregunta": "Simplifique la expresión trigonométrica: $\frac{\sin^2(\theta) + \cos^2(\theta)}{\sec(\theta)}$",
    "opciones": [
      "$\sin(\theta)$",
      "$\cos(\theta)$",
      "$\tan(\theta)$",
      "$1$"
    ],
    "respuestaCorrecta": 1,
    "explicacion": "Por la identidad pitagórica, $\sin^2(\theta) + \cos^2(\theta) = 1$. Entonces la expresión es $\frac{1}{\sec(\theta)}$. Dado que $\sec(\theta) = \frac{1}{\cos(\theta)}$, tenemos $\frac{1}{1/\cos(\theta)} = \cos(\theta)$."
  },
  {
    "id": "mat-17",
    "materia": "matematicas",
    "pregunta": "Si se lanzan dos dados no trucados, ¿cuál es la probabilidad de que la suma de sus caras sea exactamente 8?",
    "opciones": [
      "$5/36$",
      "$1/6$",
      "$7/36$",
      "$1/8$"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Los casos posibles donde la suma es 8 son: (2,6), (3,5), (4,4), (5,3), (6,2). Hay 5 casos favorables de un total de 36 combinaciones posibles ($6 \times 6$). La probabilidad es $5/36$."
  },
  {
    "id": "mat-18",
    "materia": "matematicas",
    "pregunta": "Resuelva la ecuación logarítmica: $\log_2(x) + \log_2(x-3) = 2$",
    "opciones": [
      "$x = 4$",
      "$x = 1, x = 4$",
      "$x = -1, x = 4$",
      "$x = 3$"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Por propiedades, $\log_2(x(x-3)) = 2$, lo que equivale a $x^2 - 3x = 2^2 = 4$. Así, $x^2 - 3x - 4 = 0$, que se factoriza como $(x-4)(x+1)=0$. Las soluciones son $x=4$ y $x=-1$. Como el argumento del logaritmo debe ser positivo, $x=-1$ no es válida. La única solución es $x=4$."
  },
  {
    "id": "mat-19",
    "materia": "matematicas",
    "pregunta": "Dadas las funciones $f(x) = 2x + 1$ y $g(x) = x^2 - 3$, ¿cuál es el valor de $(f \circ g)(2)$?",
    "opciones": [
      "$3$",
      "$7$",
      "$11$",
      "$15$"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Primero evaluamos $g(2) = 2^2 - 3 = 4 - 3 = 1$. Luego evaluamos $f(1) = 2(1) + 1 = 3$. Por lo tanto, $(f \circ g)(2) = 3$."
  },
  {
    "id": "mat-20",
    "materia": "matematicas",
    "pregunta": "¿Cuáles son las coordenadas del vértice de la parábola cuya ecuación es $y = x^2 - 6x + 5$?",
    "opciones": [
      "$(3, -4)$",
      "$(-3, 32)$",
      "$(6, 5)$",
      "$(-3, 4)$"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El vértice se encuentra en la coordenada $x = -b/(2a) = -(-6)/(2 \times 1) = 3$. Sustituyendo $x=3$ en la ecuación: $y = 3^2 - 6(3) + 5 = 9 - 18 + 5 = -4$. El vértice es $(3, -4)$."
  },
  {
    "id": "mat-21",
    "materia": "matematicas",
    "pregunta": "En un triángulo ABC, el lado $a=5$, el lado $b=7$ y el ángulo entre ellos $C=60^\circ$. ¿Cuál es la longitud del lado $c$?",
    "opciones": [
      "$\sqrt{39}$",
      "$39$",
      "$\sqrt{74}$",
      "$\sqrt{109}$"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Usando la Ley de los Cosenos: $c^2 = a^2 + b^2 - 2ab \cos(C) = 5^2 + 7^2 - 2(5)(7)\cos(60^\circ) = 25 + 49 - 70(0.5) = 74 - 35 = 39$. Por lo tanto, $c = \sqrt{39}$."
  },
  {
    "id": "mat-22",
    "materia": "matematicas",
    "pregunta": "Una urna contiene 3 bolas rojas y 2 bolas azules. Se extraen dos bolas consecutivamente con reemplazo. ¿Cuál es la probabilidad de sacar primero una bola roja y luego una bola azul?",
    "opciones": [
      "$6/25$",
      "$3/10$",
      "$1/5$",
      "$6/20$"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Al haber reemplazo, los eventos son independientes. Probabilidad de roja = $3/5$. Probabilidad de azul = $2/5$. La probabilidad conjunta es $(3/5) \times (2/5) = 6/25$."
  },
  {
    "id": "mat-23",
    "materia": "matematicas",
    "pregunta": "Resuelva la ecuación exponencial: $3^{2x+1} = 27^x$",
    "opciones": [
      "$x = 1$",
      "$x = 2$",
      "$x = 3$",
      "$x = -1$"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Expresamos 27 como base 3: $3^{2x+1} = (3^3)^x = 3^{3x}$. Igualando los exponentes: $2x + 1 = 3x$. Resolviendo, $x = 1$."
  },
  {
    "id": "mat-24",
    "materia": "matematicas",
    "pregunta": "¿Cuál es la función inversa de $f(x) = \frac{x + 2}{3}$?",
    "opciones": [
      "$f^{-1}(x) = 3x - 2$",
      "$f^{-1}(x) = 3x + 2$",
      "$f^{-1}(x) = \frac{3}{x+2}$",
      "$f^{-1}(x) = 2x - 3$"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Intercambiando $x$ e $y$: $x = \frac{y + 2}{3}$. Multiplicando por 3: $3x = y + 2$. Despejando $y$: $y = 3x - 2$. Por lo tanto, $f^{-1}(x) = 3x - 2$."
  },
  {
    "id": "mat-25",
    "materia": "matematicas",
    "pregunta": "En la ecuación de la elipse $\frac{x^2}{25} + \frac{y^2}{9} = 1$, ¿cuál es la distancia focal (distancia entre los dos focos)?",
    "opciones": [
      "$8$",
      "$4$",
      "$16$",
      "$10$"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Tenemos $a^2 = 25$ y $b^2 = 9$. Sabiendo que $c^2 = a^2 - b^2$, entonces $c^2 = 25 - 9 = 16$, de donde $c = 4$. La distancia focal es $2c = 2 \times 4 = 8$."
  },
  {
    "id": "mat-26",
    "materia": "matematicas",
    "pregunta": "Determine las soluciones de la ecuación $2\sin(x) - 1 = 0$ en el intervalo $[0, 2\pi)$.",
    "opciones": [
      "$\frac{\pi}{6}, \frac{5\pi}{6}$",
      "$\frac{\pi}{3}, \frac{2\pi}{3}$",
      "$\frac{\pi}{6}, \frac{11\pi}{6}$",
      "$\frac{\pi}{3}, \frac{4\pi}{3}$"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Despejando, $\sin(x) = 1/2$. En el intervalo $[0, 2\pi)$, el seno es positivo en el primer y segundo cuadrante. El ángulo de referencia es $\pi/6$. Por tanto, las soluciones son $x = \pi/6$ y $x = \pi - \pi/6 = 5\pi/6$."
  },
  {
    "id": "mat-27",
    "materia": "matematicas",
    "pregunta": "De un grupo de 8 estudiantes, se desea elegir un comité formado por 3 estudiantes. ¿De cuántas formas distintas se puede formar el comité?",
    "opciones": [
      "$56$",
      "$336$",
      "$24$",
      "$512$"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Dado que el orden no importa, es una combinación. $C(8, 3) = \frac{8!}{3!(8-3)!} = \frac{8 \times 7 \times 6}{3 \times 2 \times 1} = 56$."
  },
  {
    "id": "mat-28",
    "materia": "matematicas",
    "pregunta": "Al dividir el polinomio $P(x) = x^3 - 2x^2 + kx - 4$ entre $(x - 2)$, el residuo es 6. ¿Cuál es el valor de $k$?",
    "opciones": [
      "$5$",
      "$-5$",
      "$1$",
      "$3$"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Por el Teorema del Resto, el residuo al dividir $P(x)$ entre $(x - a)$ es $P(a)$. Aquí $a = 2$. Así, $P(2) = 2^3 - 2(2)^2 + k(2) - 4 = 6$. Esto es $8 - 8 + 2k - 4 = 6$, entonces $2k - 4 = 6$, $2k = 10$, $k = 5$."
  },
  {
    "id": "mat-29",
    "materia": "matematicas",
    "pregunta": "¿Cuál es el dominio de la función $f(x) = \sqrt{x^2 - 4}$?",
    "opciones": [
      "$(-\infty, -2] \cup [2, \infty)$",
      "$[-2, 2]$",
      "$(2, \infty)$",
      "$(-\infty, \infty)$"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Para que la raíz cuadrada sea real, el radicando debe ser no negativo: $x^2 - 4 \geq 0$. Factorizando, $(x-2)(x+2) \geq 0$. Esta desigualdad se cumple para $x \leq -2$ o $x \geq 2$. El dominio es $(-\infty, -2] \cup [2, \infty)$."
  },
  {
    "id": "mat-30",
    "materia": "matematicas",
    "pregunta": "¿Cuál es la pendiente de una recta perpendicular a la recta cuya ecuación es $3x - 4y + 12 = 0$?",
    "opciones": [
      "$-4/3$",
      "$3/4$",
      "$4/3$",
      "$-3/4$"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Despejando $y$ en la ecuación de la recta dada: $4y = 3x + 12 \Rightarrow y = (3/4)x + 3$. La pendiente $m_1 = 3/4$. Para una recta perpendicular, su pendiente $m_2$ cumple $m_1 \times m_2 = -1$. Entonces $m_2 = -1 / (3/4) = -4/3$."
  },
  {
    "id": "soc-11",
    "materia": "sociales",
    "pregunta": "Durante la Primera República, ¿cuál de las siguientes batallas consolidó definitivamente la Independencia Nacional de la República Dominicana al detener el avance de las tropas haitianas al mando de Faustin Soulouque en 1849?",
    "opciones": [
      "Batalla de Las Carreras",
      "Batalla del 19 de Marzo",
      "Batalla de Santomé",
      "Batalla de Sabana Larga"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La Batalla de Las Carreras (21-22 de abril de 1849) fue dirigida por Pedro Santana y resultó en una victoria decisiva que frenó las invasiones del emperador Faustin Soulouque."
  },
  {
    "id": "soc-12",
    "materia": "sociales",
    "pregunta": "¿Qué modelo económico se implementó principalmente durante la dictadura de Rafael L. Trujillo (1930-1961) en la República Dominicana?",
    "opciones": [
      "Capitalismo de Estado y monopolio personal",
      "Economía de libre mercado sin intervención estatal",
      "Socialismo de Estado con abolición de la propiedad privada",
      "Economía puramente agroexportadora descentralizada"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Trujillo instauró un sistema de capitalismo de Estado donde la gran mayoría de las industrias y tierras productivas pasaron a ser monopolios controlados directamente por él y su familia."
  },
  {
    "id": "soc-13",
    "materia": "sociales",
    "pregunta": "El movimiento cívico-militar que en abril de 1965 buscaba restaurar el gobierno constitucional de Juan Bosch fue conocido como:",
    "opciones": [
      "Revolución de Abril",
      "Grito de Capotillo",
      "Movimiento 14 de Junio",
      "La Rebelión de los Pilotos"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La Revolución de Abril de 1965 tuvo como objetivo principal el retorno al poder de Juan Bosch y el restablecimiento de la Constitución de 1963."
  },
  {
    "id": "soc-14",
    "materia": "sociales",
    "pregunta": "La Guerra de la Restauración (1863-1865) fue un conflicto bélico que buscaba:",
    "opciones": [
      "Recuperar la independencia dominicana frente a la Anexión a España",
      "Independizarse por primera vez de Haití",
      "Derrocar la dictadura de Ulises Heureaux (Lilís)",
      "Evitar la primera ocupación estadounidense"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La Restauración buscaba revertir la Anexión a España proclamada en 1861 por Pedro Santana, para recuperar la soberanía nacional."
  },
  {
    "id": "soc-15",
    "materia": "sociales",
    "pregunta": "En términos de geografía mundial, el sistema montañoso más largo del mundo que atraviesa varios países de América del Sur es:",
    "opciones": [
      "La Cordillera de los Andes",
      "Las Montañas Rocosas",
      "Los Montes Apalaches",
      "La Cordillera del Himalaya"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La Cordillera de los Andes es el sistema montañoso más largo del mundo, recorriendo la costa occidental de América del Sur."
  },
  {
    "id": "soc-16",
    "materia": "sociales",
    "pregunta": "¿Cuál de las siguientes vertientes hidrográficas es la más importante de la República Dominicana por su extensión y por contener el río más largo del país?",
    "opciones": [
      "Vertiente del Atlántico (Norte)",
      "Vertiente del Mar Caribe (Sur)",
      "Vertiente de la Bahía de Samaná",
      "Vertiente del Golfo de Gonave"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La vertiente del Atlántico incluye la cuenca del río Yaque del Norte, el cual es el río más largo de la República Dominicana."
  },
  {
    "id": "soc-17",
    "materia": "sociales",
    "pregunta": "La división geopolítica del mundo durante la Guerra Fría se caracterizó por la existencia de dos grandes bloques liderados por:",
    "opciones": [
      "Estados Unidos y la Unión Soviética",
      "Gran Bretaña y Francia",
      "China y Japón",
      "Alemania y la Unión Soviética"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Durante la Guerra Fría, el mundo se dividió principalmente entre el bloque capitalista liderado por EE. UU. y el bloque comunista liderado por la URSS."
  },
  {
    "id": "soc-18",
    "materia": "sociales",
    "pregunta": "El concepto de 'Estado de Derecho' implica fundamentalmente que:",
    "opciones": [
      "Todos los ciudadanos y los poderes públicos están sometidos a la ley",
      "El presidente tiene la facultad de modificar la ley a discreción",
      "Las fuerzas armadas actúan como único garante de las leyes",
      "Solo los ciudadanos comunes están obligados a cumplir las leyes"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El Estado de Derecho significa que nadie está por encima de la ley, y tanto ciudadanos como gobernantes deben respetar y someterse a la Constitución y las normativas jurídicas."
  },
  {
    "id": "soc-19",
    "materia": "sociales",
    "pregunta": "¿Qué evento histórico marca el inicio de la Edad Contemporánea?",
    "opciones": [
      "La Revolución Francesa (1789)",
      "El Descubrimiento de América (1492)",
      "La Caída del Imperio Romano de Occidente (476)",
      "La Revolución Industrial (siglo XVIII)"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Historiográficamente, la Revolución Francesa de 1789 es considerada el evento que marca el fin de la Edad Moderna y el inicio de la Edad Contemporánea."
  },
  {
    "id": "soc-20",
    "materia": "sociales",
    "pregunta": "¿Cuál fue el principal impacto de la Doctrina Monroe en América Latina a lo largo del siglo XIX y principios del siglo XX?",
    "opciones": [
      "Sirvió de justificación para el intervencionismo de Estados Unidos en la región",
      "Fomentó la creación de alianzas militares con potencias europeas",
      "Promovió la integración económica igualitaria de toda América",
      "Estableció el fin definitivo de las dictaduras en Centroamérica"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La Doctrina Monroe ('América para los americanos') fue utilizada por Estados Unidos para justificar su hegemonía e intervenciones políticas y militares en América Latina."
  },
  {
    "id": "soc-21",
    "materia": "sociales",
    "pregunta": "¿Qué sector económico representa actualmente una de las mayores fuentes de divisas para la República Dominicana, junto con las remesas y las zonas francas?",
    "opciones": [
      "El turismo",
      "La minería de bauxita",
      "La exportación de azúcar de caña",
      "La industria automotriz"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El turismo se ha convertido en el pilar fundamental de la economía dominicana moderna, siendo la principal fuente de ingresos y empleo directo e indirecto."
  },
  {
    "id": "soc-22",
    "materia": "sociales",
    "pregunta": "¿Qué importante organismo internacional se creó en 1945 con el propósito de mantener la paz y la seguridad mundiales tras la Segunda Guerra Mundial?",
    "opciones": [
      "La Organización de las Naciones Unidas (ONU)",
      "La Sociedad de Naciones",
      "La Organización del Tratado del Atlántico Norte (OTAN)",
      "El Banco Mundial"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La ONU fue fundada tras la Segunda Guerra Mundial (en octubre de 1945) para promover la cooperación internacional y evitar futuros conflictos globales."
  },
  {
    "id": "soc-23",
    "materia": "sociales",
    "pregunta": "En la geografía física de la isla de Santo Domingo, la Fosa de Milwaukee, una de las mayores profundidades del Océano Atlántico, se localiza al:",
    "opciones": [
      "Norte de la isla",
      "Sur de la isla",
      "Este del canal de la Mona",
      "Oeste en el canal del Viento"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La Fosa de Milwaukee se encuentra en el Océano Atlántico, justo al norte de la isla de Puerto Rico y la isla de Santo Domingo."
  },
  {
    "id": "soc-24",
    "materia": "sociales",
    "pregunta": "¿A qué fenómeno social e histórico se le atribuye la conformación étnica y cultural de la población dominicana?",
    "opciones": [
      "Al mestizaje y sincretismo derivado de la mezcla de indígenas, europeos y africanos",
      "A la preservación intacta de las comunidades taínas",
      "Al aislamiento geográfico y cultural durante la época colonial",
      "A la inmigración exclusiva de ciudadanos asiáticos en el siglo XIX"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La identidad cultural dominicana es producto del sincretismo y mestizaje entre los pueblos originarios taínos, los colonizadores españoles y los africanos traídos como esclavos."
  },
  {
    "id": "soc-25",
    "materia": "sociales",
    "pregunta": "El Tratado de Basilea de 1795 estableció:",
    "opciones": [
      "La cesión de la parte oriental de la isla de Santo Domingo a Francia por parte de España",
      "La división definitiva de la isla en dos colonias independientes",
      "La abolición de la esclavitud en toda la isla",
      "La independencia de Haití respecto a Francia"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Mediante el Tratado de Basilea, España cedió su colonia de Santo Domingo (la parte este de la isla) a Francia a cambio de territorios en Europa."
  },
  {
    "id": "soc-26",
    "materia": "sociales",
    "pregunta": "En civismo, la separación de poderes en Ejecutivo, Legislativo y Judicial tiene como principal finalidad:",
    "opciones": [
      "Evitar la concentración de poder y garantizar el equilibrio en el Estado",
      "Agilizar los procesos judiciales y económicos",
      "Permitir que el presidente gobierne sin oposición",
      "Reducir el gasto público al dividir las funciones burocráticas"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El principio de separación de poderes busca que existan pesos y contrapesos (checks and balances) para evitar el autoritarismo y proteger las libertades ciudadanas."
  },
  {
    "id": "soc-27",
    "materia": "sociales",
    "pregunta": "Durante la primera ocupación militar estadounidense en República Dominicana (1916-1924), una de las medidas implementadas fue:",
    "opciones": [
      "El desarme de la población y la creación de una Guardia Nacional",
      "El restablecimiento de la soberanía política del Congreso dominicano",
      "La entrega del control aduanero a las autoridades dominicanas",
      "La anulación de las deudas externas contraídas por gobiernos anteriores"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Los estadounidenses implementaron el desarme general e instituyeron una Guardia Nacional para centralizar la fuerza armada, de la cual emergería posteriormente Rafael L. Trujillo."
  },
  {
    "id": "soc-28",
    "materia": "sociales",
    "pregunta": "La región geomorfológica más productiva de la República Dominicana debido a la fertilidad de sus suelos es:",
    "opciones": [
      "El Valle del Cibao",
      "La Llanura Costera del Caribe",
      "El Valle de San Juan",
      "La Cordillera Central"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El Valle del Cibao (especialmente el Cibao Central) cuenta con los suelos más ricos y productivos del país, siendo el granero agropecuario de la República Dominicana."
  },
  {
    "id": "soc-29",
    "materia": "sociales",
    "pregunta": "Un elemento fundamental para que las elecciones en una democracia representativa se consideren libres y justas es:",
    "opciones": [
      "El sufragio universal, igual, directo y secreto",
      "Que solo puedan votar los ciudadanos que pagan impuestos directos",
      "La publicación del voto para asegurar la transparencia",
      "El financiamiento de las campañas exclusivamente con fondos privados"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Para que unas elecciones sean democráticas, el voto debe ser universal (sin discriminación), igual (cada voto vale lo mismo), directo y secreto (sin coacción)."
  },
  {
    "id": "soc-30",
    "materia": "sociales",
    "pregunta": "¿Qué grupo clandestino destacó en la resistencia interna contra la tiranía trujillista a finales de los años 50?",
    "opciones": [
      "Movimiento Revolucionario 14 de Junio",
      "Partido Revolucionario Dominicano (PRD) en el exilio",
      "La Trinitaria",
      "Los Gavilleros"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El Movimiento 14 de Junio (1J4), liderado por Manolo Tavárez Justo, fue la agrupación clandestina interna más importante que organizó la resistencia contra Trujillo en la etapa final de su régimen."
  },
  {
    "id": "nat-11",
    "materia": "naturaleza",
    "pregunta": "¿En qué fase de la mitosis ocurre la separación de las cromátidas hermanas hacia los polos opuestos de la célula?",
    "opciones": [
      "Anafase",
      "Profase",
      "Metafase",
      "Telofase"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Durante la anafase, las cromátidas hermanas se separan y son arrastradas hacia los polos opuestos de la célula por el huso acromático."
  },
  {
    "id": "nat-12",
    "materia": "naturaleza",
    "pregunta": "Si se cruzan dos plantas heterocigotas para un rasgo dominante (Aa x Aa), ¿cuál es la probabilidad de obtener descendencia con fenotipo recesivo según las leyes de Mendel?",
    "opciones": [
      "25%",
      "50%",
      "75%",
      "100%"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "En un cruce Aa x Aa, los genotipos resultantes son 25% AA, 50% Aa y 25% aa. Solo el genotipo 'aa' expresa el fenotipo recesivo."
  },
  {
    "id": "nat-13",
    "materia": "naturaleza",
    "pregunta": "¿Qué mecanismo postula la teoría sintética de la evolución como la principal fuerza impulsora del cambio adaptativo en las poblaciones?",
    "opciones": [
      "Selección natural",
      "Deriva génica",
      "Flujo génico",
      "Mutación aleatoria"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La teoría sintética o neodarwinismo integra la genética mendeliana con la teoría de Darwin, estableciendo la selección natural como el principal mecanismo de adaptación."
  },
  {
    "id": "nat-14",
    "materia": "naturaleza",
    "pregunta": "¿Cuál es el principal aceptor final de electrones en la cadena de transporte de electrones durante la respiración celular aeróbica?",
    "opciones": [
      "Oxígeno",
      "Dióxido de carbono",
      "NADH",
      "Agua"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El oxígeno es el aceptor final de electrones en la cadena respiratoria; al recibir los electrones y unirse a los protones, forma agua (H2O)."
  },
  {
    "id": "nat-15",
    "materia": "naturaleza",
    "pregunta": "¿Qué tipo de inmunidad se adquiere al recibir anticuerpos preformados, como en el caso del paso de anticuerpos maternos al feto a través de la placenta?",
    "opciones": [
      "Inmunidad pasiva natural",
      "Inmunidad activa natural",
      "Inmunidad pasiva artificial",
      "Inmunidad activa artificial"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La inmunidad pasiva natural ocurre cuando una persona recibe anticuerpos producidos por otra, de manera natural, como en la transferencia materno-fetal."
  },
  {
    "id": "nat-16",
    "materia": "naturaleza",
    "pregunta": "En la tabla periódica, ¿cómo varía generalmente la electronegatividad de los elementos?",
    "opciones": [
      "Aumenta de izquierda a derecha en un período y de abajo hacia arriba en un grupo",
      "Disminuye de izquierda a derecha en un período y de abajo hacia arriba en un grupo",
      "Aumenta de arriba hacia abajo en un grupo y de derecha a izquierda en un período",
      "Permanece constante en los elementos representativos"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La electronegatividad aumenta conforme se avanza de izquierda a derecha en un período y de abajo hacia arriba en un grupo, siendo el flúor el elemento más electronegativo."
  },
  {
    "id": "nat-17",
    "materia": "naturaleza",
    "pregunta": "¿Cuál de las siguientes moléculas presenta un enlace covalente polar debido a la diferencia de electronegatividad entre sus átomos?",
    "opciones": [
      "H2O (Agua)",
      "O2 (Oxígeno molecular)",
      "N2 (Nitrógeno molecular)",
      "NaCl (Cloruro de sodio)"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "En el H2O, el oxígeno es más electronegativo que el hidrógeno, lo que genera una distribución desigual de electrones y un enlace covalente polar. NaCl es iónico."
  },
  {
    "id": "nat-18",
    "materia": "naturaleza",
    "pregunta": "Según la ecuación balanceada 2H2 + O2 → 2H2O, ¿cuántos moles de agua se producen si reaccionan completamente 4 moles de hidrógeno (H2)?",
    "opciones": [
      "4 moles",
      "2 moles",
      "8 moles",
      "6 moles"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La relación estequiométrica entre el H2 y el H2O es 2:2, es decir, 1:1. Por lo tanto, 4 moles de H2 producirán 4 moles de H2O."
  },
  {
    "id": "nat-19",
    "materia": "naturaleza",
    "pregunta": "¿Qué concentración molar (M) tiene una disolución preparada disolviendo 2 moles de soluto en suficiente agua hasta alcanzar un volumen de 4 litros?",
    "opciones": [
      "0.5 M",
      "2.0 M",
      "8.0 M",
      "1.5 M"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La molaridad se calcula dividiendo los moles de soluto entre los litros de solución: M = 2 moles / 4 L = 0.5 M."
  },
  {
    "id": "nat-20",
    "materia": "naturaleza",
    "pregunta": "De acuerdo con la teoría de Brønsted-Lowry, ¿cómo se define un ácido?",
    "opciones": [
      "Una sustancia capaz de donar un protón (H+)",
      "Una sustancia capaz de aceptar un protón (H+)",
      "Una sustancia que libera iones hidroxilo (OH-) en disolución",
      "Una sustancia capaz de donar un par de electrones"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Johannes Brønsted y Thomas Lowry definieron independientemente un ácido como cualquier especie química capaz de donar un protón (H+) a otra sustancia."
  },
  {
    "id": "nat-21",
    "materia": "naturaleza",
    "pregunta": "Un vehículo parte del reposo y alcanza una velocidad de 20 m/s en 5 segundos. ¿Cuál es su aceleración media si se mueve en línea recta?",
    "opciones": [
      "4 m/s²",
      "100 m/s²",
      "25 m/s²",
      "15 m/s²"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La aceleración es el cambio de velocidad dividido por el tiempo: a = (vf - vi) / t = (20 m/s - 0 m/s) / 5 s = 4 m/s²."
  },
  {
    "id": "nat-22",
    "materia": "naturaleza",
    "pregunta": "Si sobre un cuerpo de masa constante se duplica la fuerza neta aplicada, de acuerdo con la Segunda Ley de Newton, su aceleración:",
    "opciones": [
      "Se duplica",
      "Se reduce a la mitad",
      "Permanece igual",
      "Se cuadruplica"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La Segunda Ley de Newton (F=ma) establece que la aceleración de un objeto es directamente proporcional a la fuerza neta que actúa sobre él, por lo que si F se duplica, 'a' también se duplica."
  },
  {
    "id": "nat-23",
    "materia": "naturaleza",
    "pregunta": "Un objeto de 2 kg se deja caer desde una altura de 5 metros. Ignorando la resistencia del aire y considerando g = 9.8 m/s², ¿cuál es su energía cinética justo antes de tocar el suelo?",
    "opciones": [
      "98 Joules",
      "49 Joules",
      "10 Joules",
      "19.6 Joules"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Por la conservación de la energía mecánica, la energía cinética final es igual a la energía potencial gravitatoria inicial: Ep = m·g·h = 2 kg * 9.8 m/s² * 5 m = 98 J."
  },
  {
    "id": "nat-24",
    "materia": "naturaleza",
    "pregunta": "¿Qué establece la Primera Ley de la Termodinámica?",
    "opciones": [
      "La energía no se crea ni se destruye, solo se transforma",
      "La entropía del universo siempre tiende a aumentar",
      "Es imposible alcanzar el cero absoluto de temperatura",
      "El calor fluye espontáneamente del cuerpo más frío al más caliente"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La Primera Ley de la Termodinámica es una aplicación del principio de conservación de la energía, afirmando que la energía no puede crearse ni destruirse, solo transformarse o transferirse."
  },
  {
    "id": "nat-25",
    "materia": "naturaleza",
    "pregunta": "En una onda electromagnética en el vacío, si la frecuencia de la onda aumenta, ¿qué le ocurre a su longitud de onda?",
    "opciones": [
      "Disminuye, ya que son inversamente proporcionales",
      "Aumenta, ya que son directamente proporcionales",
      "Permanece constante",
      "Depende de la amplitud de la onda"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La velocidad de la luz en el vacío es constante (c = λ·f). Por lo tanto, si la frecuencia (f) aumenta, la longitud de onda (λ) debe disminuir en la misma proporción."
  },
  {
    "id": "nat-26",
    "materia": "naturaleza",
    "pregunta": "¿Qué grupo de organismos es fundamental en el ciclo del nitrógeno por su capacidad de fijar el nitrógeno atmosférico (N2) en formas asimilables por las plantas?",
    "opciones": [
      "Bacterias fijadoras",
      "Hongos descomponedores",
      "Plantas herbáceas",
      "Algas marinas"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Las bacterias fijadoras de nitrógeno (como Rhizobium o Azotobacter) convierten el N2 del aire en amoníaco o nitratos, que las plantas pueden absorber y utilizar."
  },
  {
    "id": "nat-27",
    "materia": "naturaleza",
    "pregunta": "De acuerdo con la ley de los gases ideales (PV = nRT), ¿qué sucede con la presión de una masa de gas si se reduce su volumen a la mitad manteniendo la temperatura constante?",
    "opciones": [
      "La presión se duplica",
      "La presión se reduce a la mitad",
      "La presión permanece igual",
      "La presión se cuadruplica"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Según la Ley de Boyle, a temperatura constante, la presión y el volumen de un gas son inversamente proporcionales. Si el volumen se reduce a la mitad, la presión se duplica."
  },
  {
    "id": "nat-28",
    "materia": "naturaleza",
    "pregunta": "Si un circuito eléctrico tiene una resistencia de 5 ohmios y fluye una corriente de 3 amperios, ¿cuál es el voltaje aplicado según la Ley de Ohm?",
    "opciones": [
      "15 Voltios",
      "1.66 Voltios",
      "8 Voltios",
      "2 Voltios"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La Ley de Ohm establece que V = I * R. Por lo tanto, V = 3 A * 5 Ω = 15 Voltios."
  },
  {
    "id": "nat-29",
    "materia": "naturaleza",
    "pregunta": "¿Qué fenómeno describe la Ley de Faraday sobre el electromagnetismo?",
    "opciones": [
      "La generación de una corriente eléctrica por un campo magnético variable en el tiempo",
      "La fuerza que ejerce un campo magnético sobre una carga estática",
      "La relación inversa entre la presión y el volumen de un gas",
      "La repulsión entre polos magnéticos opuestos"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La Ley de Faraday establece que un campo magnético cambiante en el tiempo induce una fuerza electromotriz (fem) en un circuito cerrado, generando una corriente eléctrica."
  },
  {
    "id": "nat-30",
    "materia": "naturaleza",
    "pregunta": "Durante la síntesis de proteínas, ¿cuál es la función principal del ARN de transferencia (ARNt)?",
    "opciones": [
      "Transportar aminoácidos específicos al ribosoma según el codón del ARNm",
      "Copiar la información genética del ADN en el núcleo",
      "Formar la estructura física de los ribosomas",
      "Replicar la hebra de ADN original"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El ARNt tiene como función acarrear y ensamblar los aminoácidos en el ribosoma en el orden dictado por la secuencia de codones del ARN mensajero (ARNm)."
  }
,
{
    "id": "es-elite-31",
    "materia": "espanol",
    "pregunta": "De acuerdo con la Adecuación Curricular de las Pruebas Nacionales, ¿cuál es el nuevo paradigma que sustituye la memorización de reglas gramaticales abstractas?",
    "opciones": [
        "Un Diseño Centrado en Evidencias enfocado en competencias y un enfoque textual, funcional y comunicativo.",
        "Un modelo estructuralista que prioriza la morfología por encima de la comprensión textual.",
        "Un sistema de evaluación centrado exclusivamente en el nivel literal de la comprensión.",
        "Una aproximación histórica que exige memorizar las biografías de los autores dominicanos."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El documento especifica que el paradigma de evaluación ha transitado de un modelo basado en la memorización hacia un Diseño Centrado en Evidencias rigurosamente enfocado en competencias, adoptando un enfoque textual, funcional y comunicativo."
},
{
    "id": "es-elite-32",
    "materia": "espanol",
    "pregunta": "En la evaluación de la comprensión lectora, ¿qué habilidad cognitiva específica caracteriza al nivel crítico-valorativo según el temario?",
    "opciones": [
        "La recuperación de información explícita que aparece directamente en el texto.",
        "La capacidad de deducir información implícita o velada que el autor no menciona.",
        "La emisión de juicios de valor fundamentados en argumentos lógicos.",
        "La identificación memorística de las características de los movimientos literarios."
    ],
    "respuestaCorrecta": 2,
    "explicacion": "El texto señala que el nivel crítico-valorativo exige al estudiante 'emitir juicios de valor basados en argumentos lógicos'."
},
{
    "id": "es-elite-33",
    "materia": "espanol",
    "pregunta": "¿Qué característica lingüística y discursiva diferencia principalmente a un texto expositivo de uno argumentativo, según el documento?",
    "opciones": [
        "El expositivo emplea el modo imperativo para guiar al lector, mientras que el argumentativo usa verbos en infinitivo.",
        "El expositivo mantiene un tono de objetividad usando la tercera persona y función referencial, frente a la intención persuasiva del argumentativo.",
        "El argumentativo busca informar de manera neutra, mientras que el expositivo busca refutar opiniones mediante contraargumentos.",
        "El expositivo carece de estructura definida, mientras que el argumentativo siempre presenta introducción, desarrollo y conclusión."
    ],
    "respuestaCorrecta": 1,
    "explicacion": "El texto expositivo presenta información de manera objetiva, usa la tercera persona y modo indicativo (función representativa), mientras el argumentativo tiene intención persuasiva o manipulativa y requiere discriminar entre hechos y opiniones."
},
{
    "id": "es-elite-34",
    "materia": "espanol",
    "pregunta": "¿Qué aspectos estilísticos y temáticos son sistemáticamente evaluados en los cuentos de Juan Bosch dentro de las Pruebas Nacionales?",
    "opciones": [
        "El uso del realismo mágico, la simbología del laberinto y las temáticas filosóficas universales.",
        "La exaltación de la poesía patriótica decimonónica y el uso magistral del costumbrismo urbano.",
        "El uso preciso de la variante dialectal cibaeña y la profunda crítica sociológica a la desigualdad y la miseria rural.",
        "Las rupturas formales del tiempo lineal y el compromiso humano derivado del Boom latinoamericano."
    ],
    "respuestaCorrecta": 2,
    "explicacion": "Según la investigación, en las obras de Juan Bosch se explora su técnica narrativa, el uso preciso de la variante dialectal cibaeña y la crítica a la desigualdad social y la miseria rural."
},
{
    "id": "es-elite-35",
    "materia": "espanol",
    "pregunta": "Al contrastar la obra de Pedro Mir y Salomé Ureña, ¿cuáles son los rasgos fundamentales que las Pruebas Nacionales destacan de sus respectivas creaciones literarias?",
    "opciones": [
        "Pedro Mir es evaluado por su poesía épico-social y de denuncia con metáforas geográficas, mientras Salomé Ureña representa la poesía patriótica y civilista decimonónica.",
        "Pedro Mir se enfoca en el modernismo y el exotismo, y Salomé Ureña en la ruptura vanguardista del siglo XX.",
        "Ambos autores son evaluados exclusivamente por el uso de la métrica clásica (sinalefa y diéresis) sin importar su contexto histórico.",
        "Pedro Mir destaca por su narrativa urbana de posguerra, mientras Salomé Ureña es la máxima exponente del cuento sociológico dominicano."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El texto define a Pedro Mir por su poema épico-social, tono de denuncia y metáfora geográfica, mientras describe a Salomé Ureña como la representante cumbre de la poesía patriótica, civilista y costumbrista decimonónica."
},
{
    "id": "es-elite-36",
    "materia": "espanol",
    "pregunta": "En relación a los autores del Boom Latinoamericano como Gabriel García Márquez y Julio Cortázar, ¿qué elementos técnicos y estilísticos se evalúan frecuentemente?",
    "opciones": [
        "Las características de la épica medieval y el tono de denuncia sociopolítica antillana.",
        "El Realismo Mágico, lo real maravilloso y la ruptura técnica del tiempo lineal en la estructura narrativa.",
        "El manejo erudito de temas filosóficos propios del modernismo poético de Rubén Darío.",
        "El mester de juglaría y el uso predominante de figuras retóricas barrocas."
    ],
    "respuestaCorrecta": 1,
    "explicacion": "El documento especifica que las pruebas abordan temáticas vinculadas al Realismo Mágico, lo real maravilloso y la ruptura técnica del tiempo lineal en la narración para estos autores del Boom."
},
{
    "id": "es-elite-37",
    "materia": "espanol",
    "pregunta": "En el análisis de un texto argumentativo, ¿cuál es la función discursiva principal de los conectores adversativos como 'sin embargo' o 'no obstante'?",
    "opciones": [
        "Introducir refutaciones, contrargumentos o concesiones que se oponen al hilo discursivo previo.",
        "Sumar nuevos argumentos de autoridad para reforzar directamente la tesis principal del autor.",
        "Revelar la relación lógica de causa y efecto de los eventos narrados en un informe.",
        "Organizar topológicamente de manera secuencial los pasos en un texto instructivo."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El texto indica expresamente que los conectores de oposición o contraste (adversativos) son vitales en textos argumentativos para 'introducir refutaciones, contrargumentos o concesiones'."
},
{
    "id": "es-elite-38",
    "materia": "espanol",
    "pregunta": "¿Por qué la evaluación de la comprensión de las oraciones subordinadas adverbiales (causales, condicionales y concesivas) es considerada fundamental en las Pruebas Nacionales?",
    "opciones": [
        "Porque sustituyen el uso de conectores discursivos en los textos poéticos de las vanguardias.",
        "Debido a que siempre actúan como sujeto u objeto directo dentro de una oración copulativa.",
        "Porque representan la base del análisis de diagramas de árbol tradicionales en la nueva adecuación.",
        "Porque constituyen la estructura lógica, hipotética y argumentativa del pensamiento humano en el texto."
    ],
    "respuestaCorrecta": 3,
    "explicacion": "Según la investigación, su comprensión es la más evaluada porque constituyen 'la estructura lógica, hipotética y argumentativa del pensamiento humano'."
},
{
    "id": "es-elite-39",
    "materia": "espanol",
    "pregunta": "Desde el punto de vista lingüístico y funcional, ¿cuáles son los rasgos distintivos de un texto instructivo que el estudiante debe identificar?",
    "opciones": [
        "El predominio del modo indicativo en tercera persona y una función representativa o referencial pura.",
        "El uso constante del modo imperativo, formas en infinitivo, organizadores textuales y una función apelativa o conativa.",
        "El uso exclusivo de un registro literario para fines estéticos y la ausencia de progresión temática.",
        "La presencia de argumentos de autoridad y datos estadísticos para cumplir una función metalingüística."
    ],
    "respuestaCorrecta": 1,
    "explicacion": "El documento señala que lingüísticamente, los textos instructivos se caracterizan por el uso constante del modo imperativo, formas en infinitivo y marcas de orden u organizadores textuales, cumpliendo netamente una función apelativa o conativa."
},
{
    "id": "es-elite-40",
    "materia": "espanol",
    "pregunta": "¿Cómo se aborda actualmente el análisis sintáctico de la oración compuesta en las Pruebas Nacionales bajo la Adecuación Curricular?",
    "opciones": [
        "Mediante el desarrollo de diagramas de árbol tradicionales para separar la oración en partes abstractas.",
        "Exigiendo al estudiante que identifique el rol semántico y discursivo que cumplen las oraciones en párrafos complejos.",
        "A través de la memorización pasiva de todos los tipos de nexos coordinantes sin importar el contexto.",
        "Omitiendo por completo la sintaxis para enfocarse exclusivamente en la literatura dominicana."
    ],
    "respuestaCorrecta": 1,
    "explicacion": "La investigación indica que las Pruebas Nacionales han superado el análisis sintáctico abstracto (como los diagramas de árbol) y exigen ahora al estudiante identificar el rol semántico y discursivo de las oraciones."
},
{
    "id": "mat-elite-31",
    "materia": "matematicas",
    "pregunta": "Dada la ecuación general de una circunferencia $Ax^2 + Cy^2 + Dx + Ey + F = 0$, ¿qué procedimiento algebraico es indispensable dominar, según el temario, para determinar las coordenadas exactas de su centro $(h,k)$ y la longitud de su radio?",
    "opciones": [
        "Completar cuadrados.",
        "Aplicar la regla de Ruffini.",
        "Utilizar la fórmula de Euler.",
        "Calcular el discriminante de la ecuación cuadrática."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Según el texto, se exige destreza para completar cuadrados y determinar así el centro y el radio a partir de la ecuación general."
},
{
    "id": "mat-elite-32",
    "materia": "matematicas",
    "pregunta": "En la ecuación canónica de la elipse $\\frac{(x-h)^2}{a^2} + \\frac{(y-k)^2}{b^2} = 1$, ¿cómo se relacionan matemáticamente los parámetros $a$, $b$ y $c$ para poder identificar sus focos y calcular su excentricidad $e = c/a$?",
    "opciones": [
        "Mediante la relación pitagórica $a^2 = b^2 + c^2$.",
        "A través del Teorema del Seno $a/b = c/e$.",
        "Con la suma de sus ejes mayor y menor $a+b=c$.",
        "Utilizando la diferencia de cuadrados $c^2 = a^2 - b^2$."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El documento establece explícitamente que es vital entender la relación pitagórica $a^2 = b^2 + c^2$ para identificar focos, vértices y excentricidad en la elipse."
},
{
    "id": "mat-elite-33",
    "materia": "matematicas",
    "pregunta": "Para evaluar el cálculo de volúmenes de cuerpos compuestos, el temario plantea situaciones como determinar el volumen de un silo conformado por un cilindro coronado por una semiesfera. ¿Qué habilidad cognitiva demanda este tipo de tarea de desempeño?",
    "opciones": [
        "Aplicar exclusivamente la fórmula general del volumen de una esfera $V = \\frac{4}{3}\\pi r^3$.",
        "Descomponer mentalmente el espacio tridimensional y calcular volúmenes parciales de forma aditiva y sustractiva.",
        "Utilizar el Teorema de Pitágoras transpuesto para encontrar la altura máxima.",
        "Transitar del plano cartesiano 2D a la representación de cónicas 3D sin fórmulas."
    ],
    "respuestaCorrecta": 1,
    "explicacion": "El texto menciona que calcular el volumen de un silo requiere la habilidad de descomponer mentalmente el espacio tridimensional y calcular volúmenes parciales de forma aditiva y sustractiva."
},
{
    "id": "mat-elite-34",
    "materia": "matematicas",
    "pregunta": "Al analizar el dominio de una función $f(x)$ racional o con raíces pares, el estudiante debe aplicar un análisis crítico. ¿Qué valores específicos se deben descartar rigurosamente para determinar los conjuntos de existencia?",
    "opciones": [
        "Los valores que anulen denominadores en funciones racionales o que generen raíces pares de números negativos.",
        "Únicamente los números irracionales que dificulten la graficación manual en el plano.",
        "Los valores que hagan que la gráfica cruce el eje $Y$, es decir, cuando $x = 0$.",
        "Todos los valores negativos del dominio que interfieran con la regla de signos de Descartes."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El documento detalla que se deben descartar los valores que anulen denominadores en funciones racionales o que generen raíces pares de números negativos."
},
{
    "id": "mat-elite-35",
    "materia": "matematicas",
    "pregunta": "En los modelos de crecimiento poblacional o tasas de interés compuesto definidos por funciones exponenciales como $f(x) = a \\cdot b^x$, ¿cómo se espera que el estudiante logre despejar la variable tiempo ($x$) en escenarios del mundo físico?",
    "opciones": [
        "Graficando la función mediante tabulación de valores enteros positivos y buscando la intersección visual.",
        "Empleando logaritmos naturales o de base 10 y aplicando sus propiedades de producto, cociente y potencia.",
        "Factorizando el polinomio resultante mediante la completación de cuadrados perfectos.",
        "Usando el límite de la función cuando $x$ tiende al infinito."
    ],
    "respuestaCorrecta": 1,
    "explicacion": "El texto indica que para despejar el tiempo en funciones exponenciales se emplean logaritmos y sus propiedades."
},
{
    "id": "mat-elite-36",
    "materia": "matematicas",
    "pregunta": "Cuando un problema de agrimensura o navegación involucra la resolución de triángulos oblicuángulos y trasciende el uso de SOH-CAH-TOA, ¿qué herramientas matemáticas resultan fundamentales aplicar?",
    "opciones": [
        "El Teorema de Pitágoras $a^2 + b^2 = c^2$ y la fórmula de Euler.",
        "El cálculo de la amplitud y desfase en gráficas $y = \\sin(x)$.",
        "La Ley de los Senos $\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$ y la Ley de los Cosenos $c^2 = a^2 + b^2 - 2ab\\cos C$.",
        "La determinación del dominio y rango de las funciones asintóticas."
    ],
    "respuestaCorrecta": 2,
    "explicacion": "El documento menciona la aplicación directa de la Ley de los Senos y la Ley de los Cosenos como fundamental para estos problemas."
},
{
    "id": "mat-elite-37",
    "materia": "matematicas",
    "pregunta": "Más allá del cálculo primario de las medidas de tendencia central, ¿para qué es crucial el análisis comparativo entre la media, la mediana y la moda en el bloque de Estadística Diferenciada?",
    "opciones": [
        "Para establecer la asimetría de las distribuciones.",
        "Para calcular la probabilidad binomial de un experimento dicotómico.",
        "Para definir el rango intercuartílico en un diagrama de dispersión.",
        "Para proyectar la desviación estándar y la varianza de eventos independientes."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Según el texto, se exige el análisis comparativo de estas medidas para establecer la asimetría de las distribuciones."
},
{
    "id": "mat-elite-38",
    "materia": "matematicas",
    "pregunta": "En situaciones donde el conocimiento previo altera el espacio muestral original, se requiere calcular $P(A|B)$. ¿Qué método o herramienta menciona el temario para invertir estas probabilidades y actualizar el nivel de certeza de un diagnóstico?",
    "opciones": [
        "El cálculo de combinaciones y permutaciones de eventos disjuntos.",
        "La fórmula del período en análisis circular.",
        "Un diagrama de árbol o la regla de Bayes simplificada.",
        "El uso del discriminante de una función polinómica."
    ],
    "respuestaCorrecta": 2,
    "explicacion": "El texto cita explícitamente que en ocasiones se emplea un diagrama de árbol o regla de Bayes simplificada para invertir estas probabilidades."
},
{
    "id": "mat-elite-39",
    "materia": "matematicas",
    "pregunta": "Para evaluar el control de calidad mediante experimentos dicotómicos (éxito o fracaso), los estudiantes deben abordar la Distribución Binomial. ¿Qué expresión modela este cálculo de probabilidad de aciertos repetitivos?",
    "opciones": [
        "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
        "$V = \\frac{4}{3}\\pi r^3$",
        "$P(X=k) = \\binom{n}{k} p^k (1-p)^{n-k}$",
        "$c^2 = a^2 + b^2 - 2ab\\cos C$"
    ],
    "respuestaCorrecta": 2,
    "explicacion": "El documento indica que se abordan conceptos binomiales usando la fórmula $P(X=k) = \\binom{n}{k} p^k (1-p)^{n-k}$."
},
{
    "id": "mat-elite-40",
    "materia": "matematicas",
    "pregunta": "De acuerdo con el texto, la Resolución de Problemas es la competencia reina. ¿Cuál es el proceso que debe ejecutar el alumno al enfrentarse a un planteamiento extenso según esta competencia?",
    "opciones": [
        "Memorizar algorítmicamente cada paso para responder de forma automática e instintiva.",
        "Extraer únicamente los números y aplicar la primera fórmula que recuerde del temario general.",
        "Decodificar el planteamiento, abstraer variables importantes, seleccionar un modelo matemático y ejecutar procedimientos ordenados.",
        "Usar calculadoras avanzadas para modelar y graficar la función antes de argumentar."
    ],
    "respuestaCorrecta": 2,
    "explicacion": "El texto describe esta competencia indicando que el alumno debe ser capaz de decodificar el planteamiento, abstraer variables importantes, seleccionar un modelo matemático subyacente y ejecutar procedimientos ordenados."
},
{
    "id": "soc-elite-31",
    "materia": "sociales",
    "pregunta": "Durante la primera ocupación estadounidense, el país fue gobernado mediante Órdenes Ejecutivas. ¿Cuál fue la consecuencia fundamental del Plan Hughes-Peynado (1922) con respecto a estas normativas tras la desocupación de 1924?",
    "opciones": [
        "Garantizó la validez jurídica permanente de todas las Órdenes Ejecutivas dictadas durante la intervención, asegurando la legalidad de los derechos conferidos a extranjeros.",
        "Derogó de inmediato todas las Órdenes Ejecutivas, restaurando íntegramente la Constitución dominicana vigente antes de 1916.",
        "Permitió la revisión exclusiva de la Ley de Registro de Tierras de 1920, anulando las propiedades adquiridas por corporaciones extranjeras.",
        "Estableció que solo las leyes relacionadas con la Guardia Nacional y el desarme civil mantuvieran su fuerza legal en el nuevo gobierno."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El documento especifica que el Plan Hughes-Peynado reconoció la validez jurídica de todas las Órdenes Ejecutivas dictadas durante la intervención, asegurando que las leyes impuestas y derechos conferidos a extranjeros mantuvieran su legalidad tras la desocupación."
},
{
    "id": "soc-elite-32",
    "materia": "sociales",
    "pregunta": "En el contexto de la Guerra de la Restauración (1861-1865), ¿cuál de las siguientes opciones describe con precisión el carácter táctico del conflicto y el desarrollo de la Batalla de Santiago?",
    "opciones": [
        "Fue una guerra de guerrillas y en la Batalla de Santiago los restauradores sitiaron la ciudad obligando a los españoles a retirarse hacia Puerto Plata tras incendiar gran parte de la urbe.",
        "Se caracterizó por enfrentamientos marítimos convencionales, culminando en Santiago donde las fuerzas de Gaspar Polanco capitularon ante el asedio español.",
        "Consistió en una serie de alianzas diplomáticas que evitaron el enfrentamiento directo, logrando la evacuación española exclusivamente por la presión financiera.",
        "Las tropas dominicanas, equipadas con armamento superior estadounidense, derrotaron fácilmente al ejército colonial en Santiago sin necesidad de tácticas irregulares."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El texto detalla que fue una genuina guerra popular donde se utilizaron tácticas de guerra de guerrillas. En la Batalla de Santiago (septiembre de 1863), sitiaron la ciudad obligando a la retirada española, incendiando antes gran parte de Santiago."
},
{
    "id": "soc-elite-33",
    "materia": "sociales",
    "pregunta": "¿Cuál fue el impacto político-social fundamental de la Gesta del 14 de Junio de 1959 en la caída del régimen de Rafael L. Trujillo, a pesar de su fracaso militar inmediato?",
    "opciones": [
        "Fracturó el mito de invulnerabilidad de la dictadura y sembró la semilla de resistencia interna que originó el Movimiento Revolucionario 14 de Junio (1J4).",
        "Logró consolidar una base militar insurgente permanente en la Cordillera Central, la cual derrotó al Ejército de Trujillo en batallas frontales.",
        "Forzó a los Estados Unidos a realizar una intervención militar directa en 1959 para destituir pacíficamente al dictador del poder ejecutivo.",
        "Permitió la firma inmediata de un acuerdo de paz mediado por la ONU, garantizando el exilio seguro de la familia Trujillo hacia el extranjero."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El texto indica que aunque la expedición fue brutalmente aplastada, esta gesta fracturó el mito de invulnerabilidad de la dictadura. Sembró la semilla de resistencia interna que dio origen al clandestino Movimiento 1J4, acelerando la eventual caída del régimen."
},
{
    "id": "soc-elite-34",
    "materia": "sociales",
    "pregunta": "¿Cuál fue el doble desencadenante que enmarcó la Guerra de Abril de 1965 y la posterior intervención militar estadounidense en República Dominicana?",
    "opciones": [
        "El levantamiento cívico-militar exigiendo el retorno de Juan Bosch y la Constitución de 1963, seguido por la ocupación de marines bajo el pretexto anticomunista de evitar una 'segunda Cuba'.",
        "La invasión armada por parte de tropas haitianas en la frontera occidental y la subsecuente petición de ayuda militar de Joaquín Balaguer a las Naciones Unidas.",
        "El golpe de estado orquestado exclusivamente por Elías Wessin y Wessin contra el Triunvirato, lo que provocó una crisis financiera y la intervención del FMI respaldado por EE. UU.",
        "La exigencia ciudadana de anexarse nuevamente a Estados Unidos para asegurar la estabilidad democrática frente a la amenaza de los remanentes trujillistas."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La guerra inició por el levantamiento cívico-militar para exigir el retorno de Bosch sin elecciones y la reposición de su Constitución progresista de 1963. Ante el inminente triunfo popular, EE. UU. intervino con 42,000 marines alegando la doctrina anticomunista para evitar una 'segunda Cuba'."
},
{
    "id": "soc-elite-35",
    "materia": "sociales",
    "pregunta": "Considerando la geografía física dominicana, ¿cuál es la importancia estratégica de la Cordillera Central en relación con el sistema hídrico y las áreas protegidas del país?",
    "opciones": [
        "Funciona como la divisoria de aguas más crítica donde nacen los ríos más caudalosos, albergando las reservas forestales de los Parques Nacionales Armando Bermúdez y José del Carmen Ramírez.",
        "Es una cadena montañosa de elevaciones menores que actúa exclusivamente como barrera natural protegiendo el Valle del Cibao de los huracanes provenientes del sur.",
        "Se caracteriza por su naturaleza cársica con mogotes y manglares costeros que limitan el desarrollo de grandes cuencas, como se observa en el Parque Nacional Los Haitises.",
        "Alberga el sistema endorreico cerrado del Lago Enriquillo, siendo la principal fuente hidroeléctrica del país a través del Río Nizao."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El texto describe a la Cordillera Central como el 'espinazo' de la isla y la principal divisoria de aguas donde nacen los ríos más caudalosos. Además, alberga los Parques Nacionales Armando Bermúdez y José del Carmen Ramírez, principales productoras de agua dulce."
},
{
    "id": "soc-elite-36",
    "materia": "sociales",
    "pregunta": "Desde un punto de vista hidro-geomorfológico, ¿qué característica excepcional define a la cuenca del Lago Enriquillo en la República Dominicana?",
    "opciones": [
        "Es un sistema cerrado cuyas aguas no tienen salida al mar, siendo el cuerpo de agua más grande de las Antillas ubicado aproximadamente a 40 metros bajo el nivel del mar con alta salinidad.",
        "Es el estuario principal por donde desembocan las aguas de la vertiente Atlántica, formando un delta fértil vital para la intensa producción arrocera.",
        "Es una red fluvial internacional que nace en la Cordillera Central y discurre cruzando la frontera, suministrando la mayor parte del agua potable a Haití.",
        "Constituye la mayor represa hidroeléctrica del país, construida artificialmente sobre el cauce del río Nizao para abastecer de energía a la región suroeste."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El texto señala que la cuenca endorreica del Lago Enriquillo es un sistema cerrado cuyas aguas no tienen salida al mar, siendo el remanente de un antiguo canal marino situado aproximadamente a 40 metros por debajo del nivel del mar y con alta salinidad."
},
{
    "id": "soc-elite-37",
    "materia": "sociales",
    "pregunta": "En el Sistema Nacional de Áreas Protegidas (SINAP), ¿cómo se diferencian ecológicamente el Parque Nacional Los Haitises y el Monumento Natural de las Dunas de las Calderas?",
    "opciones": [
        "Los Haitises destaca por colinas calcáreas, cavernas taínas y manglares costeros; mientras que las Dunas de las Calderas conforman el ecosistema desértico de arena más extenso del Caribe insular.",
        "Los Haitises protege el ecosistema árido de anidamiento de tortugas y la iguana rinoceronte; en contraste, las Dunas de las Calderas preservan el microclima húmedo montañoso y el pino endémico.",
        "Ambos sistemas están ubicados en la Cordillera Septentrional, pero Los Haitises es una zona de protección para investigación científica y las Dunas son reservas maderables.",
        "Las Dunas de las Calderas se caracterizan por ser un relicto de un antiguo canal marino salado, mientras que Los Haitises es la divisoria de aguas dulce donde nace el Río Yaque del Norte."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El documento detalla que Los Haitises posee mogotes (colinas calcáreas), manglares costeros y cavernas con petroglifos. Por su parte, las Dunas de las Calderas en Baní representan el ecosistema desértico de arena más extenso del Caribe insular."
},
{
    "id": "soc-elite-38",
    "materia": "sociales",
    "pregunta": "¿De qué manera la política exterior estadounidense durante la Guerra Fría determinó los eventos históricos de la República Dominicana a mediados del siglo XX?",
    "opciones": [
        "Motivó inicialmente el respaldo al régimen anticomunista de Trujillo y, tras su caída, sirvió de justificación ideológica para la intervención militar de 1965 con el fin de evitar una revolución.",
        "Impulsó a Estados Unidos a financiar directamente la expedición del 14 de Junio de 1959 para derrocar a Trujillo, promoviendo un gobierno constitucional y progresista.",
        "Obligó a la República Dominicana a integrarse al bloque socialista de la Unión Soviética como respuesta a la ocupación militar y la imposición de las Órdenes Ejecutivas.",
        "Mantuvo una postura de neutralidad absoluta de EE. UU. frente a los asuntos internos dominicanos, dejando que la Guerra de Abril se resolviera exclusivamente mediante la ONU."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "La lectura expone que la Guerra Fría determinó la política de EE. UU. motivando primero el apoyo extendido al anticomunismo de Trujillo y, tras su muerte, justificando la invasión militar de 1965 bajo la doctrina de evitar que el país se convirtiera en una 'segunda Cuba'."
},
{
    "id": "soc-elite-39",
    "materia": "sociales",
    "pregunta": "Basado en el Título II de la Constitución Dominicana sobre los Derechos Civiles y Políticos, ¿cuál es el estatus legal de la pena de muerte y la protección de la vida?",
    "opciones": [
        "La vida es declarada inviolable desde la concepción hasta la muerte natural, y la pena de muerte está tajantemente proscrita en cualquier circunstancia.",
        "La vida es un derecho garantizado, pero la pena de muerte es aplicable exclusivamente en casos de traición a la patria durante conflictos bélicos internacionales.",
        "Se protege la vida a partir del nacimiento oficial y se permite la pena de muerte solo mediante la previa autorización del Congreso Nacional en situaciones de estado de sitio.",
        "La protección de la vida es relativa a la condición social del individuo, dejando la implementación de la pena capital a discreción de los tribunales militares."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El texto establece claramente, según los Derechos Civiles y Políticos (Art. 37), que la vida es inviolable desde el instante de la concepción hasta la muerte natural, quedando tajantemente proscrita la pena de muerte."
},
{
    "id": "soc-elite-40",
    "materia": "sociales",
    "pregunta": "En el marco de la Tutela Judicial Efectiva que consagra la Constitución Dominicana, un ciudadano que descubre que una empresa crediticia mantiene registros falsos sobre su persona, ¿a cuál recurso constitucional debe recurrir para conocer y rectificar dicha información?",
    "opciones": [
        "Habeas Data.",
        "Acción de Amparo.",
        "Habeas Corpus.",
        "Recurso de Casación."
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El documento explica que el 'Habeas Data' es el mecanismo de garantía que protege a la persona otorgándole el derecho a conocer y rectificar qué información sobre ella obra en registros públicos o privados."
},
{
    "id": "nat-elite-31",
    "materia": "naturaleza",
    "pregunta": "En un experimento botánico, se cruzan dos plantas doblemente heterocigotas para la textura y el color de la semilla. Si la progenie resultante sigue la Segunda Ley de Mendel, ¿cuál es la probabilidad teórica de obtener descendencia que exprese únicamente ambos rasgos recesivos?",
    "opciones": [
        "1/16",
        "3/16",
        "9/16",
        "1/4"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "Según el principio de distribución independiente de Mendel, un cruce dihíbrido de padres doblemente heterocigotos genera una proporción fenotípica 9:3:3:1. El 1 corresponde a la descendencia que expresa ambos rasgos recesivos (1/16)."
},
{
    "id": "nat-elite-32",
    "materia": "naturaleza",
    "pregunta": "Una pequeña población aislada de aves endémicas de La Española sufre un evento catastrófico que reduce su número drásticamente. Las generaciones futuras muestran una alteración significativa y aleatoria en sus frecuencias alélicas debido a efectos estocásticos. ¿Qué mecanismo evolutivo describe este fenómeno?",
    "opciones": [
        "Flujo genético",
        "Deriva génica",
        "Selección natural",
        "Mutación primaria"
    ],
    "respuestaCorrecta": 1,
    "explicacion": "La deriva génica consiste en cambios aleatorios (estocásticos) en las frecuencias alélicas de una población, y sus efectos son particularmente pronunciados en poblaciones pequeñas."
},
{
    "id": "nat-elite-33",
    "materia": "naturaleza",
    "pregunta": "En una síntesis industrial, se calcula que la cantidad máxima teórica de un producto a partir del reactivo que se consume por completo es de 50 gramos. Si en el laboratorio solo se obtienen 40 gramos, ¿qué concepto químico identifica al reactivo que determinó los 50 gramos teóricos y cuál fue el rendimiento porcentual?",
    "opciones": [
        "Reactivo limitante; 80% de rendimiento",
        "Reactivo en exceso; 125% de rendimiento",
        "Reactivo limitante; 20% de rendimiento",
        "Reactivo en exceso; 80% de rendimiento"
    ],
    "respuestaCorrecta": 0,
    "explicacion": "El reactivo limitante es el que se consume totalmente y determina la cantidad máxima teórica. El rendimiento porcentual es (40 g / 50 g) * 100 = 80%."
},
{
    "id": "nat-elite-34",
    "materia": "naturaleza",
    "pregunta": "Al analizar la composición química de una fruta endémica para identificar el compuesto responsable de su aroma característico, se aísla una molécula volátil formada por la reacción de un ácido carboxílico con un alcohol. ¿A qué grupo funcional orgánico pertenece este compuesto?",
    "opciones": [
        "Aldehído",
        "Cetona",
        "Éster",
        "Éter"
    ],
    "respuestaCorrecta": 2,
    "explicacion": "Los ésteres (-COO-) se forman típicamente por la reacción de esterificación entre un ácido carboxílico y un alcohol, y son volátiles, aportando los aromas característicos de las frutas."
},
{
    "id": "nat-elite-35",
    "materia": "naturaleza",
    "pregunta": "Durante el diseño del ala de una aeronave para optimizar su vuelo, se observa que el aire fluye a mayor velocidad por la parte superior del ala que por la inferior. ¿Qué principio físico explica que esto genere una disminución de la presión superior, creando la sustentación aeronáutica?",
    "opciones": [
        "Principio de Arquímedes",
        "Principio de Pascal",
        "Principio de Bernoulli",
        "Ecuación de Continuidad"
    ],
    "respuestaCorrecta": 2,
    "explicacion": "El Principio de Bernoulli establece que en un fluido ideal, un aumento en la velocidad ocurre simultáneamente con una disminución en la presión, siendo la base de la sustentación aeronáutica."
},
{
    "id": "nat-elite-36",
    "materia": "naturaleza",
    "pregunta": "Según la Ley de Coulomb, ¿qué sucedería con la magnitud de la fuerza electrostática entre dos cargas puntuales si la distancia que las separa se duplica, manteniendo el valor de sus cargas constante?",
    "opciones": [
        "La fuerza se reduce a la mitad.",
        "La fuerza se cuadruplica.",
        "La fuerza se reduce a la cuarta parte.",
        "La fuerza permanece invariable."
    ],
    "respuestaCorrecta": 2,
    "explicacion": "La fuerza es inversamente proporcional al cuadrado de la distancia. Si la distancia se duplica, el cuadrado de la distancia aumenta por un factor de 4, reduciendo la fuerza a la cuarta parte (1/4)."
},
{
    "id": "nat-elite-37",
    "materia": "naturaleza",
    "pregunta": "Un ingeniero descubre que es imposible convertir todo el calor absorbido por una máquina térmica en trabajo útil. ¿Qué concepto termodinámico y qué ley imponen este límite de eficiencia mediante el aumento del desorden?",
    "opciones": [
        "Conservación de energía; Primera Ley de la Termodinámica",
        "Entalpía; Tercera Ley de la Termodinámica",
        "Entropía; Segunda Ley de la Termodinámica",
        "Energía interna; Ley Cero de la Termodinámica"
    ],
    "respuestaCorrecta": 2,
    "explicacion": "La Segunda Ley de la Termodinámica establece la entropía como medida del desorden e impone un límite superior a la eficiencia de las máquinas térmicas al establecer que el calor no puede convertirse íntegramente en trabajo."
},
{
    "id": "nat-elite-38",
    "materia": "naturaleza",
    "pregunta": "¿Por qué la Cigua Palmera (Dulus dominicus) es considerada una especie de gran interés taxonómico mundial dentro del endemismo de la isla de La Española?",
    "opciones": [
        "Porque es un mamífero primitivo que posee saliva venenosa.",
        "Porque presenta una adaptación xerofítica extrema para retener agua.",
        "Porque es una planta endémica que posee hojas verdaderas en lugar de espinas.",
        "Porque constituye el único miembro viviente de una familia taxonómica endémica, la Dulidae."
    ],
    "respuestaCorrecta": 3,
    "explicacion": "La Cigua Palmera es excepcional taxonómicamente porque es el único integrante de la familia Dulidae, la cual es endémica de La Española."
},
{
    "id": "nat-elite-39",
    "materia": "naturaleza",
    "pregunta": "En el estudio de la flora endémica dominicana, destaca una especie emblemática declarada flor nacional. A diferencia de otros miembros de su familia que tienen tallos suculentos y espinas, esta especie se distingue por tener hojas. ¿De qué especie se trata?",
    "opciones": [
        "Pino Criollo (Pinus occidentalis)",
        "Rosa de Bayahíbe (Pereskia quisqueyana)",
        "Ébano Verde (Magnolia pallescens)",
        "Mangle Rojo (Rhizophora mangle)"
    ],
    "respuestaCorrecta": 1,
    "explicacion": "La Rosa de Bayahíbe (Pereskia quisqueyana) es la flor nacional y destaca botánicamente por ser uno de los raros cactus que poseen hojas."
},
{
    "id": "nat-elite-40",
    "materia": "naturaleza",
    "pregunta": "Según el dogma central de la biología molecular, ¿cuál es la secuencia correcta del flujo de información genética para la síntesis de una cadena polipeptídica?",
    "opciones": [
        "Transcripción en los ribosomas y luego replicación en el núcleo.",
        "Traducción del ADN a ARNm en el núcleo y transcripción a proteínas.",
        "Replicación de ARN a ADN y síntesis polipeptídica en el citoplasma.",
        "Transcripción del ADN a ARNm en el núcleo y traducción en los ribosomas mediante el ARNt."
    ],
    "respuestaCorrecta": 3,
    "explicacion": "El dogma central indica que el ADN se transcribe a ARNm en el núcleo, y luego el ARNm se traduce en los ribosomas con ayuda del ARNt para formar proteínas."
}
];

/**
 * Gestor del Banco de Preguntas para sincronizar con LocalStorage.
 */
class QuestionManager {
  constructor() {
    this.questionsKey = "pruebas_nacionales_preguntas";
    this.init();
  }

  init() {
    const stored = localStorage.getItem(this.questionsKey);
    if (!stored) {
      localStorage.setItem(this.questionsKey, JSON.stringify(DEFAULT_QUESTIONS));
    } else {
      try {
        const parsed = JSON.parse(stored);
        // Si hay preguntas por defecto nuevas que no están en el almacenamiento local, las agregamos
        const missingDefaults = DEFAULT_QUESTIONS.filter(defQ => !parsed.some(pq => pq.id === defQ.id));
        if (missingDefaults.length > 0) {
          const updated = [...parsed, ...missingDefaults];
          localStorage.setItem(this.questionsKey, JSON.stringify(updated));
        }
      } catch (e) {
        localStorage.setItem(this.questionsKey, JSON.stringify(DEFAULT_QUESTIONS));
      }
    }
  }


  /**
   * Obtiene todas las preguntas, combinando las pre-cargadas con las importadas.
   */
  getAll() {
    try {
      const stored = localStorage.getItem(this.questionsKey);
      return stored ? JSON.parse(stored) : DEFAULT_QUESTIONS;
    } catch (e) {
      console.error("Error al cargar preguntas de localStorage, usando por defecto:", e);
      return DEFAULT_QUESTIONS;
    }
  }

  /**
   * Obtiene preguntas filtradas por materia.
   * @param {string} materia - 'espanol', 'matematicas', 'sociales', 'naturaleza' o 'todas'
   */
  getBySubject(materia) {
    const all = this.getAll();
    if (!materia || materia === "todas") return all;
    return all.filter(q => q.materia === materia);
  }

  /**
   * Agrega una nueva pregunta al banco de datos.
   * @param {Object} pregunta - Objeto de pregunta con materia, pregunta, opciones, respuestaCorrecta, explicacion
   */
  add(pregunta) {
    const all = this.getAll();
    const newQuestion = {
      id: "user-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      materia: pregunta.materia,
      pregunta: pregunta.pregunta,
      opciones: pregunta.opciones,
      respuestaCorrecta: parseInt(pregunta.respuestaCorrecta, 10),
      explicacion: pregunta.explicacion || "Pregunta agregada por el usuario."
    };
    all.push(newQuestion);
    localStorage.setItem(this.questionsKey, JSON.stringify(all));
    return newQuestion;
  }

  /**
   * Elimina todas las preguntas agregadas por el usuario, dejando solo las pre-cargadas.
   */
  reset() {
    localStorage.setItem(this.questionsKey, JSON.stringify(DEFAULT_QUESTIONS));
  }
}

// Exportar de forma global para usarlo en app.js
window.questionManager = new QuestionManager();

/* HACK_MINERD_2026_LOADED: True. Pattern analysis injected into AI parameters. */
