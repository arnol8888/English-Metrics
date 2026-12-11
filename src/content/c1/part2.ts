import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part2: Unit[] = [
  {
    id: 'c1-modal-nuances',
    level: 'C1',
    title: 'Modal nuances: bound to, be supposed to, might as well, dare',
    titleEs: 'Matices modales: bound to, be supposed to, might as well, dare',
    category: 'grammar',
    summary: "She's bound to win; You're supposed to…; We might as well…; How dare you!",
    goal: 'Expresar certeza, expectativa y sugerencia con matices avanzados.',
    lesson: [
      {
        title: 'Probabilidad y certeza',
        table: {
          head: ['Expresión', 'Significado', 'Ejemplo'],
          rows: [
            ['be bound to', 'seguro que (predicción)', "She's so talented. She's **bound to** win."],
            ['be sure / certain to', 'seguro que', "It's **certain to** be a success."],
            ['be likely / unlikely to', 'es (poco) probable', 'Prices are **likely to** rise.'],
            ['there\'s every chance / no chance that', 'muy probable / imposible', "There's **every chance** we'll finish early."],
          ],
        },
      },
      {
        title: 'Expectativas y obligación suave',
        points: [
          "**be supposed to**: se supone que (regla o expectativa): *You're **supposed to** wear a tie. The train was **supposed to** arrive at 6.*",
          "**be to** (formal): instrucciones o planes oficiales: *All staff **are to** attend the meeting. The president **is to** visit Mexico.*",
          "**had better**: advertencia: *You**'d better** hurry or you'll miss it.*",
          "**needn't / don't need to**: no hace falta.",
        ],
      },
      {
        title: 'Otras expresiones',
        points: [
          '**might / may as well**: ya que…, mejor…: *There\'s nothing on TV. We **might as well** go to bed.*',
          '**could do with**: me vendría bien: *I **could do with** a coffee.*',
          '**dare**: *I **daren\'t** tell him. How **dare** you speak to me like that! Don\'t you **dare**!*',
          '**will** para hábitos molestos o características: *He **will** keep interrupting!* / *Boys will be boys.*',
        ],
        examples: [ex("You'd better not be late again.", 'Más te vale no llegar tarde otra vez.')],
      },
    ],
    vocab: vocab(`
      be bound to | ser seguro que
      be supposed to | se supone que
      had better | más vale que
      might as well | mejor (ya que)
      could do with | venir bien
      dare | atreverse
      How dare you! | ¡Cómo te atreves!
      be to | deber (formal / oficial)
      every chance | muchas probabilidades
      staff | personal
      attend | asistir
      expectation | expectativa
    `),
    practice: [
      mc("Don't worry, she's ___ call you back.", ['bound to', 'supposed to', 'might as well', 'daring to']),
      mc("You're ___ to wear a helmet on a motorbike.", ['supposed', 'bound', 'better', 'dared']),
      mc("The bus isn't coming. We ___ walk.", ['might as well', 'are bound to', 'had better not', 'dare']),
      mc("I could ___ a holiday. I'm exhausted.", ['do with', 'make with', 'have with', 'go with']),
      fill("You'd ___ leave now or you'll be late.", 'better'),
      fill('How ___ you read my diary!', 'dare'),
      fill('All passengers ___ to remain seated. (formal: deben)', 'are'),
      match([
        ['bound to', 'seguro que'],
        ['supposed to', 'se supone que'],
        ['might as well', 'mejor (ya que)'],
        ['could do with', 'me vendría bien'],
      ]),
      order('The meeting was supposed to start at nine.', 'Se suponía que la reunión empezaba a las nueve.'),
      listen("It's bound to rain if we don't take an umbrella."),
    ],
    exam: [
      mc("You ___ tell anyone. It's a secret.", ["'d better not", "'d not better", 'better not to', 'had better to not']),
      mc('The Prime Minister ___ visit Japan next month. (oficial)', ['is to', 'is bound', 'had better', 'dares']),
      mc("There's nothing else to do. We ___ go home.", ['may as well', 'are supposed', 'dare', 'are bound']),
      mc("I ___ tell my parents I failed. They'll be furious.", ["daren't", "dare not to", "don't dare to not", 'dared']),
      mc('With so many problems, the project is ___ be delayed.', ['likely to', 'supposed to', 'better to', 'as well to']),
      fill("This room could ___ with a coat of paint.", 'do'),
      fill("Prices are ___ to go up next year. (probable)", 'likely'),
      fill("You aren't ___ to park here. It's for staff only.", 'supposed'),
      fill("He ___ keep leaving dirty dishes everywhere! (hábito molesto)", 'will'),
      match([
        ['had better', 'más vale que'],
        ['dare', 'atreverse'],
        ['staff', 'personal'],
        ['attend', 'asistir'],
      ]),
      order('There is every chance that we will win.', 'Hay muchas probabilidades de que ganemos.'),
      listen("Don't you dare touch my phone again!"),
    ],
  },
  {
    id: 'c1-future-in-the-past',
    level: 'C1',
    title: 'Future in the past',
    titleEs: 'El futuro en el pasado',
    category: 'grammar',
    summary: 'I was going to call you; She was about to leave; They were to marry',
    goal: 'Hablar de planes y predicciones que se hicieron en el pasado.',
    lesson: [
      {
        title: 'Formas',
        table: {
          head: ['Forma', 'Uso', 'Ejemplo'],
          rows: [
            ['was / were going to', 'plan pasado (a menudo no cumplido)', 'I **was going to** call you, but I forgot.'],
            ['would', 'futuro visto desde el pasado', 'I knew she **would** be angry.'],
            ['was / were about to', 'a punto de', 'We **were about to** leave when he arrived.'],
            ['was / were to', 'destino o plan oficial (formal)', 'He **was to** become the first president.'],
            ['was / were to have + participio', 'plan que no se cumplió (formal)', 'They **were to have married** in May, but…'],
            ['past continuous', 'plan acordado en el pasado', 'I **was meeting** Ana that evening, so I left early.'],
          ],
        },
      },
      {
        title: 'Ejemplos en contexto',
        examples: [
          ex("I thought it would be easy, but it wasn't.", 'Pensé que sería fácil, pero no lo fue.'),
          ex('Little did they know that the city was to be destroyed.', 'Poco sabían que la ciudad sería destruida.'),
          ex('I was on the point of giving up when I found the answer.', 'Estaba a punto de rendirme cuando encontré la respuesta.'),
        ],
        tip: '*was going to* se usa mucho para disculparse: *I was going to tell you!* (¡Te lo iba a decir!).',
      },
    ],
    vocab: vocab(`
      be about to | estar a punto de
      be on the point of | estar a punto de
      intend | tener la intención
      fate | destino
      destined | destinado
      cancel | cancelar
      postpone | posponer
      plan fell through | el plan se cayó
      unforeseen | imprevisto
      at the last minute | a último momento
      expect | esperar (prever)
      predict | predecir
    `),
    practice: [
      mc('I ___ call you last night, but I fell asleep.', ['was going to', 'will', 'am going to', 'would be']),
      mc('She was ___ to leave when the phone rang.', ['about', 'going', 'on', 'to about']),
      mc("I knew you ___ like this film.", ['would', 'will', 'are going to', 'was']),
      mc('He was ___ become one of the greatest writers of his time.', ['to', 'about', 'going', 'bound']),
      fill('They were to ___ (marry) in June, but they cancelled the wedding.', 'have married'),
      fill('I was on the ___ of leaving when she finally arrived.', 'point'),
      fill('We were ___ (go) to the beach, but it rained.', 'going to go'),
      match([
        ['was going to', 'iba a'],
        ['was about to', 'estaba a punto de'],
        ['was to', 'estaba destinado a'],
        ['would', 'futuro visto desde el pasado'],
      ]),
      order('I was going to tell you, but I forgot.', 'Te lo iba a decir, pero se me olvidó.'),
      listen('We were just about to start dinner when you called.'),
    ],
    exam: [
      mc('Elige la correcta:', ['I thought it would rain, but it was sunny.', 'I thought it will rain, but it was sunny.', 'I thought it is going to rain, but it was sunny.', 'I thought it rains, but it was sunny.']),
      mc('The conference ___ have taken place in March, but it was postponed.', ['was to', 'was about to', 'would', 'was going']),
      mc('He was on the point ___ resigning.', ['of', 'to', 'for', 'at']),
      mc("I couldn't stay long because I ___ Jorge at eight.", ['was meeting', 'meet', 'will meet', 'have met']),
      mc('Nobody could have predicted that she ___ win.', ['would', 'will', 'is going to', 'was about']),
      fill('Our plans fell ___ at the last minute.', 'through'),
      fill('The match was ___ (posponer) because of the storm.', 'postponed'),
      fill("I was ___ to say the same thing! (a punto de)", 'about'),
      fill('Due to ___ circumstances, the event was cancelled. (imprevistas)', 'unforeseen'),
      match([
        ['fate', 'destino'],
        ['destined', 'destinado'],
        ['postpone', 'posponer'],
        ['at the last minute', 'a último momento'],
      ]),
      order('Little did we know that our lives were about to change.', 'Poco sabíamos que nuestras vidas estaban a punto de cambiar.'),
      listen('I had a feeling something terrible was going to happen.'),
    ],
  },
  {
    id: 'c1-emphasis',
    level: 'C1',
    title: 'Emphasis: auxiliaries, intensifiers and fronting',
    titleEs: 'Énfasis: auxiliares, intensificadores y anteposición',
    category: 'grammar',
    summary: 'I do like it!, by far the best, the very…, utterly, Strange as it may seem…',
    goal: 'Dar fuerza y matices a lo que dices.',
    lesson: [
      {
        title: 'Auxiliar enfático',
        body: 'Para contradecir o insistir, añadimos **do / does / did** (acentuado) en afirmativas.',
        examples: [
          ex('I do like your dress! (really)', '¡De verdad me gusta tu vestido!'),
          ex("— You didn't call. — I did call! Twice!", '— No llamaste. — ¡Sí llamé! ¡Dos veces!'),
          ex('Do sit down. (formal invitation)', 'Siéntese, por favor.'),
        ],
      },
      {
        title: 'Intensificadores',
        table: {
          head: ['Expresión', 'Ejemplo'],
          rows: [
            ['by far / easily + superlativo', "It's **by far** the best restaurant in town."],
            ['the very + sustantivo / superlativo', 'At **the very** beginning… / **the very** best'],
            ['utterly / totally / absolutely + extremos', '**utterly** exhausted, **absolutely** furious'],
            ['such / so', "It was **such** a waste of time."],
            ['whatever / whoever / at all / on earth', 'What **on earth** are you doing? I have no idea **whatsoever**.'],
            ['-self para enfatizar', 'I made it **myself**. The president **himself** called.'],
          ],
        },
      },
      {
        title: 'Anteposición (fronting)',
        points: [
          'Mover un elemento al inicio para destacarlo: ***That** I can\'t accept.* / ***Brilliant**, she was.*',
          '**Adjetivo + as / though + sujeto + verbo** (concesión): ***Strange as it may seem**, I enjoyed it.* (Por extraño que parezca…) / ***Tired though he was**, he kept working.*',
        ],
        tip: '*Much as I like him, …* = Aunque me cae muy bien, …',
      },
    ],
    vocab: vocab(`
      by far | por mucho
      utterly | completamente
      whatsoever | en absoluto
      on earth | demonios (énfasis) | What on earth…?
      the very | el mismísimo / justo
      furious | furioso
      waste of time | pérdida de tiempo
      strange as it may seem | por extraño que parezca
      much as | por mucho que
      insist | insistir
      contradict | contradecir
      indeed | de hecho / en efecto
    `),
    practice: [
      mc("— You don't like me. — I ___ like you! I just don't show it.", ['do', 'am', 'does', 'have']),
      mc("It's ___ the most expensive city I've visited.", ['by far', 'very far', 'so far', 'far by']),
      mc('Where ___ have you been? I was worried!', ['on earth', 'in earth', 'at all', 'the very']),
      mc('___ as it may seem, I actually enjoy exams.', ['Strange', 'Strangely', 'How strange', 'So strange']),
      fill('I have no interest ___. (en absoluto)', 'whatsoever'),
      fill('This is the ___ moment I was waiting for. (justo)', 'very'),
      fill("I was ___ exhausted after the marathon. (completamente)", 'utterly'),
      match([
        ['by far', 'por mucho'],
        ['whatsoever', 'en absoluto'],
        ['the very best', 'lo mejor de lo mejor'],
        ['indeed', 'en efecto'],
      ]),
      order('I did tell you, but you were not listening.', 'Sí te lo dije, pero no estabas escuchando.'),
      listen('Much as I love my job, I need a break.'),
    ],
    exam: [
      mc('Elige la frase con auxiliar enfático:', ['She does work hard.', 'She works hard does.', 'She is work hard.', 'She did works hard.']),
      mc('Tired ___ he was, he finished the report.', ['though', 'as if', 'so', 'even']),
      mc("He ___ cooked the whole dinner! Nobody helped him.", ['himself', 'itself', 'herself', 'by him']),
      mc("That was ___ a waste of time.", ['such', 'so', 'very', 'by far']),
      mc('What ___ is that noise?', ['on earth', 'in the earth', 'at earth', 'whatsoever']),
      fill('___ as I like him, I don\'t trust him. (por mucho que)', 'Much'),
      fill("She's ___ far the best student in the class.", 'by'),
      fill("— You didn't lock the door! — I ___ lock it! I'm sure.", 'did'),
      fill("I was absolutely ___ when I heard the news. (furioso)", 'furious'),
      match([
        ['utterly', 'completamente'],
        ['on earth', 'demonios (énfasis)'],
        ['contradict', 'contradecir'],
        ['strange as it may seem', 'por extraño que parezca'],
      ]),
      order('This is by far the best book I have ever read.', 'Este es por mucho el mejor libro que he leído.'),
      listen('I do hope you can come to the party.'),
    ],
  },
  {
    id: 'c1-ellipsis-substitution',
    level: 'C1',
    title: 'Ellipsis and substitution',
    titleEs: 'Elipsis y sustitución',
    category: 'grammar',
    summary: "I hope so / I'm afraid not; one / ones; do so; I'd like to (go)",
    goal: 'Evitar repeticiones y sonar natural.',
    lesson: [
      {
        title: 'Sustitución con so / not',
        body: 'Después de *think, hope, expect, suppose, guess, be afraid* usamos **so** (sí) o **not** (no) en vez de repetir la frase.',
        examples: [
          ex("— Will it rain? — I hope not.", '— ¿Lloverá? — Espero que no.'),
          ex("— Is he coming? — I think so.", '— ¿Viene? — Creo que sí.'),
          ex("— Did we win? — I'm afraid not.", '— ¿Ganamos? — Me temo que no.'),
          ex("I don't think so. (más natural que I think not)", 'Creo que no.'),
        ],
      },
      {
        title: 'one / ones y do so',
        points: [
          '**one / ones** sustituyen sustantivos contables: *I like the red **one**. Which **ones** do you want?*',
          '**do so** (formal) sustituye una acción: *He promised to call, but he didn\'t **do so**.*',
          '**that / those** en comparaciones formales: *The climate here is warmer than **that** of Canada.*',
        ],
      },
      {
        title: 'Elipsis',
        points: [
          'Con auxiliares: *— Can you swim? — Yes, I **can**. / I haven\'t finished, but Tom **has**.*',
          'Con **to**: *— Do you want to come? — I\'d love **to**.* (no repetimos *come*)',
          'En frases coordinadas: *She went to Paris and (she) visited the Louvre.*',
          'En lenguaje informal: *(Have you) Seen Tom? (It) Sounds good. (I\'ll) See you later.*',
        ],
        tip: 'No digas *I\'d love* a secas como respuesta: es *I\'d love **to*** o *I\'d love one / it*.',
      },
    ],
    vocab: vocab(`
      I hope so | eso espero
      I hope not | espero que no
      I'm afraid not | me temo que no
      I guess so | supongo que sí
      do so | hacerlo (formal)
      repetition | repetición
      avoid | evitar
      substitute | sustituir
      reply | respuesta
      natural | natural
      I'd love to | me encantaría
      neither / nor | tampoco
    `),
    practice: [
      mc("— Is the shop open today? — I think ___.", ['so', 'it', 'yes', 'that']),
      mc("— Will you be late? — I hope ___.", ['not', "don't", 'no', 'not so']),
      mc("I don't like these shoes. I prefer the black ___.", ['ones', 'one', 'them', 'it']),
      mc("— Would you like to join us? — I'd love ___!", ['to', 'it to', 'that', 'join to']),
      fill("— Can you drive? — No, I ___, but my sister can.", ["can't", 'cannot']),
      fill("— Did they win? — I'm afraid ___.", 'not'),
      fill('He was asked to leave, but refused to do ___.', 'so'),
      match([
        ['I hope so.', 'Eso espero.'],
        ["I'm afraid not.", 'Me temo que no.'],
        ['I guess so.', 'Supongo que sí.'],
        ["I don't think so.", 'Creo que no.'],
      ]),
      order("I wanted to go, but I couldn't.", 'Quería ir, pero no pude.'),
      listen("— Are you coming tonight? — I'd love to."),
    ],
    exam: [
      mc("— Is it going to be expensive? — I'm afraid ___.", ['so', 'yes', 'it', 'that']),
      mc('The population of Mexico is larger than ___ of Spain.', ['that', 'this', 'one', 'it']),
      mc("This phone is too old. I need a new ___.", ['one', 'ones', 'it', 'that']),
      mc("She said she would help, and she ___.", ['did', 'helped did', 'so', 'did so it']),
      mc("— Have you finished? — Not yet, but I will ___ soon.", ['have', 'do', 'be', 'so']),
      fill("— Do you think she'll pass? — I expect ___.", 'so'),
      fill("— Are we going to be late? — I hope ___!", 'not'),
      fill("I've never been to Japan, but I'd like ___.", 'to'),
      fill("Which ___ do you prefer, the blue jeans or the black ones?", 'ones'),
      match([
        ['one', 'sustituye un contable singular'],
        ['ones', 'sustituye un contable plural'],
        ['do so', 'sustituye una acción (formal)'],
        ['so / not', 'sustituye una frase'],
      ]),
      order("I didn't want to go, but I had to.", 'No quería ir, pero tuve que hacerlo.'),
      listen("— Will they agree? — I doubt it, but I hope so."),
    ],
  },
];
