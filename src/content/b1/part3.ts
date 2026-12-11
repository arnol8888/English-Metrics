import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part3: Unit[] = [
  {
    id: 'b1-gerunds-infinitives',
    level: 'B1',
    title: 'Gerunds and infinitives',
    titleEs: 'Gerundios e infinitivos',
    category: 'grammar',
    summary: 'Swimming is good for you; I want to go; It\'s easy to learn',
    goal: 'Saber cuándo usar -ing y cuándo to + infinitivo.',
    lesson: [
      {
        title: 'Usamos -ing (gerundio)…',
        points: [
          'Como **sujeto** de la frase: ***Swimming** is good exercise. **Eating** vegetables is healthy.*',
          'Después de **preposiciones**: *I\'m tired **of waiting**. Thank you **for coming**. Before **leaving**…*',
          'Después de: *enjoy, avoid, mind, finish, suggest, consider, imagine, practise, miss, risk, deny, can\'t stand, feel like, look forward to*.',
        ],
        examples: [
          ex("I'm looking forward to seeing you.", 'Tengo muchas ganas de verte.'),
          ex('Do you feel like going out?', '¿Tienes ganas de salir?'),
          ex('She suggested taking a taxi.', 'Sugirió tomar un taxi.'),
        ],
      },
      {
        title: 'Usamos to + infinitivo…',
        points: [
          'Para expresar **propósito** (para): *I went to the shop **to buy** milk.*',
          'Después de **adjetivos**: *It\'s easy **to use**. I\'m happy **to help**.*',
          'Después de: *want, need, decide, hope, plan, agree, refuse, manage, afford, offer, seem, pretend, learn, would like*.',
          'Con **verbo + objeto + to**: *I want **you to** help me. She asked **me to** wait.*',
        ],
        tip: 'En español "para" + infinitivo → en inglés **to**, no *for*: *I study **to** pass* (no *for pass*).',
      },
      {
        title: 'Infinitivo sin to',
        body: 'Después de modales (*can, must, should, will*), y de **make** y **let**: *My mum made me **clean** my room. Let me **help** you.*',
      },
    ],
    vocab: vocab(`
      avoid | evitar
      suggest | sugerir
      consider | considerar
      refuse | negarse
      pretend | fingir
      can't stand | no soportar
      feel like | tener ganas de
      look forward to | tener muchas ganas de
      be tired of | estar harto de
      be used to | estar acostumbrado a
      risk | arriesgar(se)
      deny | negar
      manage | lograr
      let | dejar / permitir
    `),
    practice: [
      mc('___ is my favourite hobby.', ['Reading', 'Read', 'To reading', 'Reads']),
      mc('I went to the bank ___ some money.', ['to get', 'for get', 'for getting', 'get']),
      mc("I'm looking forward to ___ you.", ['seeing', 'see', 'to see', 'saw']),
      mc('He refused ___ the bill.', ['to pay', 'paying', 'pay', 'for pay']),
      fill('Do you feel like ___ (go) to the cinema?', 'going'),
      fill("It's difficult ___ (understand) him when he speaks fast.", 'to understand'),
      fill('My dad made me ___ (wash) the car.', 'wash'),
      match([
        ['avoid', 'evitar'],
        ['pretend', 'fingir'],
        ['refuse', 'negarse'],
        ["can't stand", 'no soportar'],
      ]),
      order('She is very good at solving problems.', 'Ella es muy buena resolviendo problemas.'),
      listen('I want you to tell me the truth.'),
    ],
    exam: [
      mc('Elige la correcta:', ['I study English to get a better job.', 'I study English for get a better job.', 'I study English for to get a better job.', 'I study English getting a better job.']),
      mc('She suggested ___ a break.', ['taking', 'to take', 'take', 'that take']),
      mc('Thank you for ___ me.', ['helping', 'help', 'to help', 'helped']),
      mc("My parents didn't let me ___ out late.", ['stay', 'to stay', 'staying', 'stayed']),
      mc("I can't afford ___ a new phone.", ['to buy', 'buying', 'buy', 'for buy']),
      fill('Try to avoid ___ (eat) too much sugar.', 'eating'),
      fill('He pretended ___ (be) ill so he didn\'t have to go to school.', 'to be'),
      fill("I'm tired ___ hearing the same excuses.", 'of'),
      fill('She wants me ___ (call) her tonight.', 'to call'),
      match([
        ['look forward to', 'tener muchas ganas de'],
        ['feel like', 'tener ganas de'],
        ['be tired of', 'estar harto de'],
        ['manage to', 'lograr'],
      ]),
      order('Would you mind closing the window?', '¿Te importaría cerrar la ventana?'),
      listen("It's important to drink enough water."),
    ],
  },
  {
    id: 'b1-relative-clauses',
    level: 'B1',
    title: 'Defining and non-defining relative clauses',
    titleEs: 'Oraciones de relativo especificativas y explicativas',
    category: 'grammar',
    summary: 'My brother, who lives in Canada, …; commas; which for whole ideas',
    goal: 'Añadir información esencial o extra sobre personas y cosas.',
    lesson: [
      {
        title: 'Especificativas (defining)',
        body: 'Información **necesaria** para saber de quién o de qué hablamos. **Sin comas**. Se puede usar *that* y omitir el relativo si es objeto.',
        examples: [ex('The woman who/that lives next door is a doctor.', 'La mujer que vive al lado es doctora.')],
      },
      {
        title: 'Explicativas (non-defining)',
        body: 'Información **extra**, que se podría quitar. Van **entre comas**, **no** se usa *that* y **no** se puede omitir el relativo.',
        examples: [
          ex('My brother, who lives in Canada, is an engineer.', 'Mi hermano, que vive en Canadá, es ingeniero.'),
          ex('Monterrey, which is in the north, is very hot in summer.', 'Monterrey, que está en el norte, es muy caluroso en verano.'),
          ex('My neighbour, whose dog barks all night, is moving.', 'Mi vecino, cuyo perro ladra toda la noche, se va a mudar.'),
        ],
        tip: '*My brother, **that** lives in Canada…* ✗ — con comas nunca *that*.',
      },
      {
        title: 'which para toda la idea',
        body: '**which** puede referirse a toda la frase anterior (= lo cual): *He passed all his exams, **which** surprised everyone.*',
        points: [
          '**when** para tiempo: *I remember the day when we met.*',
          '**whom** (formal) cuando el relativo es objeto de persona: *the man to whom I spoke*.',
          'Preposición al final (informal): *the house (that) I grew up **in***.',
        ],
      },
    ],
    vocab: vocab(`
      extra information | información extra
      essential | esencial
      comma | coma
      whom | a quien (formal)
      surprise | sorprender
      architect | arquitecto
      capital city | capital
      landmark | lugar emblemático
      grow up in | crecer en
      engineer | ingeniero
      which (= lo cual) | lo cual
      whose | cuyo
    `),
    practice: [
      mc('My sister, ___ is a nurse, works at night.', ['who', 'that', 'which', 'whose']),
      mc('The film ___ we saw last night was terrible.', ['that', 'who', 'where', 'whose']),
      mc('He forgot my birthday, ___ made me sad.', ['which', 'who', 'that', 'what']),
      mc('Mexico City, ___ is very big, has great museums.', ['which', 'that', 'who', 'where']),
      fill("Do you remember the day ___ we first met?", ['when', 'that']),
      fill("Ana, ___ father is a pilot, has travelled a lot.", 'whose'),
      fill('This is the house I grew up ___.', 'in'),
      match([
        ['who', 'personas'],
        ['which', 'cosas o una idea completa'],
        ['whose', 'posesión'],
        ['when', 'tiempo'],
      ]),
      order('My uncle, who lives in Spain, is coming to visit.', 'Mi tío, que vive en España, viene de visita.'),
      listen('The hotel where we stayed was next to the beach.'),
    ],
    exam: [
      mc('Elige la correcta:', ['My father, who is 60, still plays football.', 'My father, that is 60, still plays football.', 'My father who is 60, still plays football.', 'My father, which is 60, still plays football.']),
      mc('In which sentence can you omit the relative pronoun?', ['The book that I bought is great.', 'The man who called you is here.', 'My car, which is red, is old.', 'The girl who won is my cousin.']),
      mc('She arrived late, ___ annoyed the teacher.', ['which', 'that', 'who', 'what']),
      mc('Frida Kahlo, ___ paintings are famous, was born in Coyoacán.', ['whose', 'who', 'which', 'that']),
      mc('The person to ___ you should speak is the manager.', ['whom', 'who', 'which', 'that']),
      fill("Cancún, ___ is in Quintana Roo, is popular with tourists.", 'which'),
      fill('That\'s the restaurant ___ I had my first job.', 'where'),
      fill("The teacher ___ helped me most was Ms Ramos.", ['who', 'that']),
      fill('Non-defining relative clauses always go between ___. (comas)', 'commas'),
      match([
        ['landmark', 'lugar emblemático'],
        ['essential', 'esencial'],
        ['architect', 'arquitecto'],
        ['capital city', 'capital'],
      ]),
      order('I failed the test, which was a big surprise.', 'Reprobé el examen, lo cual fue una gran sorpresa.'),
      listen('The man whose car was stolen called the police.'),
    ],
  },
  {
    id: 'b1-question-tags',
    level: 'B1',
    title: 'Question tags and subject / object questions',
    titleEs: 'Question tags y preguntas de sujeto / objeto',
    category: 'grammar',
    summary: "It's cold, isn't it? You didn't call, did you?",
    goal: 'Confirmar información y hacer conversación más natural.',
    lesson: [
      {
        title: 'Cómo se forman',
        body: 'Son minipreguntas al final de la frase (como "¿verdad?" o "¿no?"). **Afirmativa → tag negativo**, **negativa → tag afirmativo**. Se repite el auxiliar.',
        table: {
          head: ['Frase', 'Tag'],
          rows: [
            ["You're Mexican,", "aren't you?"],
            ["She doesn't smoke,", 'does she?'],
            ['They went home,', "didn't they?"],
            ["You've finished,", "haven't you?"],
            ["He can swim,", "can't he?"],
            ["It won't rain,", 'will it?'],
          ],
        },
      },
      {
        title: 'Casos especiales',
        points: [
          "*I'm right, **aren't I**?* (no *amn't I*)",
          "Imperativo: *Close the door, **will you**?* / Sugerencia: *Let's go, **shall we**?*",
          "*There's a problem, **isn't there**?*",
          'Entonación: **bajando** = buscas confirmación; **subiendo** = es una pregunta real.',
        ],
      },
      {
        title: 'Preguntas de sujeto y de objeto',
        body: 'Si *Who / What* pregunta por el **sujeto**, no se usa auxiliar: *Who **called**?* Si pregunta por el **objeto**, sí: *Who **did** you **call**?*',
        examples: [
          ex('Who wrote this book?', '¿Quién escribió este libro?'),
          ex('What did you write?', '¿Qué escribiste?'),
          ex('What happened to you?', '¿Qué te pasó?'),
        ],
      },
    ],
    vocab: vocab(`
      confirm | confirmar
      check | comprobar
      tag | etiqueta / coletilla
      intonation | entonación
      rising | ascendente
      falling | descendente
      small talk | plática casual
      lovely | encantador / precioso
      awful | horrible
      by the way | por cierto
      anyway | de todos modos
      right? | ¿verdad?
    `),
    practice: [
      mc("It's a lovely day, ___?", ["isn't it", "is it", "doesn't it", "it isn't"]),
      mc("You don't like coffee, ___?", ['do you', "don't you", 'are you', 'like you']),
      mc("She's been to Paris, ___?", ["hasn't she", "isn't she", "doesn't she", "wasn't she"]),
      mc('___ ate my sandwich?', ['Who', 'Who did', 'Whom', 'Who does']),
      fill("They live in Mérida, ___ they?", "don't"),
      fill("I'm late, ___ I?", "aren't"),
      fill("Let's order a pizza, ___ we?", 'shall'),
      match([
        ["You can drive,", "can't you?"],
        ["He didn't come,", 'did he?'],
        ["There's some milk,", "isn't there?"],
        ['Open the window,', 'will you?'],
      ]),
      order("You haven't seen my keys, have you?", 'No has visto mis llaves, ¿verdad?'),
      listen("It was a great party, wasn't it?"),
    ],
    exam: [
      mc("You won't tell anyone, ___?", ['will you', "won't you", 'do you', 'are you']),
      mc("He works in a bank, ___?", ["doesn't he", "isn't he", "don't he", 'does he']),
      mc('Elige la correcta:', ['Who told you that?', 'Who did tell you that?', 'Who did told you that?', 'Who tells you that yesterday?']),
      mc('Elige la correcta:', ['What did she say?', 'What she said?', 'What did she said?', 'What says she?']),
      mc("We should leave now, ___?", ["shouldn't we", "should we", "don't we", "shall not we"]),
      fill("You were at the party, ___ you?", "weren't"),
      fill("Nobody called, ___ they? (tag con nobody)", 'did'),
      fill("Your sister can't swim, ___ she?", 'can'),
      fill("There aren't any eggs, ___ there?", 'are'),
      match([
        ['small talk', 'plática casual'],
        ['by the way', 'por cierto'],
        ['anyway', 'de todos modos'],
        ['awful', 'horrible'],
      ]),
      order('Who invented the light bulb?', '¿Quién inventó el foco?'),
      listen("You haven't forgotten my birthday, have you?"),
    ],
  },
  {
    id: 'b1-phrasal-verbs',
    level: 'B1',
    title: 'Phrasal verbs for everyday life',
    titleEs: 'Phrasal verbs de la vida diaria',
    category: 'vocabulary',
    summary: 'get up, look after, give up, turn on, find out, take off…',
    goal: 'Entender y usar los phrasal verbs más frecuentes.',
    lesson: [
      {
        title: '¿Qué es un phrasal verb?',
        body: 'Es un verbo + partícula (*up, down, on, off, out, in…*) cuyo significado suele cambiar: *look* (mirar) → *look after* (cuidar).',
      },
      {
        title: 'Separables e inseparables',
        points: [
          '**Separables** (con objeto): el objeto puede ir en medio o al final: *Turn **the TV** off* = *Turn off **the TV***. Si el objeto es pronombre, **va en medio**: *Turn **it** off* (no *turn off it*).',
          '**Inseparables**: *look after, get on (with), run into, come across*: *I look after **my sister*** / *I look after **her***.',
          '**Sin objeto**: *get up, wake up, break down, grow up*.',
        ],
        tip: '*Pick it up* ✓ / *Pick up it* ✗. Con pronombres (it, them, her) siempre en medio en los separables.',
      },
      {
        title: 'Los más útiles',
        table: {
          head: ['Phrasal verb', 'Significado'],
          rows: [
            ['give up', 'dejar (un hábito), rendirse'],
            ['look after', 'cuidar'],
            ['look for', 'buscar'],
            ['find out', 'averiguar, enterarse'],
            ['turn on / off', 'encender / apagar'],
            ['turn up / down', 'subir / bajar (volumen)'],
            ['put on / take off', 'ponerse / quitarse (ropa); take off = despegar'],
            ['get on with', 'llevarse bien con'],
            ['break down', 'descomponerse (máquina)'],
            ['run out of', 'quedarse sin'],
            ['pick up', 'recoger'],
            ['fill in', 'llenar (un formulario)'],
          ],
        },
      },
    ],
    vocab: vocab(`
      give up | dejar / rendirse
      look after | cuidar
      look up | buscar (en un diccionario)
      find out | averiguar
      put off | posponer
      carry on | continuar
      get on with | llevarse bien con
      break down | descomponerse
      turn down | rechazar / bajar el volumen
      fill in | llenar (formulario)
      pick up | recoger
      call off | cancelar
      set up | establecer / montar
      come back | regresar
      throw away | tirar (a la basura)
    `),
    practice: [
      mc('Can you ___ my cat while I\'m on holiday?', ['look after', 'look for', 'look up', 'look at']),
      mc('I want to ___ smoking.', ['give up', 'give in', 'give away', 'give back']),
      mc("It's cold. ___ your jacket.", ['Put on', 'Take off', 'Put off', 'Turn on']),
      mc('The music is too loud. Can you turn it ___?', ['down', 'up', 'off of', 'over']),
      fill("Our car broke ___ on the motorway.", 'down'),
      fill("I don't know this word. I'll look it ___ in the dictionary.", 'up'),
      fill('Please fill ___ this form.', 'in'),
      match([
        ['find out', 'averiguar'],
        ['call off', 'cancelar'],
        ['throw away', 'tirar a la basura'],
        ['carry on', 'continuar'],
        ['put off', 'posponer'],
      ]),
      order('I get on very well with my colleagues.', 'Me llevo muy bien con mis compañeros.'),
      listen('Could you pick me up at the airport?'),
    ],
    exam: [
      mc('Elige la correcta:', ['Turn it off, please.', 'Turn off it, please.', 'Turn it, please, off.', 'Off turn it, please.']),
      mc('The match was ___ because of the rain.', ['called off', 'called up', 'put on', 'given up']),
      mc("Don't ___ ! You can do it!", ['give up', 'give in up', 'put off', 'break down']),
      mc('The plane will ___ in five minutes.', ['take off', 'take on', 'put off', 'get off of']),
      mc("Let's ___ the meeting until next week.", ['put off', 'put on', 'carry on', 'set off up']),
      fill("I've just found ___ that I got the job!", 'out'),
      fill("We've run ___ of milk. Can you buy some?", 'out'),
      fill("He's looking ___ his glasses. He can't find them.", 'for'),
      fill("Don't throw those boxes ___. I need them.", 'away'),
      match([
        ['turn down', 'rechazar'],
        ['set up', 'montar / establecer'],
        ['come back', 'regresar'],
        ['get on with', 'llevarse bien con'],
      ]),
      order('She looks after her grandmother every weekend.', 'Ella cuida a su abuela cada fin de semana.'),
      listen('Please turn off your phones before the film starts.'),
    ],
  },
];
