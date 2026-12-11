import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part1: Unit[] = [
  {
    id: 'a2-past-simple-questions',
    level: 'A2',
    title: 'Past simple: negatives, questions and time expressions',
    titleEs: 'Pasado simple: negaciones, preguntas y expresiones de tiempo',
    category: 'grammar',
    summary: "did / didn't, Where did you go?, ago, last, in 2019",
    goal: 'Preguntar y responder con detalle sobre experiencias pasadas.',
    lesson: [
      {
        title: "Negación: didn't + infinitivo",
        body: "En pasado, la negación usa **did not (didn't)** para todas las personas, y el verbo principal vuelve al **infinitivo**.",
        examples: [
          ex("I didn't go to work yesterday.", 'No fui a trabajar ayer.'),
          ex("She didn't like the film.", 'No le gustó la película.'),
          ex("We didn't have time.", 'No tuvimos tiempo.'),
        ],
        tip: "Error típico: *I didn't **went***. Como *did* ya marca el pasado, el verbo va en infinitivo: *I didn't **go***.",
      },
      {
        title: 'Preguntas con did',
        body: '**(Wh-) + did + sujeto + infinitivo**.',
        table: {
          head: ['Pregunta', 'Respuesta corta'],
          rows: [
            ['Did you see the match?', "Yes, I did. / No, I didn't."],
            ['Did they enjoy the trip?', "Yes, they did. / No, they didn't."],
            ['Where did you go on holiday?', 'We went to Oaxaca.'],
            ['What did she buy?', 'She bought a jacket.'],
          ],
        },
      },
      {
        title: 'Preguntas sobre el sujeto (sin did)',
        body: 'Cuando *Who* o *What* es el **sujeto** de la pregunta, no se usa *did*: *Who **called** you?* (¿Quién te llamó?) vs. *Who **did** you call?* (¿A quién llamaste?).',
        examples: [ex('Who broke the window?', '¿Quién rompió la ventana?'), ex('What happened?', '¿Qué pasó?')],
      },
      {
        title: 'Expresiones de tiempo',
        points: [
          '**ago** va después del período: *three days ago, a long time ago*.',
          '**last** sin preposición: *last Monday, last summer, last year*.',
          '**in** con años y meses: *in 2019, in March*. **on** con días: *on Sunday*.',
          '*the day before yesterday* (anteayer), *when I was a child*.',
        ],
      },
    ],
    vocab: vocab(`
      trip | viaje (corto) | How was your trip?
      journey | trayecto / viaje | The journey took six hours.
      flight | vuelo
      ticket | boleto
      luggage | equipaje
      souvenir | recuerdo
      sightseeing | turismo (ver lugares) | We went sightseeing.
      happen | pasar / suceder | What happened?
      arrive | llegar | We arrived late.
      leave | salir / irse (left) | The bus left at 8.
      forget | olvidar (forgot) | I forgot my keys.
      lose | perder (lost) | She lost her passport.
      the day before yesterday | anteayer
      a long time ago | hace mucho tiempo
    `),
    practice: [
      mc("I ___ to the party last night.", ["didn't go", "didn't went", "don't went", "wasn't go"]),
      mc('___ you see Maria yesterday?', ['Did', 'Do', 'Were', 'Was']),
      mc('Where ___ you buy that jacket?', ['did', 'were', 'do', 'was']),
      mc('Who ___ you the news?', ['told', 'did tell', 'did told', 'tells']),
      fill('— Did they win? — No, they ___.', ["didn't", 'did not']),
      fill('What time did you ___ (get) home?', 'get'),
      fill('I met him five years ___.', 'ago'),
      match([
        ['leave', 'left'],
        ['forget', 'forgot'],
        ['lose', 'lost'],
        ['tell', 'told'],
        ['think', 'thought'],
      ]),
      order('Where did you go on holiday?', '¿A dónde fuiste de vacaciones?'),
      listen("We didn't have enough time."),
    ],
    exam: [
      mc("She ___ her homework.", ["didn't do", "didn't did", "doesn't did", "not did"]),
      mc('What ___ last night? (¿Qué pasó?)', ['happened', 'did happen', 'did happened', 'happen']),
      mc('Elige la pregunta correcta:', ['How did you get here?', 'How did you got here?', 'How you got here?', 'How do you got here?']),
      mc('Elige la frase correcta:', ['I saw him last week.', 'I saw him the last week.', 'I saw him in last week.', 'I saw him week last.']),
      mc('Who ___ to the meeting? — Tom and Ana.', ['came', 'did come', 'did came', 'comes']),
      fill('— Did you enjoy the film? — Yes, I ___.', 'did'),
      fill("He ___ (not / call) me yesterday.", ["didn't call", 'did not call']),
      fill('We moved here ten years ___.', 'ago'),
      fill('She was born ___ 1999.', 'in'),
      match([
        ['Did you like it?', 'Yes, I did.'],
        ['What did you buy?', 'A new phone.'],
        ['When did you arrive?', 'Two hours ago.'],
        ['Who did you meet?', 'An old friend.'],
      ]),
      order('What did you do last weekend?', '¿Qué hiciste el fin de semana pasado?'),
      listen('Did you remember to buy milk?'),
    ],
  },
  {
    id: 'a2-past-continuous',
    level: 'A2',
    title: 'Past continuous and past simple',
    titleEs: 'Pasado continuo y pasado simple',
    category: 'grammar',
    summary: 'I was walking when it started to rain; when / while',
    goal: 'Contar historias: describir la escena y la acción que la interrumpe.',
    lesson: [
      {
        title: 'Forma: was / were + -ing',
        table: {
          head: ['', 'Forma'],
          rows: [
            ['Afirmativo', 'I / he / she **was working**. You / we / they **were working**.'],
            ['Negativo', "I **wasn't** working. They **weren't** working."],
            ['Pregunta', '**Was** she working? **Were** you working?'],
          ],
        },
      },
      {
        title: 'Usos',
        points: [
          'Una acción **en progreso** en un momento del pasado: *At 8 p.m. I was having dinner.*',
          'Describir la **escena** de una historia: *The sun was shining and birds were singing.*',
          'Una acción larga **interrumpida** por una corta (pasado simple): *I was cooking when the phone rang.*',
          'Dos acciones largas **simultáneas**: *While I was studying, my sister was watching TV.*',
        ],
      },
      {
        title: 'When y while',
        body: '**When** suele ir con la acción corta (pasado simple) y **while** con la acción larga (pasado continuo).',
        examples: [
          ex('I was walking home when I saw an accident.', 'Iba caminando a casa cuando vi un accidente.'),
          ex('While we were sleeping, someone stole the car.', 'Mientras dormíamos, alguien robó el coche.'),
          ex('What were you doing at 10 last night?', '¿Qué estabas haciendo anoche a las 10?'),
        ],
        tip: 'Verbos de estado (*know, like, want, believe*) normalmente **no** van en continuo: *I knew* (no *I was knowing*).',
      },
    ],
    vocab: vocab(`
      suddenly | de repente | Suddenly, the lights went out.
      while | mientras
      ring | sonar (rang) | The phone rang.
      fall | caer (fell) | She fell off her bike.
      break | romper (broke) | He broke his arm.
      steal | robar (stole)
      accident | accidente
      happen | ocurrir
      shine | brillar | The sun was shining.
      crash | chocar
      hurt | lastimar(se) | I hurt my leg.
      notice | notar / darse cuenta
      at that moment | en ese momento
    `),
    practice: [
      mc('At 9 p.m. yesterday I ___ TV.', ['was watching', 'watched', 'were watching', 'am watching']),
      mc('They ___ football when it started to rain.', ['were playing', 'was playing', 'played', 'are playing']),
      mc('I was having a shower when the phone ___.', ['rang', 'was ringing', 'rings', 'ring']),
      mc('___ I was cooking, my husband was cleaning.', ['While', 'When', 'During', 'For']),
      fill('What ___ you doing at 7 this morning?', 'were'),
      fill('She ___ (not / listen) when the teacher explained it.', ["wasn't listening", 'was not listening']),
      fill('He ___ (fall) while he was running.', 'fell'),
      match([
        ['ring', 'rang'],
        ['fall', 'fell'],
        ['break', 'broke'],
        ['steal', 'stole'],
      ]),
      order('I was driving to work when I saw the accident.', 'Iba manejando al trabajo cuando vi el accidente.'),
      listen('It was raining when we left the house.'),
    ],
    exam: [
      mc('When I arrived, they ___ dinner.', ['were having', 'had', 'was having', 'have']),
      mc('She ___ her leg while she was skiing.', ['broke', 'was breaking', 'breaks', 'broken']),
      mc('Elige la correcta:', ['I knew the answer.', 'I was knowing the answer.', 'I were knowing the answer.', 'I knowed the answer.']),
      mc('___ were you doing when I called you?', ['What', 'Where', 'Who', 'When']),
      mc('The sun ___ and the children were playing in the park.', ['was shining', 'shone suddenly', 'were shining', 'shines']),
      fill('While I ___ (walk) to school, I met an old friend.', 'was walking'),
      fill('We were watching a film when the lights ___ (go) out.', 'went'),
      fill('___ you sleeping when I called? — Yes, I was.', 'Were'),
      fill('It ___ (not / rain) when we left.', ["wasn't raining", 'was not raining']),
      match([
        ['when', 'cuando (acción corta)'],
        ['while', 'mientras (acción larga)'],
        ['suddenly', 'de repente'],
        ['at that moment', 'en ese momento'],
      ]),
      order('What were you doing at midnight?', '¿Qué estabas haciendo a medianoche?'),
      listen('She was reading when somebody knocked on the door.'),
    ],
  },
  {
    id: 'a2-comparatives',
    level: 'A2',
    title: 'Comparative adjectives',
    titleEs: 'Adjetivos comparativos',
    category: 'grammar',
    summary: 'bigger, more expensive, better than, as… as',
    goal: 'Comparar personas, lugares y cosas.',
    lesson: [
      {
        title: 'Cómo se forma el comparativo',
        table: {
          head: ['Adjetivo', 'Regla', 'Ejemplo'],
          rows: [
            ['1 sílaba', '+ **er**', 'cheap → cheaper, old → older'],
            ['1 sílaba terminado en -e', '+ **r**', 'nice → nicer, large → larger'],
            ['CVC (1 sílaba)', 'doble consonante + er', 'big → bigger, hot → hotter, thin → thinner'],
            ['2 sílabas terminado en -y', 'y → **ier**', 'easy → easier, happy → happier'],
            ['2 o más sílabas', '**more** + adjetivo', 'expensive → more expensive, modern → more modern'],
          ],
        },
        body: 'Después del comparativo se usa **than** (que): *My car is older **than** yours.*',
      },
      {
        title: 'Irregulares',
        table: {
          head: ['Adjetivo', 'Comparativo'],
          rows: [
            ['good', '**better**'],
            ['bad', '**worse**'],
            ['far', '**further / farther**'],
          ],
        },
        tip: 'Nunca combines *more* con *-er*: *more bigger* ✗ → *bigger* ✓.',
      },
      {
        title: 'Otras formas de comparar',
        points: [
          '**as + adjetivo + as** (tan… como): *She is as tall as her brother.*',
          '**not as … as** (no tan… como): *Madrid isn\'t as big as Mexico City.*',
          '**less + adjetivo + than** (menos… que): *This film is less interesting than the book.*',
          'Para intensificar: *much / a lot / a bit + comparativo*: *much cheaper, a bit taller*.',
        ],
        examples: [
          ex('Cats are more independent than dogs.', 'Los gatos son más independientes que los perros.'),
          ex('Today is much hotter than yesterday.', 'Hoy hace mucho más calor que ayer.'),
          ex('My English is better than last year.', 'Mi inglés es mejor que el año pasado.'),
        ],
      },
    ],
    vocab: vocab(`
      cheap | barato
      expensive | caro
      tall | alto (persona)
      short | bajo / corto
      fast | rápido
      slow | lento
      easy | fácil
      difficult | difícil
      dangerous | peligroso
      safe | seguro
      quiet | tranquilo / callado
      noisy | ruidoso
      modern | moderno
      comfortable | cómodo
      healthy | saludable
    `),
    practice: [
      mc('A plane is ___ than a car.', ['faster', 'more fast', 'fastest', 'more faster']),
      mc('This hotel is ___ than the other one.', ['more expensive', 'expensiver', 'most expensive', 'more expensiver']),
      mc('My cold is ___ today. I feel terrible.', ['worse', 'badder', 'more bad', 'worst']),
      mc('Elige la correcta:', ['She is as tall as me.', 'She is as taller as me.', 'She is so tall than me.', 'She is tall as than me.']),
      fill('This exercise is ___ (easy) than the last one.', 'easier'),
      fill('Mexico City is ___ (big) than Monterrey.', 'bigger'),
      fill('Your phone is ___ (good) than mine.', 'better'),
      match([
        ['hot', 'hotter'],
        ['happy', 'happier'],
        ['far', 'further'],
        ['nice', 'nicer'],
        ['comfortable', 'more comfortable'],
      ]),
      order('My brother is much taller than me.', 'Mi hermano es mucho más alto que yo.'),
      listen('The city is noisier than the village.'),
    ],
    exam: [
      mc('The weather today is ___ than yesterday.', ['better', 'more good', 'gooder', 'best']),
      mc('Russia is ___ than Mexico.', ['bigger', 'more big', 'biger', 'more bigger']),
      mc('Elige la correcta:', ['English is easier than Chinese.', 'English is more easy than Chinese.', 'English is easier that Chinese.', 'English is more easier than Chinese.']),
      mc('Elige la correcta:', ["This bag isn't as heavy as that one.", "This bag isn't as heavier as that one.", "This bag isn't so heavy than that one.", "This bag isn't heavy as that one."]),
      mc('Driving is ___ than flying.', ['more dangerous', 'dangerouser', 'most dangerous', 'more dangerouser']),
      fill('My new flat is ___ (quiet) than the old one.', 'quieter'),
      fill('Today is ___ (hot) than yesterday.', 'hotter'),
      fill('Her English is ___ (bad) than mine.', 'worse'),
      fill('He is a bit older ___ his wife.', 'than'),
      match([
        ['good', 'better'],
        ['bad', 'worse'],
        ['thin', 'thinner'],
        ['easy', 'easier'],
      ]),
      order('Trains are more comfortable than buses.', 'Los trenes son más cómodos que los autobuses.'),
      listen('This restaurant is cheaper than the other one.'),
    ],
  },
  {
    id: 'a2-superlatives',
    level: 'A2',
    title: 'Superlative adjectives',
    titleEs: 'Adjetivos superlativos',
    category: 'grammar',
    summary: 'the biggest, the most beautiful, the best… in the world',
    goal: 'Decir cuál es el más grande, el mejor o el peor de un grupo.',
    lesson: [
      {
        title: 'Cómo se forma el superlativo',
        body: 'El superlativo siempre lleva **the** delante.',
        table: {
          head: ['Adjetivo', 'Comparativo', 'Superlativo'],
          rows: [
            ['cheap', 'cheaper', '**the cheapest**'],
            ['big', 'bigger', '**the biggest**'],
            ['happy', 'happier', '**the happiest**'],
            ['beautiful', 'more beautiful', '**the most beautiful**'],
            ['good', 'better', '**the best**'],
            ['bad', 'worse', '**the worst**'],
            ['far', 'further', '**the furthest**'],
          ],
        },
      },
      {
        title: 'In y of',
        points: [
          'Con lugares y grupos se usa **in**: *the tallest building **in** the world, the best student **in** the class*.',
          'Con períodos o cantidades se usa **of**: *the best day **of** my life, the oldest **of** the three*.',
          'Con el presente perfecto: *It\'s the best film I\'ve **ever** seen.*',
        ],
        examples: [
          ex('Mount Everest is the highest mountain in the world.', 'El Everest es la montaña más alta del mundo.'),
          ex('This is the most expensive restaurant in town.', 'Este es el restaurante más caro de la ciudad.'),
          ex("Yesterday was the worst day of my life.", 'Ayer fue el peor día de mi vida.'),
        ],
        tip: 'Error común: *the most big* ✗ → *the biggest* ✓; *the more expensive of the world* ✗ → *the most expensive in the world* ✓.',
      },
      {
        title: 'The least',
        body: 'Lo contrario de *the most* es *the least* (el menos): *This is the least expensive option.*',
      },
    ],
    vocab: vocab(`
      high | alto (montaña, edificio)
      long | largo
      large | grande
      famous | famoso
      popular | popular
      crowded | lleno de gente
      polluted | contaminado
      beautiful | hermoso
      ugly | feo
      friendly | amable
      intelligent | inteligente
      ever | alguna vez | the best film I've ever seen
      the least | el menos
      in the world | del mundo
    `),
    practice: [
      mc('The Nile is ___ river in the world.', ['the longest', 'the longer', 'longest', 'the most long']),
      mc('This is ___ book I have.', ['the most interesting', 'the interestingest', 'most interesting', 'the more interesting']),
      mc('That was ___ meal of my life! It was horrible.', ['the worst', 'the baddest', 'the worse', 'the most bad']),
      mc('She is the best student ___ the class.', ['in', 'of', 'than', 'at']),
      fill('It was the ___ (happy) day of my life.', 'happiest'),
      fill('Who is the ___ (good) player in the team?', 'best'),
      fill('This is the ___ (big) room in the house.', 'biggest'),
      match([
        ['good', 'the best'],
        ['bad', 'the worst'],
        ['far', 'the furthest'],
        ['easy', 'the easiest'],
      ]),
      order('It is the most beautiful city in Mexico.', 'Es la ciudad más bonita de México.'),
      listen('This is the best pizza I have ever eaten.'),
    ],
    exam: [
      mc('Which is ___ planet in the solar system?', ['the biggest', 'the bigger', 'the most big', 'biggest of']),
      mc('He is ___ person I know.', ['the friendliest', 'the most friendliest', 'the friendlier', 'friendliest']),
      mc('Elige la correcta:', ['It is the most expensive car in the world.', 'It is the more expensive car of the world.', 'It is the expensivest car in the world.', 'It is most expensive car in the world.']),
      mc('This is the ___ expensive option. (el menos)', ['least', 'less', 'most', 'little']),
      mc('Monday is the worst day ___ the week.', ['of', 'in', 'than', 'at']),
      fill('Tokyo is one of the ___ (crowded) cities in the world.', 'most crowded'),
      fill('Summer is the ___ (hot) season.', 'hottest'),
      fill("It's the best film I've ___ seen.", 'ever'),
      fill('Of the three brothers, Pedro is the ___ (young).', 'youngest'),
      match([
        ['cheap', 'the cheapest'],
        ['happy', 'the happiest'],
        ['famous', 'the most famous'],
        ['thin', 'the thinnest'],
      ]),
      order('What is the highest mountain in the world?', '¿Cuál es la montaña más alta del mundo?'),
      listen('She is the most intelligent person in the office.'),
    ],
  },
  {
    id: 'a2-going-to',
    level: 'A2',
    title: 'Be going to: plans and predictions',
    titleEs: 'Be going to: planes y predicciones',
    category: 'grammar',
    summary: "I'm going to study, It's going to rain",
    goal: 'Hablar de tus planes e intenciones y predecir lo que es evidente.',
    lesson: [
      {
        title: 'Forma: be + going to + infinitivo',
        table: {
          head: ['', 'Forma'],
          rows: [
            ['Afirmativo', "I'm / She's / They're **going to travel**."],
            ['Negativo', "I'm not / He **isn't** / We **aren't** going to travel."],
            ['Pregunta', '**Are** you going to travel? **Is** he going to travel?'],
          ],
        },
      },
      {
        title: 'Usos',
        points: [
          '**Planes e intenciones** ya decididos: *I\'m going to learn to drive this year.*',
          '**Predicciones con evidencia** (lo vemos venir): *Look at those clouds! It\'s going to rain.*',
        ],
        examples: [
          ex("We're going to buy a new house.", 'Vamos a comprar una casa nueva.'),
          ex("What are you going to do this weekend?", '¿Qué vas a hacer este fin de semana?'),
          ex("Be careful! You're going to fall!", '¡Cuidado! ¡Te vas a caer!'),
          ex("I'm not going to eat sweets anymore.", 'Ya no voy a comer dulces.'),
        ],
        tip: 'Con el verbo *go*, se suele decir simplemente *I\'m going to the beach* en vez de *I\'m going to go to the beach* (ambas son correctas).',
      },
      {
        title: 'Expresiones de futuro',
        points: ['*tonight, tomorrow, this weekend, next week / month / year*', '*in two days, in the future, soon, one day*'],
      },
    ],
    vocab: vocab(`
      plan | plan / planear
      intend | tener la intención
      save money | ahorrar dinero
      lose weight | bajar de peso
      get fit | ponerse en forma
      learn to drive | aprender a manejar
      move house | mudarse
      get married | casarse
      look for a job | buscar trabajo
      next year | el año que viene
      soon | pronto
      one day | algún día
      resolution | propósito | My New Year's resolution is to exercise more.
    `),
    practice: [
      mc("I ___ visit my grandparents next weekend.", ["'m going to", 'going to', 'go to', 'am go to']),
      mc('Look at the sky! It ___ rain.', ["'s going to", 'goes to', 'will going to', 'is go to']),
      mc('___ you going to study tonight?', ['Are', 'Do', 'Will', 'Is']),
      mc("She ___ going to accept the job. She doesn't like it.", ["isn't", "doesn't", "won't", "aren't"]),
      fill('What ___ you going to do after class?', 'are'),
      fill("We're going ___ (move) to a bigger house.", 'to move'),
      fill('My New Year\'s ___ is to read more books.', 'resolution'),
      match([
        ['save', 'money'],
        ['lose', 'weight'],
        ['get', 'married'],
        ['look for', 'a job'],
      ]),
      order('They are going to get married in June.', 'Se van a casar en junio.'),
      listen("I'm going to learn to drive this year."),
    ],
    exam: [
      mc('He ___ start a new job next month.', ['is going to', 'are going to', 'going to', 'goes to']),
      mc('Be careful! That glass ___ fall.', ["'s going to", 'is go to', 'goes to', 'will going to']),
      mc('Elige la pregunta correcta:', ['When are you going to call her?', 'When you are going to call her?', 'When do you going to call her?', 'When are you going call her?']),
      mc("I ___ to eat fast food anymore.", ["'m not going", "don't going", "not going", "isn't going"]),
      mc('Elige la correcta:', ["We're going to the cinema tonight.", 'We going to the cinema tonight.', 'We are go to the cinema tonight.', 'We goes to the cinema tonight.']),
      fill('— Is it going to snow? — Yes, it ___.', 'is'),
      fill('I am going to ___ (save) money for a car.', 'save'),
      fill('My parents ___ going to retire next year.', 'are'),
      fill('One ___ I\'m going to visit Japan. (algún día)', 'day'),
      match([
        ['tonight', 'esta noche'],
        ['next year', 'el año que viene'],
        ['soon', 'pronto'],
        ['tomorrow', 'mañana'],
      ]),
      order('What are you going to do this weekend?', '¿Qué vas a hacer este fin de semana?'),
      listen("It's going to be a beautiful day."),
    ],
  },
];
