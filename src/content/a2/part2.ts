import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part2: Unit[] = [
  {
    id: 'a2-will',
    level: 'A2',
    title: 'Will: predictions, decisions, offers and promises',
    titleEs: 'Will: predicciones, decisiones, ofrecimientos y promesas',
    category: 'grammar',
    summary: "I think it will…, I'll help you, Shall I…?",
    goal: 'Usar will para el futuro no planeado y distinguirlo de going to.',
    lesson: [
      {
        title: 'Forma',
        body: '**will + infinitivo** es igual para todas las personas. Contracción: *I\'ll, you\'ll, she\'ll*. Negativo: **won\'t** (will not).',
        examples: [
          ex("I think it will be sunny tomorrow.", 'Creo que mañana hará sol.'),
          ex("She won't come to the party.", 'Ella no vendrá a la fiesta.'),
          ex('Will you help me?', '¿Me ayudas?'),
        ],
      },
      {
        title: 'Usos de will',
        points: [
          '**Predicciones** basadas en opinión: *I think / I\'m sure / probably… People will live on Mars one day.*',
          '**Decisiones instantáneas** (en el momento de hablar): *— It\'s cold. — I\'ll close the window.*',
          '**Ofrecimientos**: *I\'ll carry your bag.* Pregunta con **Shall I / we…?**: *Shall I open the door?*',
          '**Promesas**: *I\'ll call you tonight. I won\'t tell anyone.*',
        ],
      },
      {
        title: 'Will vs. going to',
        table: {
          head: ['will', 'going to'],
          rows: [
            ['Decisión en el momento: *I\'ll have the soup.*', 'Plan ya decidido: *I\'m going to have soup tonight.*'],
            ['Predicción por opinión: *I think he\'ll win.*', 'Predicción con evidencia: *He\'s going to win — he\'s 20 points ahead!*'],
          ],
        },
        tip: 'Después de *I think* se usa will: *I think I\'ll stay home.* Para negar: *I don\'t think I\'ll go* (más natural que *I think I won\'t go*).',
      },
    ],
    vocab: vocab(`
      probably | probablemente | It will probably rain.
      definitely | definitivamente
      maybe / perhaps | tal vez
      be sure | estar seguro
      promise | prometer / promesa
      offer | ofrecer
      lend | prestar (lent)
      borrow | pedir prestado
      carry | cargar / llevar
      the future | el futuro
      robot | robot
      in 50 years | dentro de 50 años
      Shall I…? | ¿Quieres que…?
    `),
    practice: [
      mc("— The phone is ringing. — I ___ answer it.", ["'ll", "'m going to", 'am', 'will to']),
      mc("I promise I ___ tell anyone.", ["won't", "don't", "am not", "willn't"]),
      mc('___ I open the window? It\'s hot.', ['Shall', 'Will', 'Do', 'Am']),
      mc("I think people ___ use cars in the future.", ["won't", "aren't going", "don't", "not will"]),
      fill("I don't think she ___ pass the exam. She didn't study.", 'will'),
      fill('— I forgot my wallet. — Don\'t worry, I\'ll ___ (lend) you some money.', 'lend'),
      fill('It will ___ rain tomorrow. (probablemente)', 'probably'),
      match([
        ["I'll carry it.", 'ofrecimiento'],
        ["I'll call you, I promise.", 'promesa'],
        ['I think it will snow.', 'predicción'],
        ["OK, I'll have the fish.", 'decisión instantánea'],
      ]),
      order('I think it will be a great year.', 'Creo que será un gran año.'),
      listen("Don't worry, I'll help you with your homework."),
    ],
    exam: [
      mc("— We don't have any milk. — I ___ buy some.", ["'ll", "'m going", 'buy', 'will to']),
      mc('Elige la predicción con evidencia:', ["Look! That car is going to crash!", "Look! That car will crash!", "Look! That car crashes!", "Look! That car shall crash!"]),
      mc("___ we go to the cinema tonight?", ['Shall', 'Will', 'Are', 'Going']),
      mc("Elige la correcta:", ["I don't think he'll come.", "I think he won't to come.", "I don't think he comes will.", "I not think he'll come."]),
      mc('In 100 years, robots ___ most jobs.', ['will do', 'will doing', 'are do', 'do will']),
      fill('I ___ (not / forget) your birthday, I promise.', ["won't forget", 'will not forget']),
      fill('— Can I ___ (pedir prestado) your pen? — Sure.', 'borrow'),
      fill('___ you marry me?', 'Will'),
      fill("Maybe I'll ___ (see) you later.", 'see'),
      match([
        ['probably', 'probablemente'],
        ['definitely', 'definitivamente'],
        ['perhaps', 'tal vez'],
        ['promise', 'prometer'],
      ]),
      order('Shall I help you with those bags?', '¿Te ayudo con esas bolsas?'),
      listen("I'm sure you'll love the new house."),
    ],
  },
  {
    id: 'a2-future-arrangements-travel',
    level: 'A2',
    title: 'Present continuous for the future + travel',
    titleEs: 'Presente continuo para planes futuros + viajes',
    category: 'vocabulary',
    summary: "I'm flying to Cancún on Friday; airport and hotel vocabulary",
    goal: 'Hablar de citas y planes concretos y moverte por aeropuertos y hoteles.',
    lesson: [
      {
        title: 'Presente continuo con valor de futuro',
        body: 'Para **planes concretos ya organizados** (con fecha, hora o lugar, a menudo con otra persona) se usa el presente continuo con una expresión de futuro.',
        examples: [
          ex("I'm meeting Ana at six tomorrow.", 'Voy a ver a Ana mañana a las seis.'),
          ex("We're flying to Madrid on Friday.", 'Volamos a Madrid el viernes.'),
          ex("What are you doing this weekend?", '¿Qué vas a hacer este fin de semana?'),
        ],
        tip: 'Presente simple para **horarios oficiales**: *The train **leaves** at 8:15. The film **starts** at 9.*',
      },
      {
        title: 'En el aeropuerto',
        points: [
          '*check in* (documentar), *boarding pass* (pase de abordar), *gate* (sala/puerta), *security* (control de seguridad).',
          '*The flight is delayed / cancelled.* (El vuelo está retrasado / cancelado.)',
          '*take off* (despegar), *land* (aterrizar), *baggage claim* (recogida de equipaje).',
        ],
      },
      {
        title: 'En el hotel',
        examples: [
          ex("I have a reservation under the name García.", 'Tengo una reservación a nombre de García.'),
          ex('Is breakfast included?', '¿Está incluido el desayuno?'),
          ex('What time is check-out?', '¿A qué hora hay que dejar la habitación?'),
          ex('Could I have a wake-up call at 7, please?', '¿Me podrían despertar a las 7, por favor?'),
        ],
      },
    ],
    vocab: vocab(`
      book | reservar | I booked a hotel.
      reservation | reservación
      check in | registrarse / documentar
      check out | dejar el hotel
      boarding pass | pase de abordar
      gate | puerta de embarque
      passport | pasaporte
      delayed | retrasado
      cancelled | cancelado
      take off | despegar
      land | aterrizar
      single room | habitación individual
      double room | habitación doble
      suitcase | maleta
      round trip | viaje redondo
      one-way ticket | boleto sencillo
    `),
    practice: [
      mc("I ___ my dentist tomorrow at 10.", ["'m seeing", 'see', "'ll seeing", 'saw']),
      mc('The train ___ at 7:45 every morning.', ['leaves', 'is leaving', 'leave', 'will leaving']),
      mc('You need your ___ to get on the plane.', ['boarding pass', 'baggage claim', 'gate', 'wake-up call']),
      mc('Our flight is ___. It leaves two hours late.', ['delayed', 'cancelled', 'booked', 'landed']),
      fill('What ___ you doing on Saturday night?', 'are'),
      fill('The plane will ___ (aterrizar) at 6 p.m.', 'land'),
      fill('I\'d like to ___ (reservar) a double room for two nights.', 'book'),
      match([
        ['take off', 'despegar'],
        ['land', 'aterrizar'],
        ['check out', 'dejar el hotel'],
        ['suitcase', 'maleta'],
      ]),
      order("We're flying to Cancún next Friday.", 'Volamos a Cancún el próximo viernes.'),
      listen('Is breakfast included in the price?'),
    ],
    exam: [
      mc('Elige la correcta para un plan ya acordado:', ["I'm having lunch with my boss tomorrow.", 'I have lunch with my boss tomorrow every day.', 'I will having lunch with my boss tomorrow.', 'I having lunch with my boss tomorrow.']),
      mc('The film ___ at 8:30, so let\'s meet at 8.', ['starts', 'is starting at', 'will starting', 'start']),
      mc('Go to ___ 24. Your plane leaves from there.', ['gate', 'room', 'check-out', 'boarding']),
      mc('A ticket only to go, not to come back, is a ___ ticket.', ['one-way', 'round trip', 'double', 'single room']),
      mc('— Hello, I ___ a reservation under Pérez.', ['have', 'am having', 'has', 'having']),
      fill('We\'re ___ (meet) our friends at the airport at 5.', 'meeting'),
      fill('Our flight was ___. There was a storm, so nobody travelled.', 'cancelled'),
      fill('What time is ___? — You must leave the room by 12.', ['check-out', 'check out', 'checkout']),
      fill('Where is the baggage ___? I need my suitcase.', 'claim'),
      match([
        ['passport', 'pasaporte'],
        ['gate', 'puerta de embarque'],
        ['delayed', 'retrasado'],
        ['book', 'reservar'],
      ]),
      order('What are you doing this weekend?', '¿Qué vas a hacer este fin de semana?'),
      listen('Could I have a wake-up call at seven, please?'),
    ],
  },
  {
    id: 'a2-present-perfect-experiences',
    level: 'A2',
    title: 'Present perfect: experiences (ever / never)',
    titleEs: 'Presente perfecto: experiencias (ever / never)',
    category: 'grammar',
    summary: "Have you ever been to…? I've never eaten sushi",
    goal: 'Hablar de experiencias de tu vida sin decir cuándo ocurrieron.',
    lesson: [
      {
        title: 'Forma: have / has + participio',
        table: {
          head: ['', 'Forma'],
          rows: [
            ['Afirmativo', "I**'ve** visited Rome. She**'s** visited Rome."],
            ['Negativo', "I **haven't** visited Rome. He **hasn't** visited Rome."],
            ['Pregunta', '**Have** you visited Rome? **Has** she visited Rome?'],
          ],
        },
        body: 'El participio de los regulares termina en **-ed** (*worked, played*). Los irregulares hay que aprenderlos (*be → been, eat → eaten, see → seen*).',
      },
      {
        title: 'Experiencias: ever y never',
        points: [
          '**ever** (alguna vez) en preguntas: *Have you **ever** been to Paris?*',
          '**never** (nunca) en frases afirmativas: *I\'ve **never** been to Paris.* (no *I haven\'t never*)',
          '**been** vs **gone**: *She\'s **been** to London* (fue y volvió) / *She\'s **gone** to London* (está allí ahora).',
        ],
      },
      {
        title: 'Presente perfecto vs. pasado simple',
        body: 'Si preguntamos por la experiencia usamos presente perfecto; cuando damos **detalles** (cuándo, dónde, cómo) pasamos al pasado simple.',
        examples: [
          ex('— Have you ever tried sushi? — Yes, I have.', '— ¿Alguna vez has probado el sushi? — Sí.'),
          ex('— When did you try it? — I tried it last year in Tokyo.', '— ¿Cuándo lo probaste? — Lo probé el año pasado en Tokio.'),
        ],
        tip: 'Con un momento terminado (*yesterday, in 2015, last week*) **no** se usa el presente perfecto: *I\'ve seen him yesterday* ✗ → *I saw him yesterday* ✓.',
      },
      {
        title: 'Participios irregulares frecuentes',
        table: {
          head: ['Infinitivo', 'Pasado', 'Participio'],
          rows: [
            ['be', 'was/were', 'been'],
            ['eat', 'ate', 'eaten'],
            ['see', 'saw', 'seen'],
            ['go', 'went', 'gone / been'],
            ['write', 'wrote', 'written'],
            ['drive', 'drove', 'driven'],
            ['fly', 'flew', 'flown'],
            ['meet', 'met', 'met'],
          ],
        },
      },
    ],
    vocab: vocab(`
      ever | alguna vez
      never | nunca
      been | estado / ido (participio de be)
      try | probar / intentar
      abroad | en el extranjero | Have you ever lived abroad?
      climb | escalar
      ride | montar (rode, ridden)
      win | ganar (won)
      famous person | persona famosa
      experience | experiencia
      once | una vez
      twice | dos veces
      several times | varias veces
      in my life | en mi vida
    `),
    practice: [
      mc('___ you ever been to Europe?', ['Have', 'Did', 'Has', 'Were']),
      mc("I've ___ seen snow.", ['never', 'ever', "don't", 'not ever']),
      mc('She has ___ a horse many times.', ['ridden', 'rode', 'ride', 'riding']),
      mc("Elige la correcta:", ['I saw that film last week.', "I've seen that film last week.", 'I have saw that film last week.', 'I seen that film last week.']),
      fill('— Has he ever met a famous person? — No, he ___.', "hasn't"),
      fill('Have you ever ___ (eat) Indian food?', 'eaten'),
      fill('I have been to New York ___. (dos veces)', 'twice'),
      match([
        ['write', 'written'],
        ['fly', 'flown'],
        ['drive', 'driven'],
        ['win', 'won'],
        ['see', 'seen'],
      ]),
      order('Have you ever lived abroad?', '¿Alguna vez has vivido en el extranjero?'),
      listen("I've never climbed a mountain."),
    ],
    exam: [
      mc('My parents ___ never travelled by plane.', ['have', 'has', 'did', 'are']),
      mc('— Have you ever tried mole? — Yes. I ___ it in Puebla last year.', ['tried', 'have tried', 'try', 'was try']),
      mc("Tom isn't here. He's ___ to the supermarket.", ['gone', 'been', 'went', 'go']),
      mc('Elige la correcta:', ["I've never been to Canada.", "I haven't never been to Canada.", 'I never have been to Canada.', "I've ever been to Canada."]),
      mc('How many times ___ you been to the beach this year?', ['have', 'did', 'has', 'are']),
      fill('She has ___ (write) three books.', 'written'),
      fill('Have you ___ won a competition? (alguna vez)', 'ever'),
      fill("He's ___ (meet) the president once.", 'met'),
      fill('We ___ (not / see) that film. Is it good?', ["haven't seen", 'have not seen']),
      match([
        ['once', 'una vez'],
        ['twice', 'dos veces'],
        ['abroad', 'en el extranjero'],
        ['never', 'nunca'],
      ]),
      order('Has she ever been to Japan?', '¿Ha estado ella alguna vez en Japón?'),
      listen('Have you ever ridden a motorbike?'),
    ],
  },
  {
    id: 'a2-present-perfect-just-yet',
    level: 'A2',
    title: 'Present perfect: just, already, yet',
    titleEs: 'Presente perfecto: just, already, yet',
    category: 'grammar',
    summary: "I've just finished, Have you done it yet? I've already eaten",
    goal: 'Hablar de acciones recientes y de lo que ya hiciste o aún no.',
    lesson: [
      {
        title: 'Acciones recientes con resultado ahora',
        body: 'El presente perfecto conecta el pasado con el **presente**: lo importante es el resultado ahora. *I\'ve lost my keys* (y no las tengo ahora).',
      },
      {
        title: 'just, already, yet',
        table: {
          head: ['Palabra', 'Significado', 'Posición', 'Ejemplo'],
          rows: [
            ['just', 'acabar de', 'entre have y el participio', "I've **just** arrived."],
            ['already', 'ya (antes de lo esperado)', 'entre have y el participio', "She's **already** finished."],
            ['yet', 'ya (preguntas) / todavía (negativas)', 'al final', "Have you eaten **yet**? I haven't eaten **yet**."],
          ],
        },
        examples: [
          ex("— Do you want lunch? — No thanks, I've just eaten.", '— ¿Quieres comer? — No, gracias, acabo de comer.'),
          ex("The film hasn't started yet.", 'La película todavía no ha empezado.'),
          ex('Have you finished your homework yet?', '¿Ya terminaste la tarea?'),
        ],
        tip: 'En español de México decimos "acabo de llegar" o "ya llegué", pero en inglés se usa el presente perfecto: *I\'ve just arrived*, *I\'ve already arrived*.',
      },
      {
        title: 'Participios útiles',
        points: ['*do → done, make → made, buy → bought, find → found, lose → lost, send → sent, break → broken, take → taken*'],
      },
    ],
    vocab: vocab(`
      just | acabar de
      already | ya
      yet | ya / todavía
      finish | terminar
      send | enviar (sent)
      tidy | ordenar
      pack | empacar | Have you packed your suitcase yet?
      wash the dishes | lavar los trastes
      do the shopping | hacer las compras
      make the bed | tender la cama
      pay the bills | pagar las cuentas
      reply | responder
      recently | recientemente
    `),
    practice: [
      mc("I've ___ finished my homework. Can I go out now?", ['just', 'yet', 'ever', 'still']),
      mc("Have you sent the email ___?", ['yet', 'already just', 'just', 'ever']),
      mc("She hasn't arrived ___.", ['yet', 'already', 'just', 'never']),
      mc("— Do the dishes, please. — I've ___ done them!", ['already', 'yet', 'ever', 'still']),
      fill("They've just ___ (buy) a new car.", 'bought'),
      fill('Have you made the bed ___?', 'yet'),
      fill("I can't find my phone. I think I've ___ (lose) it.", 'lost'),
      match([
        ['pay', 'the bills'],
        ['make', 'the bed'],
        ['do', 'the shopping'],
        ['wash', 'the dishes'],
      ]),
      order("I haven't packed my suitcase yet.", 'Todavía no he empacado mi maleta.'),
      listen("We've just moved to a new apartment."),
    ],
    exam: [
      mc('Elige la correcta:', ["I've already seen this film.", "I've seen already this film.", 'I already have saw this film.', "I've yet seen this film."]),
      mc("— Is Juan here? — Yes, he's ___ arrived.", ['just', 'yet', 'ever', 'still']),
      mc('Has the meeting started ___?', ['yet', 'already', 'just', 'ever']),
      mc("The shop has ___ closed. You're too late.", ['already', 'yet', 'ever', 'still yet']),
      mc("Elige la correcta:", ["We haven't decided yet.", "We haven't yet decided yet.", "We didn't decided yet.", 'We have decided yet.']),
      fill("I've just ___ (take) a photo of the sunset.", 'taken'),
      fill('Have you replied to his message ___?', 'yet'),
      fill("Oh no! I've ___ (break) the window!", 'broken'),
      fill("— Do you want to see the photos? — No, I've ___ seen them.", 'already'),
      match([
        ['just', 'acabar de'],
        ['already', 'ya (antes de lo esperado)'],
        ['yet (negativa)', 'todavía'],
        ['recently', 'recientemente'],
      ]),
      order('Have you finished the report yet?', '¿Ya terminaste el reporte?'),
      listen("She hasn't paid the bills yet."),
    ],
  },
  {
    id: 'a2-quantifiers',
    level: 'A2',
    title: 'Quantifiers: much, many, a lot of, a few, a little',
    titleEs: 'Cuantificadores: much, many, a lot of, a few, a little',
    category: 'grammar',
    summary: 'How much / how many, too much, not enough, some/any',
    goal: 'Hablar de cantidades con sustantivos contables e incontables.',
    lesson: [
      {
        title: 'Contables e incontables',
        body: 'Los **contables** tienen plural (*an apple, two apples*). Los **incontables** no (*water, money, bread, information, advice*). En inglés *information, advice, news, furniture* son incontables.',
      },
      {
        title: 'Cuantificadores',
        table: {
          head: ['', 'Contables (plural)', 'Incontables'],
          rows: [
            ['mucho (frases negativas y preguntas)', '**many** books', '**much** money'],
            ['mucho (frases afirmativas)', '**a lot of / lots of** books', '**a lot of / lots of** money'],
            ['un poco / unos pocos', '**a few** friends', '**a little** sugar'],
            ['¿cuánto / cuántos?', '**How many** eggs?', '**How much** milk?'],
          ],
        },
        examples: [
          ex("I don't have much time.", 'No tengo mucho tiempo.'),
          ex('There are a lot of people here.', 'Hay mucha gente aquí.'),
          ex('Can I have a little milk in my coffee?', '¿Me pones un poco de leche en el café?'),
        ],
      },
      {
        title: 'too much / too many / (not) enough',
        points: [
          '**too much / too many** = demasiado(s): *There\'s too much traffic. I ate too many cookies.*',
          '**enough** = suficiente, va **antes** del sustantivo: *We don\'t have enough chairs.*',
          '**none** = ninguno: *— How many tickets are left? — None.*',
        ],
        tip: '*a few / a little* tienen sentido positivo (algunos, suficiente). *few / little* sin *a* tiene sentido negativo (casi nada): *Few people came* (vino poca gente).',
      },
    ],
    vocab: vocab(`
      money | dinero
      time | tiempo
      information | información (incontable)
      advice | consejo(s) (incontable)
      news | noticias (incontable)
      furniture | muebles (incontable)
      traffic | tráfico
      noise | ruido
      enough | suficiente
      too much | demasiado
      too many | demasiados
      none | ninguno
      a piece of | un (trozo / ejemplar) de | a piece of advice
    `),
    practice: [
      mc('How ___ brothers do you have?', ['many', 'much', 'lot', 'few']),
      mc("We don't have ___ time. Hurry up!", ['much', 'many', 'a few', 'lots']),
      mc('There are ___ people in the park today.', ['a lot of', 'much', 'a little', 'a lot']),
      mc('Can I give you a piece of ___?', ['advice', 'advices', 'informations', 'furnitures']),
      fill('How ___ water do you drink a day?', 'much'),
      fill('I have a ___ friends in Canada. (unos pocos)', 'few'),
      fill("There isn't ___ milk for everyone. We need more.", 'enough'),
      match([
        ['How many', 'apples'],
        ['How much', 'sugar'],
        ['a few', 'minutes'],
        ['a little', 'patience'],
      ]),
      order("There is too much traffic in this city.", 'Hay demasiado tráfico en esta ciudad.'),
      listen('I need a little more time, please.'),
    ],
    exam: [
      mc('I ate too ___ chocolates. I feel sick.', ['many', 'much', 'lot', 'enough']),
      mc('Elige la correcta:', ['The news is good.', 'The news are good.', 'The new is good.', 'The newses are good.']),
      mc("Is there ___ coffee left? — Just a little.", ['any', 'many', 'a few', 'none']),
      mc('Elige la correcta:', ["We don't have enough chairs.", "We don't have chairs enough.", "We don't have enough of chairs.", 'We have not enough chair.']),
      mc('— How many eggs are there? — ___. We need to buy some.', ['None', 'Nothing', 'No', 'Any']),
      fill('How ___ does this jacket cost?', 'much'),
      fill('She speaks a ___ French, but not very well. (un poco)', 'little'),
      fill('There is too ___ noise. I can\'t sleep.', 'much'),
      fill('I need some ___ about the course. (información)', 'information'),
      match([
        ['furniture', 'muebles'],
        ['advice', 'consejo'],
        ['enough', 'suficiente'],
        ['none', 'ninguno'],
      ]),
      order('How many people came to the party?', '¿Cuántas personas vinieron a la fiesta?'),
      listen("We've got a lot of work this week."),
    ],
  },
];
