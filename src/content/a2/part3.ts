import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part3: Unit[] = [
  {
    id: 'a2-have-to-must',
    level: 'A2',
    title: "Have to, must, don't have to, mustn't",
    titleEs: "Obligación: have to, must, don't have to, mustn't",
    category: 'grammar',
    summary: 'Obligation, prohibition and lack of obligation; rules and signs',
    goal: 'Hablar de reglas, obligaciones y prohibiciones.',
    lesson: [
      {
        title: 'Obligación: have to y must',
        points: [
          '**have to / has to**: obligación externa (reglas, leyes, trabajo): *I have to wear a uniform at work.*',
          '**must**: obligación que siente quien habla, o reglas escritas: *I must call my mum. Passengers must wear seatbelts.*',
          'Pasado de ambos: **had to**: *I had to work late yesterday.*',
        ],
      },
      {
        title: "La gran diferencia: mustn't ≠ don't have to",
        table: {
          head: ['Forma', 'Significado', 'Ejemplo'],
          rows: [
            ["mustn't", 'está prohibido', "You **mustn't** smoke here."],
            ["don't / doesn't have to", 'no es necesario (opcional)', "You **don't have to** come. It's optional."],
          ],
        },
        tip: "Error clásico: *You mustn't pay* significa \"tienes prohibido pagar\". Para \"no tienes que pagar\" di *You **don't have to** pay*.",
      },
      {
        title: 'Preguntas',
        body: 'Con *have to* se usa do/does: ***Do** you **have to** work on Saturdays?* — *Yes, I do.* / ***Did** you **have to** wait?*',
        examples: [
          ex('Does she have to get up early?', '¿Ella tiene que levantarse temprano?'),
          ex("We don't have to wear a tie.", 'No tenemos que usar corbata.'),
          ex('You must be 18 to vote.', 'Tienes que tener 18 años para votar.'),
        ],
      },
    ],
    vocab: vocab(`
      rule | regla
      law | ley
      allowed | permitido | Dogs are not allowed.
      forbidden | prohibido
      uniform | uniforme
      seatbelt | cinturón de seguridad
      helmet | casco
      wear | usar (ropa) / llevar puesto
      fine | multa
      sign | letrero / señal
      on time | a tiempo / puntual
      optional | opcional
      compulsory | obligatorio
    `),
    practice: [
      mc('In Mexico you ___ drive on the right.', ['have to', "don't have to", 'has to', 'must to']),
      mc("You ___ use your phone during the exam. It's forbidden.", ["mustn't", "don't have to", "doesn't have to", 'must']),
      mc("Tomorrow is Sunday. I ___ get up early.", ["don't have to", "mustn't", "haven't to", "don't must"]),
      mc('Yesterday I ___ wait two hours for the bus.', ['had to', 'must', 'have to', 'musted']),
      fill('___ you have to wear a uniform at school?', 'Do'),
      fill('She ___ to work on Saturdays. It\'s part of her job.', 'has'),
      fill('Motorcyclists must wear a ___. (casco)', 'helmet'),
      match([
        ["mustn't", 'está prohibido'],
        ["don't have to", 'no es necesario'],
        ['must', 'es necesario / regla'],
        ['had to', 'tuve que'],
      ]),
      order('You must wear a seatbelt in the car.', 'Debes usar cinturón de seguridad en el coche.'),
      listen("You don't have to pay. It's free."),
    ],
    exam: [
      mc('The museum is free. You ___ buy a ticket.', ["don't have to", "mustn't", 'must', 'have to']),
      mc('Be quiet! You ___ talk in the library.', ["mustn't", "don't have to", "doesn't have to", 'have to']),
      mc('Elige la pregunta correcta:', ['Does he have to travel a lot?', 'Has he to travel a lot?', 'Does he has to travel a lot?', 'Must he to travel a lot?']),
      mc('My father ___ take medicine every day.', ['has to', 'have to', 'must to', 'haves to']),
      mc('I was late, so I ___ take a taxi.', ['had to', 'must', 'have to', 'mustn\'t']),
      fill('Children ___ (no tienen que) pay on the bus. It\'s free for them.', ["don't have to", 'do not have to']),
      fill('If you park here you get a ___. (multa)', 'fine'),
      fill('In some schools uniforms are ___. (obligatorio)', 'compulsory'),
      fill('You ___ touch that! It\'s dangerous! (prohibido)', ["mustn't", 'must not']),
      match([
        ['allowed', 'permitido'],
        ['forbidden', 'prohibido'],
        ['optional', 'opcional'],
        ['law', 'ley'],
      ]),
      order('Did you have to work last weekend?', '¿Tuviste que trabajar el fin de semana pasado?'),
      listen('Dogs are not allowed in the restaurant.'),
    ],
  },
  {
    id: 'a2-should-health',
    level: 'A2',
    title: 'Should for advice + health and the body',
    titleEs: 'Should para consejos + salud y el cuerpo',
    category: 'vocabulary',
    summary: "You should see a doctor; I've got a headache",
    goal: 'Describir síntomas y dar consejos.',
    lesson: [
      {
        title: 'Should / shouldn\'t',
        body: '**should + infinitivo** sirve para dar consejos u opiniones. Es igual para todas las personas.',
        examples: [
          ex('You should drink more water.', 'Deberías tomar más agua.'),
          ex("He shouldn't eat so much sugar.", 'Él no debería comer tanta azúcar.'),
          ex('Should I call a doctor?', '¿Debería llamar a un médico?'),
          ex('I think you should rest.', 'Creo que deberías descansar.'),
        ],
        tip: 'Nunca *should to*: *You should **go*** ✓, *You should to go* ✗.',
      },
      {
        title: 'Síntomas',
        table: {
          head: ['Inglés', 'Español'],
          rows: [
            ["I've got a headache / stomachache / toothache / backache", 'Me duele la cabeza / el estómago / una muela / la espalda'],
            ["I've got a sore throat", 'Me duele la garganta'],
            ["I've got a cold / a cough / a temperature", 'Tengo un resfriado / tos / fiebre'],
            ['I feel sick / dizzy / tired', 'Tengo náuseas / estoy mareado / cansado'],
            ['My leg hurts', 'Me duele la pierna'],
          ],
        },
      },
      {
        title: 'En la consulta',
        examples: [
          ex("What's the matter? / What's wrong?", '¿Qué le pasa?'),
          ex('How long have you felt like this?', '¿Desde cuándo se siente así?'),
          ex('Take this medicine three times a day.', 'Tome esta medicina tres veces al día.'),
          ex('I hope you feel better soon!', '¡Que te mejores pronto!'),
        ],
      },
    ],
    vocab: vocab(`
      head | cabeza
      throat | garganta
      stomach | estómago
      back | espalda
      knee | rodilla
      ankle | tobillo
      headache | dolor de cabeza
      sore throat | dolor de garganta
      cough | tos
      cold | resfriado
      temperature / fever | fiebre
      dizzy | mareado
      medicine | medicina
      prescription | receta médica
      rest | descansar
      pharmacy | farmacia
    `),
    practice: [
      mc("You've got a cold. You ___ stay in bed.", ['should', 'should to', 'shoulds', 'must to']),
      mc("You ___ eat so much fast food. It's bad for you.", ["shouldn't", "should", "don't should", 'not should']),
      mc("I've got a ___. My head hurts.", ['headache', 'sore throat', 'backache', 'cough']),
      mc("What's the ___? — I feel sick.", ['matter', 'problem with', 'wrong with', 'mind']),
      fill('___ I take an aspirin?', 'Should'),
      fill("I can't speak. I've got a sore ___.", 'throat'),
      fill('I hope you feel ___ soon!', 'better'),
      match([
        ['knee', 'rodilla'],
        ['ankle', 'tobillo'],
        ['back', 'espalda'],
        ['stomach', 'estómago'],
        ['throat', 'garganta'],
      ]),
      order('I think you should see a doctor.', 'Creo que deberías ver a un médico.'),
      listen("I've got a temperature and a bad cough."),
    ],
    exam: [
      mc("My tooth hurts. I've got ___.", ['toothache', 'a headache', 'a sore tooth throat', 'a cough']),
      mc('Elige la correcta:', ['You should go to bed early.', 'You should to go to bed early.', 'You should going to bed early.', 'You shoulds go to bed early.']),
      mc('I feel ___. Everything is turning around.', ['dizzy', 'sore', 'cough', 'ankle']),
      mc('The doctor gave me a ___ for antibiotics.', ['prescription', 'pharmacy', 'temperature', 'rest']),
      mc("He ___ drive. He's very tired.", ["shouldn't", "should", "shouldn't to", "doesn't should"]),
      fill('You ___ (no deberías) work so hard.', ["shouldn't", 'should not']),
      fill('My leg ___. I fell off my bike. (duele)', 'hurts'),
      fill('Take this ___ twice a day. (medicina)', 'medicine'),
      fill('What should I ___ (do)?', 'do'),
      match([
        ['cough', 'tos'],
        ['fever', 'fiebre'],
        ['pharmacy', 'farmacia'],
        ['rest', 'descansar'],
      ]),
      order("You shouldn't carry heavy bags.", 'No deberías cargar bolsas pesadas.'),
      listen('You should drink a lot of water and rest.'),
    ],
  },
  {
    id: 'a2-adverbs',
    level: 'A2',
    title: 'Adverbs of manner and modifiers',
    titleEs: 'Adverbios de modo y modificadores',
    category: 'grammar',
    summary: 'quickly, well, hard; very, really, quite, a bit',
    goal: 'Describir cómo se hacen las cosas y matizar adjetivos.',
    lesson: [
      {
        title: 'Adjetivo vs. adverbio',
        body: 'El **adjetivo** describe un sustantivo (*a **slow** driver*). El **adverbio** describe un verbo (*he drives **slowly***). Muchos adverbios = adjetivo + **-ly** (como -mente en español).',
        table: {
          head: ['Adjetivo', 'Adverbio'],
          rows: [
            ['quick', 'quickly'],
            ['careful', 'carefully'],
            ['easy', 'easily'],
            ['happy', 'happily'],
            ['good', '**well** (irregular)'],
            ['fast', '**fast** (igual)'],
            ['hard', '**hard** (igual; *hardly* = apenas)'],
            ['late / early', '**late / early** (igual)'],
          ],
        },
      },
      {
        title: 'Posición',
        body: 'El adverbio de modo va normalmente **después del verbo o del objeto**: *She speaks English **well*** (no *She speaks well English*).',
        examples: [
          ex('Please drive carefully.', 'Por favor maneja con cuidado.'),
          ex('He works very hard.', 'Él trabaja muy duro.'),
          ex('I can hardly hear you.', 'Apenas te oigo.'),
        ],
      },
      {
        title: 'Modificadores',
        points: [
          '**a bit / a little** (un poco) < **quite** (bastante) < **very / really** (muy) < **extremely** (extremadamente)',
          '*It\'s a bit cold. The film was quite good. She\'s really nice.*',
          'Con adjetivos extremos (*amazing, terrible, freezing*) se usa **absolutely / really**, no *very*: *absolutely amazing*.',
        ],
        tip: '*a bit* suele ir con cosas negativas: *a bit expensive, a bit tired*.',
      },
    ],
    vocab: vocab(`
      quickly | rápidamente
      slowly | lentamente
      carefully | con cuidado
      carelessly | descuidadamente
      quietly | en silencio / bajito
      loudly | en voz alta / fuerte
      well | bien
      badly | mal
      hard | duro / mucho
      hardly | apenas
      fluently | con fluidez
      quite | bastante
      extremely | extremadamente
      absolutely | absolutamente
    `),
    practice: [
      mc('She speaks Spanish very ___.', ['well', 'good', 'goodly', 'best']),
      mc('Please drive ___. The road is wet.', ['carefully', 'careful', 'care', 'carefuly']),
      mc('He works very ___. He never stops.', ['hard', 'hardly', 'hards', 'hardy']),
      mc('Elige la correcta:', ['She plays the piano beautifully.', 'She plays beautifully the piano.', 'She beautiful plays the piano.', 'She plays the piano beautiful.']),
      fill('The children played ___ (happy) in the garden.', 'happily'),
      fill('Speak ___ (quiet). The baby is sleeping.', 'quietly'),
      fill('The film was absolutely ___. I loved it! (increíble)', 'amazing'),
      match([
        ['easy', 'easily'],
        ['good', 'well'],
        ['fast', 'fast'],
        ['bad', 'badly'],
      ]),
      order('He speaks English very fluently.', 'Él habla inglés con mucha fluidez.'),
      listen("It's a bit cold today, isn't it?"),
    ],
    exam: [
      mc('You did the exam really ___!', ['well', 'good', 'goodly', 'nice']),
      mc("I can ___ see. It's very dark. (apenas)", ['hardly', 'hard', 'hardy', 'hardely']),
      mc('He is a ___ driver. He drives too fast.', ['dangerous', 'dangerously', 'danger', 'dangerousy']),
      mc('The weather was ___ freezing!', ['absolutely', 'very', 'a bit', 'quite a']),
      mc('Elige la correcta:', ['I always arrive late.', 'I always arrive lately.', 'I arrive always lately.', 'I lately always arrive.']),
      fill('He answered the question ___ (easy).', 'easily'),
      fill('The team played very ___ (bad) yesterday.', 'badly'),
      fill('This book is ___ interesting. Not great, but OK. (bastante)', 'quite'),
      fill('Don\'t shout! Why are you talking so ___ (loud)?', 'loudly'),
      match([
        ['quickly', 'rápidamente'],
        ['carefully', 'con cuidado'],
        ['slowly', 'lentamente'],
        ['quietly', 'en silencio'],
      ]),
      order('She did her homework very carefully.', 'Hizo su tarea con mucho cuidado.'),
      listen('Could you speak more slowly, please?'),
    ],
  },
  {
    id: 'a2-verb-patterns',
    level: 'A2',
    title: 'Verb patterns: want to, enjoy -ing, would like to',
    titleEs: 'Patrones verbales: want to, enjoy -ing, would like to',
    category: 'grammar',
    summary: 'verb + to infinitive, verb + -ing, would like vs like',
    goal: 'Combinar dos verbos correctamente.',
    lesson: [
      {
        title: 'Verbo + to + infinitivo',
        body: 'Después de estos verbos va **to + infinitivo**: *want, need, hope, decide, plan, learn, would like, try, forget, promise, agree, offer*.',
        examples: [
          ex('I want to travel.', 'Quiero viajar.'),
          ex('She decided to stay at home.', 'Decidió quedarse en casa.'),
          ex("Don't forget to call me.", 'No olvides llamarme.'),
        ],
      },
      {
        title: 'Verbo + -ing',
        body: 'Después de estos verbos va el **gerundio (-ing)**: *enjoy, like, love, hate, don\'t mind, finish, stop, keep, practise, spend time*. También después de **preposiciones**: *good at singing, interested in learning*.',
        examples: [
          ex('I enjoy cooking.', 'Disfruto cocinar.'),
          ex("He doesn't mind waiting.", 'A él no le importa esperar.'),
          ex('Have you finished eating?', '¿Ya terminaste de comer?'),
          ex("I'm good at drawing.", 'Soy bueno para dibujar.'),
        ],
      },
      {
        title: 'like vs. would like',
        table: {
          head: ['', 'Significado', 'Ejemplo'],
          rows: [
            ['like + -ing', 'me gusta (en general)', 'I **like swimming**.'],
            ['would like + to', 'me gustaría / quiero (ahora o en el futuro)', "I**'d like to swim** today."],
          ],
        },
        tip: '*I\'d like* es la forma educada de pedir: *I\'d like a coffee, please.*',
      },
    ],
    vocab: vocab(`
      enjoy | disfrutar
      hate | odiar
      don't mind | no me importa
      decide | decidir
      hope | esperar (con deseo)
      plan | planear
      learn | aprender
      forget | olvidar
      promise | prometer
      practise | practicar
      keep | seguir (haciendo algo) | Keep trying!
      be good at | ser bueno para
      be interested in | estar interesado en
    `),
    practice: [
      mc('I enjoy ___ to music.', ['listening', 'to listen', 'listen', 'listened']),
      mc('We decided ___ a new car.', ['to buy', 'buying', 'buy', 'bought']),
      mc("I'd like ___ to Japan one day.", ['to go', 'going', 'go', 'went']),
      mc("She's good at ___.", ['dancing', 'to dance', 'dance', 'danced']),
      fill("Don't forget ___ (lock) the door.", 'to lock'),
      fill('He finished ___ (write) the report at midnight.', 'writing'),
      fill("I don't ___ waiting. Take your time. (no me importa)", 'mind'),
      match([
        ['want', 'to + infinitivo'],
        ['enjoy', '-ing'],
        ['would like', 'to + infinitivo (me gustaría)'],
        ['interested in', '-ing (después de preposición)'],
      ]),
      order('I hope to see you again soon.', 'Espero verte pronto otra vez.'),
      listen('She keeps asking me the same question.'),
    ],
    exam: [
      mc('They need ___ more money.', ['to save', 'saving', 'save', 'saved']),
      mc('He hates ___ up early.', ['getting', 'get', 'got', 'gets']),
      mc("I'm interested in ___ Italian.", ['learning', 'to learn', 'learn', 'learned']),
      mc('Elige la correcta para pedir:', ["I'd like a glass of water, please.", 'I like a glass of water, please.', 'I would like to a glass of water.', 'I liking a glass of water, please.']),
      mc('She promised ___ me with my homework.', ['to help', 'helping', 'help', 'helped']),
      fill('Keep ___ (practise)! You\'re getting better.', 'practising'),
      fill('We plan ___ (visit) our cousins in December.', 'to visit'),
      fill('Have you stopped ___ (smoke)?', 'smoking'),
      fill('I ___ like to speak to the manager, please.', 'would'),
      match([
        ['hope', 'esperar'],
        ['decide', 'decidir'],
        ["don't mind", 'no importar'],
        ['keep', 'seguir haciendo'],
      ]),
      order('I really enjoy spending time with my family.', 'Disfruto mucho pasar tiempo con mi familia.'),
      listen("We've decided to move to the coast."),
    ],
  },
  {
    id: 'a2-first-conditional',
    level: 'A2',
    title: 'First conditional and time clauses',
    titleEs: 'Primer condicional y oraciones de tiempo',
    category: 'grammar',
    summary: "If it rains, we'll stay home; when / as soon as / unless",
    goal: 'Hablar de situaciones futuras posibles y sus consecuencias.',
    lesson: [
      {
        title: 'Forma',
        body: '**If + presente simple, will + infinitivo**. Las dos partes pueden ir en cualquier orden (con coma si *if* va primero).',
        examples: [
          ex("If it rains, we'll stay at home.", 'Si llueve, nos quedaremos en casa.'),
          ex("You'll pass the exam if you study.", 'Aprobarás el examen si estudias.'),
          ex("If I don't feel better, I won't go to work.", 'Si no me siento mejor, no iré a trabajar.'),
        ],
        tip: 'Después de *if* **nunca** va *will*: *If it **will rain*** ✗ → *If it **rains*** ✓.',
      },
      {
        title: 'Otras opciones en la consecuencia',
        points: [
          'Imperativo: *If you see Ana, **tell** her to call me.*',
          'Modal: *If you\'re tired, you **can** go to bed.* / *If it\'s cold, you **should** wear a coat.*',
        ],
      },
      {
        title: 'when, as soon as, unless, before, after',
        body: 'Estas conjunciones funcionan igual que *if*: van con **presente** aunque hablemos del futuro.',
        examples: [
          ex("I'll call you when I arrive.", 'Te llamaré cuando llegue.'),
          ex("As soon as I finish, I'll help you.", 'En cuanto termine, te ayudo.'),
          ex("We'll miss the bus unless we hurry.", 'Perderemos el autobús a menos que nos apuremos.'),
        ],
        tip: '**unless** = *if… not*: *unless you hurry* = *if you don\'t hurry*.',
      },
    ],
    vocab: vocab(`
      if | si (condición)
      unless | a menos que
      as soon as | en cuanto
      miss | perder (transporte) / extrañar | We'll miss the train.
      hurry | apurarse
      pass an exam | aprobar un examen
      fail an exam | reprobar un examen
      get wet | mojarse
      get lost | perderse
      get angry | enojarse
      be late | llegar tarde
      in case | por si acaso
    `),
    practice: [
      mc("If you ___ hard, you'll pass.", ['study', 'will study', 'studies', 'studying']),
      mc("If it's sunny tomorrow, we ___ to the beach.", ["'ll go", 'go', 'went', 'going']),
      mc("I'll call you when I ___ home.", ['get', "'ll get", 'got', 'getting']),
      mc("You'll be late ___ you leave now.", ['unless', 'if', 'when', 'as soon as']),
      fill("If you don't hurry, you'll ___ the bus.", 'miss'),
      fill("She ___ (be) angry if you don't tell her.", ["'ll be", 'will be']),
      fill('As ___ as I hear any news, I\'ll tell you.', 'soon'),
      match([
        ['If it rains,', "we'll stay inside."],
        ['If you see Tom,', 'say hello from me.'],
        ["If you're hungry,", 'you can eat a sandwich.'],
        ["If I don't sleep,", "I'll be tired tomorrow."],
      ]),
      order("If you need help, I'll be in my office.", 'Si necesitas ayuda, estaré en mi oficina.'),
      listen("We'll get wet if we don't take an umbrella."),
    ],
    exam: [
      mc('Elige la correcta:', ["If I see him, I'll tell him.", 'If I will see him, I tell him.', "If I'll see him, I'll tell him.", 'If I saw him, I tell him.']),
      mc("I won't go ___ you come with me. (a menos que)", ['unless', 'if', 'when', 'because']),
      mc("Before you ___, close the windows.", ['leave', "'ll leave", 'leaving', 'left']),
      mc("If you ___ the exam, you'll have to repeat the course.", ['fail', 'will fail', 'failed', 'fails']),
      mc('Elige la correcta:', ["Call me as soon as you arrive.", "Call me as soon as you'll arrive.", 'Call me as soon you arrive.', 'Call me as soon as you arrived.']),
      fill("If she ___ (not / come), we'll start without her.", ["doesn't come", 'does not come']),
      fill("If you get ___, call me and I'll help you. (perderte)", 'lost'),
      fill("I'll wait here ___ you come back. (hasta que)", 'until'),
      fill("Take an umbrella in ___ it rains. (por si acaso)", 'case'),
      match([
        ['unless', 'a menos que'],
        ['as soon as', 'en cuanto'],
        ['in case', 'por si acaso'],
        ['when', 'cuando'],
      ]),
      order("What will you do if you don't get the job?", '¿Qué harás si no consigues el trabajo?'),
      listen("If you finish early, you can go home."),
    ],
  },
];
