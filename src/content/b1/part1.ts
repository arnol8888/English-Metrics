import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part1: Unit[] = [
  {
    id: 'b1-present-tenses-stative',
    level: 'B1',
    title: 'Present simple vs continuous and stative verbs',
    titleEs: 'Presente simple vs. continuo y verbos de estado',
    category: 'grammar',
    summary: "I think vs I'm thinking; know, believe, own, seem",
    goal: 'Elegir con seguridad entre presente simple y continuo.',
    lesson: [
      {
        title: 'Repaso de usos',
        table: {
          head: ['Presente simple', 'Presente continuo'],
          rows: [
            ['Hábitos y rutinas: *I go to the gym twice a week.*', 'Acción en este momento: *I\'m going to the gym now.*'],
            ['Verdades y hechos: *Water boils at 100°C.*', 'Situaciones temporales: *I\'m living with my parents this month.*'],
            ['Situaciones permanentes: *She works in a bank.*', 'Cambios y tendencias: *Prices are going up.*'],
            ['Horarios: *The bus leaves at 9.*', 'Planes acordados: *I\'m seeing Ana tonight.*'],
          ],
        },
        body: 'Con *always* + continuo expresamos **queja** de un hábito molesto: *He\'s always leaving his socks on the floor!*',
      },
      {
        title: 'Verbos de estado (stative verbs)',
        body: 'Describen estados, no acciones, y normalmente **no se usan en continuo**.',
        points: [
          'Mente: *know, believe, understand, remember, forget, mean, think (= opinar)*',
          'Gustos: *like, love, hate, prefer, want, need*',
          'Posesión: *have (= poseer), own, belong*',
          'Sentidos y apariencia: *seem, look (= parecer), sound, taste, smell, hear, see*',
        ],
        examples: [
          ex('I know the answer.', 'Sé la respuesta. (no *I\'m knowing*)'),
          ex('This soup tastes delicious.', 'Esta sopa sabe deliciosa.'),
          ex('Who does this bag belong to?', '¿De quién es esta bolsa?'),
        ],
      },
      {
        title: 'Verbos con dos significados',
        table: {
          head: ['Estado (simple)', 'Acción (continuo)'],
          rows: [
            ['*I **think** it\'s a good idea.* (opino)', "*I'**m thinking** about my holiday.* (pienso en)"],
            ['*She **has** two cars.* (posee)', "*She'**s having** lunch.* (está comiendo)"],
            ['*This cake **tastes** sweet.*', "*The chef **is tasting** the sauce.* (está probando)"],
            ['*You **look** tired.* (pareces)', "*Why **are** you **looking** at me?* (miras)"],
            ['*I **see** what you mean.* (entiendo)', "*I'**m seeing** the doctor at 5.* (tengo cita)"],
          ],
        },
      },
    ],
    vocab: vocab(`
      belong to | pertenecer a
      own | poseer / ser dueño
      seem | parecer
      prefer | preferir
      realise | darse cuenta
      recognise | reconocer
      suppose | suponer
      deserve | merecer
      depend on | depender de
      contain | contener
      at the moment | en este momento
      these days | estos días / hoy en día
      currently | actualmente
      nowadays | hoy en día
    `),
    practice: [
      mc('I ___ what you mean.', ['understand', "'m understanding", 'am understand', 'understanding']),
      mc("Shh! The baby ___.", ["'s sleeping", 'sleeps', 'sleep', 'is sleep']),
      mc('This car ___ to my uncle.', ['belongs', 'is belonging', 'belong', 'belonging']),
      mc("He ___ always ___ his keys! It's so annoying.", ["'s / losing", 'does / lose', 'is / lose', 'has / lost']),
      fill('What are you ___ (think) about? You look worried.', 'thinking'),
      fill('This milk ___ (smell) strange. Is it old?', 'smells'),
      fill("I'm ___ (have) dinner right now. Can I call you later?", 'having'),
      match([
        ['I think', 'opino'],
        ["I'm thinking", 'estoy pensando en'],
        ['She has', 'posee'],
        ["She's having", 'está tomando / comiendo'],
      ]),
      order('More and more people are working from home.', 'Cada vez más gente trabaja desde casa.'),
      listen("I don't believe a word he says."),
    ],
    exam: [
      mc('Elige la correcta:', ['Do you remember her name?', 'Are you remembering her name?', 'Do you remembering her name?', 'Are you remember her name?']),
      mc('Prices ___ up every month at the moment.', ['are going', 'go', 'goes', 'went up']),
      mc("We ___ the doctor tomorrow at ten.", ["'re seeing", 'see', 'are see', 'seeing']),
      mc('Elige la frase INCORRECTA:', ["I'm wanting a new phone.", 'I want a new phone.', "I'm looking for a new phone.", 'I need a new phone.']),
      mc('You ___ tired. Did you sleep badly?', ['look', "'re looking", 'are look', 'looks']),
      fill('It ___ (depend) on the weather.', 'depends'),
      fill("She's ___ (stay) with friends until she finds a flat.", 'staying'),
      fill('Water ___ (freeze) at 0°C.', 'freezes'),
      fill('This box ___ (contain) old photos.', 'contains'),
      match([
        ['own', 'poseer'],
        ['seem', 'parecer'],
        ['realise', 'darse cuenta'],
        ['deserve', 'merecer'],
      ]),
      order('Who does this umbrella belong to?', '¿De quién es este paraguas?'),
      listen('The soup tastes a bit too salty.'),
    ],
  },
  {
    id: 'b1-narrative-tenses',
    level: 'B1',
    title: 'Narrative tenses and the past perfect',
    titleEs: 'Tiempos narrativos y el pasado perfecto',
    category: 'grammar',
    summary: 'When I arrived, the train had left',
    goal: 'Contar historias ordenando bien los hechos en el pasado.',
    lesson: [
      {
        title: 'Los tres tiempos narrativos',
        table: {
          head: ['Tiempo', 'Función', 'Ejemplo'],
          rows: [
            ['Pasado simple', 'acciones principales en orden', 'I **got up**, **had** a coffee and **left**.'],
            ['Pasado continuo', 'escena / acción en progreso', 'It **was raining** and people **were running**.'],
            ['Pasado perfecto', 'acción **anterior** a otra pasada', 'When I got to the station, the train **had left**.'],
          ],
        },
      },
      {
        title: 'Pasado perfecto: had + participio',
        body: 'Usamos el pasado perfecto para "retroceder" a un momento anterior dentro de una historia en pasado.',
        examples: [
          ex("I didn't recognise him because he had grown a beard.", 'No lo reconocí porque se había dejado barba.'),
          ex("She was nervous because she had never flown before.", 'Estaba nerviosa porque nunca había volado.'),
          ex('By the time we arrived, the film had started.', 'Para cuando llegamos, la película ya había empezado.'),
        ],
        tip: 'Compara: *When I arrived, she **left*** (se fue cuando llegué) vs. *When I arrived, she **had left*** (ya se había ido antes).',
      },
      {
        title: 'Conectores para narrar',
        points: [
          '*At first, Then, After that, Finally, In the end* (al final)',
          '*Suddenly, Luckily, Unfortunately, Meanwhile* (mientras tanto)',
          '*by the time* (para cuando), *as soon as*, *after*, *before*',
        ],
      },
    ],
    vocab: vocab(`
      by the time | para cuando
      in the end | al final
      at first | al principio
      meanwhile | mientras tanto
      luckily | por suerte
      unfortunately | desafortunadamente
      realise | darse cuenta
      manage to | lograr
      grow a beard | dejarse la barba
      run out of | quedarse sin
      turn up | aparecer / presentarse
      set off | ponerse en camino
      be about to | estar a punto de
    `),
    practice: [
      mc('When we got to the cinema, the film ___.', ['had already started', 'already starts', 'has already started', 'was already start']),
      mc("I ___ my keys, so I couldn't get in.", ['had lost', 'have lost', 'was losing', 'lose']),
      mc('While I ___ dinner, the lights went out.', ['was cooking', 'had cooked', 'cooked', 'have cooked']),
      mc('She was tired because she ___ all night.', ["hadn't slept", "didn't slept", "wasn't sleep", "hasn't slept"]),
      fill('By the ___ the police arrived, the thieves had escaped.', 'time'),
      fill('He ___ (never / see) the sea before that trip.', 'had never seen'),
      fill("At ___ I didn't like the city, but now I love it.", 'first'),
      match([
        ['meanwhile', 'mientras tanto'],
        ['luckily', 'por suerte'],
        ['in the end', 'al final'],
        ['by the time', 'para cuando'],
      ]),
      order('I realised I had left my wallet at home.', 'Me di cuenta de que había dejado mi cartera en casa.'),
      listen('By the time we arrived, everyone had gone home.'),
    ],
    exam: [
      mc("When I arrived at the party, Ana ___ home. I didn't see her.", ['had gone', 'went', 'was going', 'has gone']),
      mc('We ___ along the beach when we saw a dolphin.', ['were walking', 'had walked', 'walked along', 'have walked']),
      mc('Elige la correcta:', ["I didn't know her because we hadn't met before.", "I didn't know her because we didn't met before.", "I hadn't know her because we haven't met before.", "I didn't knew her because we hadn't meet before."]),
      mc('Unfortunately, we ___ petrol in the middle of the desert.', ['ran out of', 'ran out', 'run out of', 'had run of']),
      mc('He was about ___ when the phone rang.', ['to leave', 'leaving', 'leave', 'left']),
      fill('After she ___ (finish) her homework, she went out.', 'had finished'),
      fill('We set ___ early to avoid the traffic.', 'off'),
      fill('I finally ___ to fix the computer. (logré)', 'managed'),
      fill('Our guests ___ up two hours late! (aparecieron)', 'turned'),
      match([
        ['set off', 'ponerse en camino'],
        ['run out of', 'quedarse sin'],
        ['turn up', 'aparecer'],
        ['manage to', 'lograr'],
      ]),
      order('The train had already left when we got to the station.', 'El tren ya se había ido cuando llegamos a la estación.'),
      listen("She couldn't pay because she had forgotten her purse."),
    ],
  },
  {
    id: 'b1-used-to',
    level: 'B1',
    title: 'Used to and would for past habits',
    titleEs: 'Used to y would para hábitos del pasado',
    category: 'grammar',
    summary: "I used to live in…, I didn't use to…, Did you use to…?",
    goal: 'Hablar de cómo eran las cosas antes y cómo han cambiado.',
    lesson: [
      {
        title: 'used to + infinitivo',
        body: 'Expresa **hábitos o estados del pasado que ya no son ciertos**. Equivale a "solía" o al pretérito imperfecto.',
        table: {
          head: ['', 'Forma'],
          rows: [
            ['Afirmativo', 'I **used to** play football every day.'],
            ['Negativo', "I **didn't use to** like vegetables."],
            ['Pregunta', '**Did** you **use to** have long hair?'],
          ],
        },
        tip: 'En negativas y preguntas se escribe **use to** (sin d), porque *did* ya marca el pasado.',
      },
      {
        title: 'would para hábitos',
        body: '**would** también describe acciones repetidas en el pasado (muy común al recordar), pero **no** sirve para estados.',
        examples: [
          ex('Every summer we would go to the beach.', 'Cada verano íbamos a la playa.'),
          ex('I used to have a dog. (no *I would have a dog*)', 'Tenía un perro.'),
        ],
      },
      {
        title: 'No confundir',
        points: [
          'Para una sola acción pasada se usa pasado simple: *I went to Paris in 2018* (no *I used to go*).',
          'Para hábitos presentes se usa **usually**: *I usually get up at 7* (no *I use to get up*).',
          '*be used to + -ing* (estar acostumbrado) es otra estructura que verás en B2.',
        ],
      },
    ],
    vocab: vocab(`
      childhood | infancia
      grow up | crecer (criarse)
      be shy | ser tímido
      naughty | travieso
      strict | estricto
      neighbourhood | vecindario / colonia
      cartoons | caricaturas
      hide and seek | escondidas
      pocket money | domingo (dinero semanal)
      primary school | primaria
      secondary school | secundaria
      anymore | ya no | I don't play anymore.
      change | cambiar
    `),
    practice: [
      mc('I ___ live in Guadalajara, but now I live in Monterrey.', ['used to', 'use to', 'was used to', 'usually']),
      mc("She didn't ___ like coffee, but now she loves it.", ['use to', 'used to', 'using to', 'uses to']),
      mc('___ you use to play video games?', ['Did', 'Do', 'Were', 'Used']),
      mc('Elige la correcta:', ['I usually go to bed at 11.', 'I use to go to bed at 11.', 'I used to going to bed at 11.', 'I am use to go to bed at 11.']),
      fill('When I was a child, I used to ___ (watch) cartoons every morning.', 'watch'),
      fill("My grandmother ___ tell us stories every night. (would / used to)", ['would', 'used to']),
      fill("I don't smoke ___. I stopped two years ago. (ya no)", 'anymore'),
      match([
        ['childhood', 'infancia'],
        ['naughty', 'travieso'],
        ['strict', 'estricto'],
        ['pocket money', 'domingo / dinero semanal'],
      ]),
      order('Did you use to have long hair?', '¿Tenías el pelo largo antes?'),
      listen('We used to play hide and seek in the street.'),
    ],
    exam: [
      mc("He ___ be very shy, but now he's very confident.", ['used to', 'would', 'use to', 'was used']),
      mc('Elige la INCORRECTA:', ['We would have a big house.', 'We used to have a big house.', 'We would play in the garden.', 'We used to play in the garden.']),
      mc("I ___ to London once, in 2019.", ['went', 'used to go', 'would go', 'use to go']),
      mc("Where did you ___ go on holiday when you were little?", ['use to', 'used to', 'using to', 'uses to']),
      mc("My teachers ___ very strict.", ['used to be', 'would be', 'use to be', 'were used be']),
      fill("I didn't ___ to eat vegetables, but now I'm vegetarian.", 'use'),
      fill('I grew ___ in a small town near the mountains.', 'up'),
      fill('My parents used ___ (give) me pocket money every Sunday.', 'to give'),
      fill('This ___ used to be very quiet. Now there are lots of shops. (vecindario)', 'neighbourhood'),
      match([
        ['used to', 'solía (hábito o estado)'],
        ['would', 'solía (solo acciones repetidas)'],
        ['usually', 'normalmente (presente)'],
        ['anymore', 'ya no'],
      ]),
      order('We used to go to the beach every summer.', 'Íbamos a la playa cada verano.'),
      listen("There didn't use to be so much traffic here."),
    ],
  },
  {
    id: 'b1-present-perfect-continuous',
    level: 'B1',
    title: 'Present perfect simple and continuous with for / since',
    titleEs: 'Presente perfecto simple y continuo con for / since',
    category: 'grammar',
    summary: "I've been waiting for an hour; How long have you…?",
    goal: 'Hablar de acciones que empezaron en el pasado y siguen ahora.',
    lesson: [
      {
        title: 'for y since',
        points: [
          '**for** + período de tiempo: *for two years, for ages, for a long time*',
          '**since** + punto de inicio: *since 2015, since Monday, since I was a child*',
          '*How long have you…?* = ¿Cuánto tiempo llevas…?',
        ],
        examples: [
          ex("I've lived here for ten years.", 'Llevo diez años viviendo aquí.'),
          ex("We've known each other since school.", 'Nos conocemos desde la escuela.'),
        ],
        tip: 'En español: "**llevo** dos horas esperando" o "espero **desde hace** dos horas". En inglés nunca presente simple: *I wait for two hours* ✗ → *I\'ve been waiting for two hours* ✓.',
      },
      {
        title: 'Presente perfecto continuo: have been + -ing',
        body: 'Pone énfasis en la **duración** o en una actividad que acaba de terminar con resultados visibles.',
        examples: [
          ex("I've been studying English since March.", 'Estudio inglés desde marzo.'),
          ex("You're wet! — Yes, I've been running.", '¡Estás mojado! — Sí, estuve corriendo.'),
          ex('How long have you been waiting?', '¿Cuánto tiempo llevas esperando?'),
        ],
      },
      {
        title: 'Simple vs. continuo',
        table: {
          head: ['Presente perfecto simple', 'Presente perfecto continuo'],
          rows: [
            ['Resultado / cantidad: *I\'ve written three emails.*', 'Actividad / duración: *I\'ve been writing emails all morning.*'],
            ['Verbos de estado: *I\'ve known her for years.*', '(no se usa con verbos de estado)'],
            ['Situación permanente: *He\'s worked here for 20 years.*', 'Situación temporal: *He\'s been working here since May.*'],
          ],
        },
      },
    ],
    vocab: vocab(`
      for ages | desde hace siglos
      since | desde
      How long…? | ¿Cuánto tiempo…?
      lately | últimamente
      recently | recientemente
      all day | todo el día
      so far | hasta ahora
      queue | hacer fila / fila
      wait | esperar
      practise | practicar
      exhausted | agotado
      out of breath | sin aliento
      sweaty | sudado
    `),
    practice: [
      mc("I've lived in this house ___ 2010.", ['since', 'for', 'from', 'during']),
      mc("We've been waiting ___ an hour.", ['for', 'since', 'during', 'from']),
      mc('How long ___ you been learning English?', ['have', 'are', 'do', 'did']),
      mc("I've ___ her since we were children.", ['known', 'been knowing', 'knew', 'know']),
      fill("Your eyes are red. Have you been ___ (cry)?", 'crying'),
      fill("I've read four chapters so ___.", 'far'),
      fill("I haven't seen him ___ ages.", 'for'),
      match([
        ['for two weeks', 'durante dos semanas'],
        ['since last Christmas', 'desde la Navidad pasada'],
        ['for a long time', 'desde hace mucho tiempo'],
        ['since I was born', 'desde que nací'],
      ]),
      order('How long have you been working here?', '¿Cuánto tiempo llevas trabajando aquí?'),
      listen("I've been feeling tired lately."),
    ],
    exam: [
      mc('Elige la correcta:', ["I've been studying for three hours.", 'I study since three hours.', "I'm studying for three hours.", 'I have study for three hours.']),
      mc("She's ___ three cups of coffee this morning.", ['had', 'been having', 'having', 'have']),
      mc("They've been married ___ 1998.", ['since', 'for', 'from', 'ago']),
      mc("Why are you so out of breath? — I ___.", ["'ve been running", 'run', "'ve run three", 'was run']),
      mc('Elige la correcta:', ['How long have you had your car?', 'How long have you been having your car?', 'How long do you have your car?', 'How long you have had your car?']),
      fill("It's been raining ___ this morning.", 'since'),
      fill("I've ___ (paint) the kitchen all day. I'm exhausted.", 'been painting'),
      fill("We've ___ (know) each other for twenty years.", 'known'),
      fill("Have you been to the gym ___? (últimamente)", ['lately', 'recently']),
      match([
        ['so far', 'hasta ahora'],
        ['lately', 'últimamente'],
        ['for ages', 'desde hace mucho'],
        ['exhausted', 'agotado'],
      ]),
      order("I've been looking for a new job since January.", 'Busco un trabajo nuevo desde enero.'),
      listen('How long have you been waiting for the bus?'),
    ],
  },
  {
    id: 'b1-future-forms',
    level: 'B1',
    title: 'Future forms: will, going to, present continuous, might',
    titleEs: 'Formas de futuro: will, going to, presente continuo, might',
    category: 'grammar',
    summary: "plans, arrangements, predictions, possibility; I might / may",
    goal: 'Elegir la forma de futuro adecuada según el grado de certeza y planificación.',
    lesson: [
      {
        title: 'Resumen de formas',
        table: {
          head: ['Forma', 'Uso', 'Ejemplo'],
          rows: [
            ['presente continuo', 'cita / plan acordado', "I'm meeting the client at 3."],
            ['going to', 'intención / evidencia', "I'm going to look for a new job."],
            ['will', 'decisión ahora, predicción, promesa', "I'll text you when I arrive."],
            ['presente simple', 'horarios', 'The conference starts on Monday.'],
            ['might / may', 'posibilidad (quizás)', 'I might go to the party.'],
          ],
        },
      },
      {
        title: 'Grados de probabilidad',
        points: [
          "*will definitely* / *definitely won't* (seguro)",
          '*will probably* / *probably won\'t* (probable)',
          '*may / might* / *may not / might not* (posible)',
        ],
        examples: [
          ex("I'll definitely be there.", 'Seguro que estaré ahí.'),
          ex("She probably won't come.", 'Probablemente no venga.'),
          ex('It might rain later, so take an umbrella.', 'Puede que llueva más tarde; lleva paraguas.'),
        ],
        tip: 'Posición: *will probably* pero *probably won\'t*. Y *might* nunca lleva *to*: *I might **go*** ✓.',
      },
      {
        title: 'Futuro con when / before / after',
        body: 'Recuerda: después de *when, as soon as, before, after, until* usamos **presente**: *I\'ll tell you when I **know** more.*',
      },
    ],
    vocab: vocab(`
      definitely | definitivamente
      probably | probablemente
      might | podría (quizás)
      likely | probable | It's likely to rain.
      unlikely | poco probable
      arrange | organizar / acordar
      appointment | cita (médico, trabajo)
      deadline | fecha límite
      intend | tener la intención
      predict | predecir
      in the long run | a largo plazo
      sooner or later | tarde o temprano
      by Friday | para el viernes
    `),
    practice: [
      mc("I ___ my grandparents this Sunday. We've arranged it.", ["'m visiting", "'ll visit", 'visit', 'might visiting']),
      mc("I'm not sure. I ___ go to the concert.", ['might', 'will definitely', "'m going", 'might to']),
      mc('The plane ___ at 6:40 tomorrow morning.', ['leaves', 'is leaving to', 'will leaving', 'leave']),
      mc("Look at those clouds. It ___ storm.", ["'s going to", "'ll might", 'storms', 'might to']),
      fill("She'll ___ be late. She always is. (probablemente)", 'probably'),
      fill("Sorry, I ___ have time to help you today. (puede que no)", ['might not', "mightn't", 'may not']),
      fill('Sooner or ___ you will have to tell her the truth.', 'later'),
      match([
        ["I'm meeting him at 5.", 'plan acordado'],
        ['It might snow.', 'posibilidad'],
        ["I'll get it!", 'decisión en el momento'],
        ['The class starts at 8.', 'horario'],
      ]),
      order('I will probably stay at home tonight.', 'Probablemente me quede en casa esta noche.'),
      listen("We might not have enough time."),
    ],
    exam: [
      mc('Elige la correcta:', ["He probably won't pass.", "He won't probably pass.", 'He probably not will pass.', "He will probably not to pass."]),
      mc("— The printer isn't working. — Don't worry, I ___ a look at it.", ["'ll have", "'m having", 'have', 'might to have']),
      mc("I ___ dinner with my boss tomorrow. It's in my diary.", ["'m having", "'ll have maybe", 'might have to', 'have had']),
      mc('It\'s ___ that he will come. He\'s very busy. (poco probable)', ['unlikely', 'likely', 'definitely', 'probable']),
      mc("I'll call you as soon as I ___ the results.", ['get', "'ll get", 'will get', 'got']),
      fill('I have a doctor\'s ___ at 4 p.m. (cita)', 'appointment'),
      fill('The ___ for the project is next Friday. (fecha límite)', 'deadline'),
      fill("We may ___ (go) to Spain next summer, but we haven't decided.", 'go'),
      fill("I'll ___ be there. I promise! (definitivamente)", 'definitely'),
      match([
        ['likely', 'probable'],
        ['unlikely', 'poco probable'],
        ['arrange', 'acordar / organizar'],
        ['in the long run', 'a largo plazo'],
      ]),
      order('What are you doing after work tomorrow?', '¿Qué vas a hacer mañana después del trabajo?'),
      listen("It's likely to be sunny this weekend."),
    ],
  },
];
