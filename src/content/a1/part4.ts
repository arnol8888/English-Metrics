import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part4: Unit[] = [
  {
    id: 'a1-present-continuous',
    level: 'A1',
    title: 'Present continuous — clothes and colours',
    titleEs: 'Presente continuo, la ropa y los colores',
    category: 'grammar',
    summary: 'I am working, she is wearing a red dress',
    goal: 'Describir lo que pasa en este momento y lo que lleva puesto la gente.',
    lesson: [
      {
        title: 'Forma: be + verbo-ing',
        table: {
          head: ['', 'Forma'],
          rows: [
            ['Afirmativo', "I'm / You're / She's / We're / They're **working**."],
            ['Negativo', "I'm not / She **isn't** / They **aren't** working."],
            ['Pregunta', '**Are** you working? **Is** she working?'],
            ['Respuesta', "Yes, I am. / No, she isn't."],
          ],
        },
      },
      {
        title: 'Ortografía del -ing',
        points: [
          'La mayoría: + ing → *read → reading, play → playing*.',
          'Terminados en **-e**: se quita la e → *write → writing, dance → dancing*.',
          'Consonante + vocal + consonante (una sílaba): se **dobla** la consonante → *run → running, sit → sitting, swim → swimming*.',
          '**-ie → -ying**: *lie → lying, die → dying*.',
        ],
      },
      {
        title: '¿Cuándo se usa?',
        points: [
          'Acciones que pasan **ahora mismo**: *Look! It\'s raining.*',
          'Situaciones **temporales**: *I\'m staying with my aunt this week.*',
          'Expresiones típicas: *now, right now, at the moment, today, this week, Look!, Listen!*',
        ],
        examples: [
          ex("What are you doing? — I'm cooking.", '¿Qué estás haciendo? — Estoy cocinando.'),
          ex("She's wearing a blue dress.", 'Lleva puesto un vestido azul.'),
          ex("They aren't listening.", 'No están escuchando.'),
        ],
        tip: 'Compara: *I **work** in a bank* (siempre, presente simple) vs. *I\'m **working** from home today* (temporal, ahora).',
      },
      {
        title: 'Los colores',
        body: 'Los adjetivos van **antes** del sustantivo y no cambian en plural: *a red car, two red cars*. Colores: *red, blue, green, yellow, black, white, grey (gray), brown, pink, purple, orange*. Para "claro/oscuro": *light blue, dark green*.',
      },
    ],
    vocab: vocab(`
      wear | llevar puesto | She's wearing jeans.
      shirt | camisa
      T-shirt | playera / camiseta
      trousers / pants | pantalones
      jeans | jeans / vaqueros
      dress | vestido
      skirt | falda
      jacket | chamarra / chaqueta
      coat | abrigo
      shoes | zapatos
      trainers / sneakers | tenis
      hat | sombrero / gorro
      socks | calcetines
      red | rojo
      blue | azul
      green | verde
      yellow | amarillo
      grey / gray | gris
    `),
    practice: [
      mc('Listen! The baby ___.', ["is crying", 'cries', 'crying', 'are crying']),
      mc('What ___ you doing?', ['are', 'is', 'do', 'does']),
      mc('-ing de *swim*:', ['swimming', 'swiming', 'swimeing', 'swimmming']),
      mc('-ing de *write*:', ['writing', 'writeing', 'writting', 'writng']),
      fill("Shh! I ___ (study).", ["'m studying", 'am studying']),
      fill('They ___ (not / watch) TV now.', ["aren't watching", 'are not watching', "'re not watching"]),
      fill('She is wearing a ___ dress. (rojo)', 'red'),
      match([
        ['shirt', 'camisa'],
        ['skirt', 'falda'],
        ['shoes', 'zapatos'],
        ['jacket', 'chamarra'],
        ['socks', 'calcetines'],
      ]),
      order('He is wearing a black jacket.', 'Lleva puesta una chamarra negra.'),
      listen("What are you doing at the moment?"),
    ],
    exam: [
      mc('Look! It ___.', ["'s snowing", 'snows', 'snowing', 'snow']),
      mc('Elige la correcta:', ["I'm not working today.", "I don't working today.", "I not working today.", "I'm not work today."]),
      mc('Elige la pregunta correcta:', ['Is she sleeping?', 'Does she sleeping?', 'She is sleeping?', 'Is sleeping she?']),
      mc('-ing de *run*:', ['running', 'runing', 'runnig', 'runeing']),
      mc('Elige la correcta:', ['She has two blue cars.', 'She has two blues cars.', 'She has two cars blues.', 'She has two cars blue.']),
      fill('— Are you listening? — Yes, I ___.', 'am'),
      fill('We ___ (have) dinner right now.', ["'re having", 'are having']),
      fill('My brother ___ (sit) next to me.', ["'s sitting", 'is sitting']),
      fill('It\'s cold. Put on your ___. (abrigo)', 'coat'),
      match([
        ['yellow', 'amarillo'],
        ['grey', 'gris'],
        ['green', 'verde'],
        ['brown', 'café / marrón'],
      ]),
      order('Why are you wearing a hat?', '¿Por qué llevas puesto un sombrero?'),
      listen("She's wearing a white T-shirt."),
    ],
  },
  {
    id: 'a1-likes',
    level: 'A1',
    title: "Like, love, hate + -ing and would like",
    titleEs: "Gustos: like, love, hate + -ing y would like",
    category: 'grammar',
    summary: "I love dancing, I don't mind cooking, I'd like a coffee",
    goal: 'Expresar gustos, preferencias y deseos de manera educada.',
    lesson: [
      {
        title: 'Verbos de gusto + -ing',
        body: 'Después de *like, love, enjoy, hate* y *don\'t mind* el verbo va normalmente en **-ing**.',
        table: {
          head: ['Verbo', 'Significado'],
          rows: [
            ['love', 'encantar ❤️❤️'],
            ['like / enjoy', 'gustar / disfrutar ❤️'],
            ["don't mind", 'no me importa 😐'],
            ["don't like", 'no me gusta 👎'],
            ['hate', 'odiar 👎👎'],
          ],
        },
        examples: [
          ex('I love swimming in the sea.', 'Me encanta nadar en el mar.'),
          ex("She doesn't like getting up early.", 'No le gusta levantarse temprano.'),
          ex("I don't mind washing the dishes.", 'No me importa lavar los platos.'),
        ],
        tip: 'En inglés **la persona es el sujeto**: *I like pizza* (me gusta la pizza). Nunca *Me likes pizza*.',
      },
      {
        title: 'Would like = me gustaría / quisiera',
        body: "*Would like* (contraído *'d like*) es una forma educada de decir lo que **quieres**. Va seguido de un sustantivo o de **to + verbo**.",
        examples: [
          ex("I'd like a coffee, please.", 'Quisiera un café, por favor.'),
          ex("I'd like to visit Japan.", 'Me gustaría visitar Japón.'),
          ex('Would you like something to eat?', '¿Te gustaría algo de comer?'),
          ex('— Would you like to come? — Yes, I would. / Yes, I\'d love to.', '— ¿Te gustaría venir? — Sí, me encantaría.'),
        ],
      },
      {
        title: 'Like vs. would like',
        points: [
          '*Do you like coffee?* = ¿Te gusta el café? (en general)',
          '*Would you like a coffee?* = ¿Quieres un café? (ahora, ofrecimiento)',
        ],
      },
    ],
    vocab: vocab(`
      love | encantar / amar
      like | gustar
      enjoy | disfrutar | I enjoy reading.
      hate | odiar
      don't mind | no me importa
      prefer | preferir | I prefer tea.
      would like | me gustaría / quisiera
      favourite | favorito | My favourite colour is green.
      boring | aburrido | Football is boring for me.
      interesting | interesante
      fun | divertido | Dancing is fun!
      music | música
      film / movie | película
      game | juego / partido
    `),
    practice: [
      mc('I love ___ to music.', ['listening', 'listen', 'to listening', 'listens']),
      mc('She hates ___ the housework.', ['doing', 'do', 'does', 'to doing']),
      mc('— ___ you like a sandwich? — Yes, please.', ['Would', 'Do', 'Are', 'Does']),
      mc("I'd like ___ Paris one day.", ['to visit', 'visiting', 'visit', 'visits']),
      fill('Do you ___ cooking? — Yes, I love it.', ['like', 'enjoy']),
      fill("I don't ___ waiting. I'm patient. (no me importa)", 'mind'),
      fill('My ___ food is pizza. (favorito)', ['favourite', 'favorite']),
      match([
        ['love', 'encantar'],
        ['hate', 'odiar'],
        ['enjoy', 'disfrutar'],
        ['prefer', 'preferir'],
      ]),
      order('Would you like something to drink?', '¿Quieres algo de tomar?'),
      listen("I don't like getting up early."),
    ],
    exam: [
      mc('My dad enjoys ___ in the garden.', ['working', 'work', 'to working', 'works']),
      mc('Elige la frase correcta:', ['I like chocolate.', 'Me like chocolate.', 'I am like chocolate.', 'Chocolate likes me.']),
      mc('Quieres ofrecer un té:', ['Would you like a cup of tea?', 'Do you like a cup of tea?', 'You like tea?', 'Are you like tea?']),
      mc('— Would you like to come to my party? — ___', ["Yes, I'd love to.", 'Yes, I like.', 'Yes, I do like.', 'Yes, I would like it to.']),
      mc("He doesn't like ___.", ['dancing', 'dance', 'to dancing', 'dances']),
      fill("I'd ___ a table for two, please.", 'like'),
      fill('We love ___ (swim) in the sea.', 'swimming'),
      fill("Would you like ___ (go) to the cinema tonight?", 'to go'),
      fill('This film is very ___. I want to sleep. (aburrida)', 'boring'),
      match([
        ['Do you like jazz?', 'Yes, I love it.'],
        ['Would you like some cake?', 'Yes, please.'],
        ['What do you enjoy doing?', 'Reading and cooking.'],
        ["What's your favourite sport?", 'Tennis.'],
      ]),
      order('She would like to learn Japanese.', 'A ella le gustaría aprender japonés.'),
      listen('I really enjoy playing video games.'),
    ],
  },
  {
    id: 'a1-was-were',
    level: 'A1',
    title: 'Past of "to be": was and were',
    titleEs: 'El pasado de "to be": was y were',
    category: 'grammar',
    summary: 'I was, they were, Where were you yesterday?',
    goal: 'Decir dónde estabas y cómo eran las cosas en el pasado.',
    lesson: [
      {
        title: 'Was y were',
        table: {
          head: ['Sujeto', 'Afirmativo', 'Negativo'],
          rows: [
            ['I / He / She / It', '**was**', "**wasn't** (was not)"],
            ['You / We / They', '**were**', "**weren't** (were not)"],
          ],
        },
        examples: [
          ex('I was at home yesterday.', 'Estuve en casa ayer.'),
          ex('They were very tired.', 'Ellos estaban muy cansados.'),
          ex("The film wasn't good.", 'La película no fue buena.'),
        ],
      },
      {
        title: 'Preguntas y respuestas cortas',
        examples: [
          ex('Were you at the party? — Yes, I was.', '¿Estuviste en la fiesta? — Sí.'),
          ex("Was it expensive? — No, it wasn't.", '¿Fue caro? — No.'),
          ex('Where were you last night?', '¿Dónde estuviste anoche?'),
          ex('Where were you born? — I was born in 1995.', '¿Dónde naciste? — Nací en 1995.'),
        ],
        tip: '"Nací" en inglés es **I was born** (pasado de *be*), nunca *I born*.',
      },
      {
        title: 'Expresiones de tiempo pasado',
        points: [
          '*yesterday, yesterday morning, last night* (anoche)',
          '*last week, last month, last year*',
          '*two days ago, a year ago* (hace dos días, hace un año)',
          '*in 2010, when I was a child*',
        ],
      },
    ],
    vocab: vocab(`
      yesterday | ayer
      last night | anoche
      last week | la semana pasada
      ago | hace (tiempo) | two years ago
      born | nacido | I was born in Mexico.
      party | fiesta
      weekend | fin de semana
      beach | playa
      museum | museo
      concert | concierto
      expensive | caro
      cheap | barato
      crowded | lleno de gente
      delicious | delicioso
    `),
    practice: [
      mc('I ___ at work yesterday.', ['was', 'were', 'am', 'be']),
      mc('They ___ in Cancún last week.', ['were', 'was', 'are', 'been']),
      mc('___ you at home last night?', ['Were', 'Was', 'Did', 'Are']),
      mc('"Nací en 1990" =', ['I was born in 1990.', 'I born in 1990.', 'I am born in 1990.', 'I borned in 1990.']),
      fill("The tickets ___ expensive. They were cheap. (negativo)", ["weren't", 'were not']),
      fill('— Was the food good? — Yes, it ___.', 'was'),
      fill('I was in Spain two years ___.', 'ago'),
      match([
        ['was not', "wasn't"],
        ['were not', "weren't"],
        ['last night', 'anoche'],
        ['born', 'nacido'],
      ]),
      order('Where were you last weekend?', '¿Dónde estuviste el fin de semana pasado?'),
      listen('The concert was fantastic.'),
    ],
    exam: [
      mc('My grandparents ___ farmers.', ['were', 'was', 'are been', 'did']),
      mc('It ___ very cold yesterday.', ['was', 'were', 'did', 'is']),
      mc('Elige la correcta:', ["We weren't at school.", "We wasn't at school.", "We didn't at school.", "We not were at school."]),
      mc('— Were they happy? — No, they ___.', ["weren't", "wasn't", "didn't", "aren't"]),
      mc('___ was your teacher last year?', ['Who', 'Where', 'What time', 'How much']),
      fill('Where ___ you born?', 'were'),
      fill('She ___ at the cinema last night.', 'was'),
      fill('The museum ___ crowded. There were many people.', 'was'),
      fill('We were in Rome three days ___.', 'ago'),
      match([
        ['yesterday', 'ayer'],
        ['last night', 'anoche'],
        ['last year', 'el año pasado'],
        ['ago', 'hace'],
      ]),
      order('Was the film good?', '¿Estuvo buena la película?'),
      listen('I was born in nineteen ninety-eight.'),
    ],
  },
  {
    id: 'a1-past-simple',
    level: 'A1',
    title: 'Past simple: regular and irregular verbs',
    titleEs: 'Pasado simple: verbos regulares e irregulares',
    category: 'grammar',
    summary: 'worked, played, went, saw, ate… contar lo que hiciste',
    goal: 'Contar lo que hiciste ayer, el fin de semana o en tus vacaciones.',
    lesson: [
      {
        title: 'Verbos regulares: + ed',
        body: 'El pasado simple es **igual para todas las personas**. Los verbos regulares añaden **-ed**.',
        table: {
          head: ['Regla', 'Ejemplo'],
          rows: [
            ['La mayoría: + ed', 'work → worked, play → played'],
            ['Terminados en -e: + d', 'live → lived, dance → danced'],
            ['consonante + y: y → ied', 'study → studied, try → tried'],
            ['CVC de una sílaba: doble consonante', 'stop → stopped, plan → planned'],
          ],
        },
        tip: 'Pronunciación de -ed: /t/ en *worked, watched*; /d/ en *played, lived*; /ɪd/ solo después de t o d: *wanted, needed*.',
      },
      {
        title: 'Verbos irregulares más comunes',
        table: {
          head: ['Infinitivo', 'Pasado', 'Significado'],
          rows: [
            ['go', 'went', 'ir'],
            ['have', 'had', 'tener'],
            ['do', 'did', 'hacer'],
            ['make', 'made', 'hacer / fabricar'],
            ['see', 'saw', 'ver'],
            ['eat', 'ate', 'comer'],
            ['drink', 'drank', 'beber'],
            ['get', 'got', 'obtener / llegar'],
            ['buy', 'bought', 'comprar'],
            ['come', 'came', 'venir'],
            ['take', 'took', 'tomar / llevar'],
            ['write', 'wrote', 'escribir'],
            ['say', 'said', 'decir'],
            ['meet', 'met', 'conocer / quedar'],
          ],
        },
      },
      {
        title: 'Ejemplos',
        examples: [
          ex('I visited my grandmother yesterday.', 'Visité a mi abuela ayer.'),
          ex('We went to the beach last summer.', 'Fuimos a la playa el verano pasado.'),
          ex('She bought a new phone.', 'Ella compró un teléfono nuevo.'),
          ex('They had dinner at 9.', 'Cenaron a las 9.'),
        ],
      },
    ],
    vocab: vocab(`
      went | fue / fui (go)
      had | tuvo / tuve (have)
      saw | vio / vi (see)
      ate | comió / comí (eat)
      bought | compró / compré (buy)
      came | vino / vine (come)
      took | tomó / tomé (take)
      met | conoció / conocí (meet)
      got | consiguió / llegó (get)
      made | hizo / hice (make)
      visited | visitó / visité
      played | jugó / jugué
      studied | estudió / estudié
      stayed | se quedó / me quedé
      holiday / vacation | vacaciones
    `),
    practice: [
      mc('Yesterday I ___ football with my friends.', ['played', 'play', 'plaied', 'playing']),
      mc('Pasado de *go*:', ['went', 'goed', 'gone', 'wented']),
      mc('Pasado de *study*:', ['studied', 'studyed', 'studed', 'studdied']),
      mc('Last night we ___ a great film.', ['saw', 'see', 'seed', 'seen']),
      fill('She ___ (buy) a new car last month.', 'bought'),
      fill('I ___ (stop) the car at the traffic light.', 'stopped'),
      fill('They ___ (have) a party on Saturday.', 'had'),
      match([
        ['eat', 'ate'],
        ['come', 'came'],
        ['take', 'took'],
        ['write', 'wrote'],
        ['meet', 'met'],
      ]),
      order('We went to the beach last summer.', 'Fuimos a la playa el verano pasado.'),
      listen('I visited my grandparents yesterday.'),
    ],
    exam: [
      mc('My parents ___ in Monterrey ten years ago.', ['lived', 'live', 'livied', 'living']),
      mc('Pasado de *drink*:', ['drank', 'drinked', 'drunk', 'dranked']),
      mc('Pasado de *say*:', ['said', 'sayed', 'saied', 'say']),
      mc('I ___ my homework after dinner.', ['did', 'do', 'done', 'doed']),
      mc('Pasado de *plan*:', ['planned', 'planed', 'planied', 'plannd']),
      fill('He ___ (write) a letter to his mother.', 'wrote'),
      fill('We ___ (get) home at midnight.', 'got'),
      fill('I ___ (try) sushi for the first time.', 'tried'),
      fill('She ___ (make) a delicious cake.', 'made'),
      match([
        ['go', 'went'],
        ['see', 'saw'],
        ['have', 'had'],
        ['buy', 'bought'],
      ]),
      order('I met my best friend at school.', 'Conocí a mi mejor amigo en la escuela.'),
      listen('We had dinner at a nice restaurant.'),
    ],
  },
  {
    id: 'a1-time-questions',
    level: 'A1',
    title: 'Prepositions of time and question words',
    titleEs: 'Preposiciones de tiempo (in, on, at) y palabras interrogativas',
    category: 'grammar',
    summary: 'in July, on Monday, at 5 o\'clock; who, what, where, when, why, how',
    goal: 'Decir cuándo pasan las cosas y hacer todo tipo de preguntas.',
    lesson: [
      {
        title: 'In, on, at',
        table: {
          head: ['Preposición', 'Se usa con', 'Ejemplos'],
          rows: [
            ['**at**', 'horas y momentos exactos', 'at 7 o\'clock, at noon, at night, at the weekend (UK)'],
            ['**on**', 'días y fechas', 'on Monday, on 4th July, on my birthday, on Christmas Day'],
            ['**in**', 'meses, años, estaciones, partes del día', 'in May, in 2024, in summer, in the morning'],
          ],
        },
        tip: 'Ojo: *in the morning / in the afternoon / in the evening*, pero ***at** night*.',
      },
      {
        title: 'Sin preposición',
        body: 'No se usa *in/on/at* delante de **this, next, last, every, today, tomorrow, yesterday**: *I\'ll see you next Monday* (no *on next Monday*).',
      },
      {
        title: 'Palabras interrogativas',
        table: {
          head: ['Palabra', 'Significado', 'Ejemplo'],
          rows: [
            ['What', 'qué / cuál', 'What do you do?'],
            ['Where', 'dónde', 'Where do you live?'],
            ['When', 'cuándo', 'When is your birthday?'],
            ['Who', 'quién', 'Who is your teacher?'],
            ['Why', 'por qué', 'Why are you sad? — **Because** …'],
            ['How', 'cómo', 'How do you go to work?'],
            ['Which', 'cuál (entre opciones)', 'Which colour do you prefer, red or blue?'],
            ['Whose', 'de quién', 'Whose bag is this?'],
            ['How much / many', 'cuánto / cuántos', 'How many brothers do you have?'],
            ['How long', 'cuánto tiempo', 'How long is the film?'],
          ],
        },
        tip: '*Why* pregunta "por qué" y *because* responde "porque".',
      },
    ],
    vocab: vocab(`
      morning | mañana (parte del día)
      afternoon | tarde
      evening | tarde-noche
      night | noche
      noon / midday | mediodía
      midnight | medianoche
      spring | primavera
      summer | verano
      autumn / fall | otoño
      winter | invierno
      when | cuándo
      why | por qué
      because | porque
      which | cuál
      whose | de quién
    `),
    practice: [
      mc('The class starts ___ 9 o\'clock.', ['at', 'on', 'in', '—']),
      mc('My birthday is ___ June.', ['in', 'on', 'at', '—']),
      mc('We have English ___ Tuesdays.', ['on', 'in', 'at', '—']),
      mc('___ do you live? — In Puebla.', ['Where', 'When', 'Who', 'Why']),
      fill("I usually read ___ night.", 'at'),
      fill('___ are you late? — Because the bus was late.', 'Why'),
      fill('___ bag is this? — It\'s Maria\'s.', 'Whose'),
      match([
        ['at', '5 p.m.'],
        ['on', 'Friday'],
        ['in', 'August'],
      ]),
      order('When is your English class?', '¿Cuándo es tu clase de inglés?'),
      listen('I was born in the summer.'),
    ],
    exam: [
      mc('I go running ___ the morning.', ['in', 'on', 'at', '—']),
      mc('The shop is closed ___ Christmas Day.', ['on', 'in', 'at', '—']),
      mc('See you ___ Saturday!', ['on', 'in', 'at', '—']),
      mc('I\'m going to Spain ___ month. (el mes que viene)', ['next', 'in next', 'on next', 'at next']),
      mc('___ is your favourite singer? — Adele.', ['Who', 'Where', 'Whose', 'How']),
      fill('It snows a lot here ___ winter.', 'in'),
      fill('___ many people are in your family?', 'How'),
      fill('___ is the film? — Two hours. (cuánto dura)', 'How long'),
      fill('___ do you prefer, tea or coffee?', 'Which'),
      match([
        ['When', 'Cuándo'],
        ['Why', 'Por qué'],
        ['Whose', 'De quién'],
        ['Which', 'Cuál'],
      ]),
      order('What time does the train leave?', '¿A qué hora sale el tren?'),
      listen('The museum opens at ten in the morning.'),
    ],
  },
];
