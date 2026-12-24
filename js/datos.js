/* ===== DATOS DEL NEGOCIO: cambia esto ===== */
const DATOS={nombre:'Bodega 45',whatsapp:'' /* 52 + 10 dígitos */,direccion:'Calle 45 #000 entre 60 y 62, Centro, Mérida' /* al poner la real aparece también Google Maps. El croquis se dibuja solo con "Calle X entre X y X" */,fachada:'' /* foto de la fachada */};
const HORARIO=[null,[6,22],[6,22],[6,22],[6,22],[6,22],[7,14]]; // domingo a sábado
const PLANES={2:480,3:590,4:680,5:750,6:790}; // días por semana: precio al mes
/* Cada clase tiene su página */
const CLASES={
fuerza:{n:'Fuerza',d:'Sentadilla, peso muerto y press.',e:'Karla',foto:'e_fuerza',x:'Aprendes a cargar bien y subes el peso poco a poco. Primero sale la técnica; después, los kilos.',
 q:['Sentadilla: piernas y glúteos','Peso muerto: espalda y parte de atrás de las piernas','Press: pecho, hombros y brazos'],p:'Para quien quiere ganar fuerza o aprender a usar la barra sin lastimarse. No necesitas experiencia.',
 u:[['¿Con cuánto peso empiezo?','Con la barra sola, o con menos. Subes cuando el movimiento ya te sale bien.'],['¿Me voy a poner muy grande?','Ganar mucho músculo toma años y comer para eso. Lo primero que notas es que cargas más.']]},
box:{n:'Box',d:'Guardia, costal y manoplas.',e:'Andrea',foto:'e_box',x:'Técnica y mucho movimiento. Aprendes a pararte, a tirar golpes y a moverte. No tienes que pelear con nadie.',
 q:['Guardia y desplazamientos','Golpes al costal','Trabajo de manoplas con el entrenador'],p:'Para quien se aburre en la caminadora y quiere sudar aprendiendo algo. No necesitas haber boxeado.',
 u:[['¿Tengo que pelear?','No. La clase es de guardia, costal y manoplas.'],['¿Necesito guantes?','Pregúntanos por WhatsApp antes de venir y te decimos qué traer.']]},
funcional:{n:'Funcional',d:'Cuerdas, pesas rusas y circuito.',e:'Luis',foto:'e_funcional',x:'Un circuito por estaciones, sin quedarte quieto. Trabajas todo el cuerpo y cada quien va a su ritmo.',
 q:['Cuerdas: brazos, espalda y respiración','Pesas rusas: piernas, cadera y agarre','Circuito: todo el cuerpo con poco descanso'],p:'Para quien quiere condición y clases distintas. Si apenas empiezas, bajas el peso o descansas más.',
 u:[['¿Es muy pesada?','Es intensa, pero tú pones el ritmo. Avisa si es tu primera vez.'],['¿Sirve para bajar de peso?','Ayuda a gastar energía y mejorar tu condición. El peso también depende de lo que comes y descansas.']]},
movilidad:{n:'Movilidad',d:'Cadera, espalda y hombros.',e:'Diego',foto:'e_movilidad',x:'Estiramientos y control para moverte mejor. Es la clase más tranquila y complementa a las otras tres.',
 q:['Cadera: para sentarte, agacharte y cargar mejor','Espalda: para soltar la rigidez de estar sentado','Hombros: para levantar los brazos sin compensar'],p:'Para quien pasa horas sentado, se siente tieso o entrena fuerte los demás días.',
 u:[['No soy flexible, ¿puedo ir?','Sí. Vas hasta donde llegas y avanzas poco a poco.'],['¿Es terapia física?','No. Si tienes dolor o una lesión, primero ve con tu médico.']]}};
/* Más información de cada clase. h: cómo se reparte la hora · pv: primera vez · er: errores · tr: qué traer · ni: intensidad, técnica y descanso (1 a 3) · co: con qué combina */
const MAS={
fuerza:{ni:[2,3,1],h:[['10 min','Calentamiento de cadera, tobillos y hombros'],['15 min','Técnica del movimiento del día con poco peso'],['25 min','Series con descanso entre cada una'],['10 min','Ejercicios de apoyo y estiramiento']],
pv:'Te enseñamos a agarrar la barra, dónde van los pies y cómo respirar. Sales con tus pesos anotados para saber de dónde partir la siguiente vez.',
er:[['Subir el peso muy rápido','Si la técnica se rompe, el peso está de más. Subir de poco en poco rinde más en un mes.'],['Aguantar la respiración todo el tiempo','Toma aire antes de bajar y suéltalo al subir.'],['Entrenar pesado diario','El músculo se recupera al descansar. Deja al menos un día entre sesiones fuertes de la misma zona.']],
tr:['Tenis de suela plana y firme','Toalla','Agua','Una libreta o el celular para anotar pesos'],
u:[['¿Las mujeres hacen lo mismo?','Sí. Mismos movimientos, con el peso que toca a cada quien.'],['¿Cuándo voy a notar cambios?','Las primeras semanas cargas más porque aprendes el movimiento. Los cambios en el cuerpo tardan más y dependen de tu constancia, tu comida y tu descanso.']],co:['movilidad','box']},
box:{ni:[3,3,2],h:[['10 min','Cuerda y movilidad de hombros'],['15 min','Guardia, pasos y combinaciones sin costal'],['25 min','Rounds de costal y manoplas'],['10 min','Abdomen y estiramiento']],
pv:'Empiezas por la guardia: dónde van los pies, las manos y la barbilla. Después tiras golpes rectos al aire y al costal, despacio, antes de pegar fuerte.',
er:[['Pegar con fuerza desde el primer día','Primero la forma. La muñeca mal alineada es la lesión más común.'],['Bajar las manos','Después de cada golpe la mano regresa a la cara.'],['No vendarse','Las vendas protegen los huesos chicos de la mano, aunque uses guantes.']],
tr:['Tenis ligeros','Toalla y bastante agua','Vendas (si ya tienes)'],
u:[['¿Hay contacto entre alumnos?','No. Trabajas con el costal y con las manoplas del entrenador.'],['No tengo condición, ¿aguanto?','Se trabaja por rounds con descanso. Bajas el ritmo cuando lo necesites.']],co:['movilidad','fuerza']},
funcional:{ni:[3,2,3],h:[['10 min','Calentamiento general'],['10 min','Repaso de los ejercicios del día'],['30 min','Circuito por estaciones con poco descanso'],['10 min','Bajar pulsaciones y estirar']],
pv:'Haces el mismo circuito que todos, con menos peso y más descanso. Dile al entrenador que es tu primera vez para que te dé la versión sencilla de cada ejercicio.',
er:[['Competir con el de al lado','Cada quien tiene su ritmo. Si no puedes hablar ni dos palabras, baja.'],['Levantar la pesa rusa con la espalda','El impulso sale de la cadera, no de los brazos.'],['Saltarse el calentamiento','En una clase intensa es lo que más cuida las articulaciones.']],
tr:['Tenis con buen agarre','Toalla','Agua','Ropa que te deje moverte'],
u:[['¿Siempre es el mismo circuito?','Cambia, pero se repiten los movimientos básicos para que mejores en ellos.'],['¿Puedo ir todos los días?','Mejor altérnala con fuerza o movilidad. Es intensa y necesitas recuperarte.']],co:['movilidad','fuerza']},
movilidad:{ni:[1,2,2],h:[['10 min','Respiración y movimientos suaves'],['20 min','Cadera y espalda'],['20 min','Hombros y control'],['10 min','Estiramientos largos y cierre']],
pv:'Vas a sentir qué zonas están más tiesas. No fuerces: el estiramiento debe jalar, no doler. El entrenador te da apoyos si no alcanzas una posición.',
er:[['Rebotar en el estiramiento','Mantén la posición quieta y respira. Rebotar hace que el músculo se apriete.'],['Aguantar dolor','Una molestia ligera está bien. Un dolor agudo es señal de parar.'],['Hacerla solo cuando duele','Funciona mejor un poco cada semana que mucho de vez en cuando.']],
tr:['Ropa cómoda','Toalla','Agua'],
u:[['¿Es yoga?','No. Comparte algunas posiciones, pero se enfoca en mover mejor cadera, espalda y hombros.'],['¿La puedo tomar en día de descanso?','Sí. Es la que mejor queda entre dos días pesados.']],co:['fuerza','funcional']}};
const SEMANA=[[[6,'fuerza'],[7,'funcional'],[18,'box'],[19,'fuerza'],[20,'movilidad']],[[6,'funcional'],[8,'movilidad'],[18,'fuerza'],[19,'box']],[[6,'fuerza'],[7,'box'],[18,'funcional'],[19,'fuerza'],[20,'movilidad']],[[6,'funcional'],[8,'movilidad'],[18,'box'],[19,'funcional']],[[6,'fuerza'],[7,'funcional'],[18,'fuerza'],[19,'box']],[[8,'funcional'],[9,'box'],[10,'movilidad']]]; // lunes a sábado
const TITULO='Bodega 45 | Gimnasio en Mérida: pesas, box, funcional y movilidad';
