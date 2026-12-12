import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

/** Topics added in the second round, each placed after the topic named first. */
export const part5: [string, Unit][] = [
  [
    'a2-past-continuous',
    {
      id: 'a2-could-able-to',
      level: 'A2',
      title: 'Ability in the past: could and be able to',
      titleEs: 'Habilidad en pasado: could y be able to',
      category: 'grammar',
      summary: "I could swim when I was five. I wasn't able to sleep. Will you be able to come?",
      goal: 'Hablar de lo que podías o sabías hacer antes y de lo que podrás hacer.',
      lesson: [
        {
          title: 'Could / couldn\'t: habilidad general en el pasado',
          examples: [
            ex('I could read when I was four.', 'Sabía leer cuando tenía cuatro años.'),
            ex("My grandmother couldn't drive.", 'Mi abuela no sabía manejar.'),
            ex('Could you speak English as a child?', '¿Sabías hablar inglés de niño?'),
          ],
          tip: 'Después de **could** el verbo va en forma base, sin *to*: *I could swim* (no *I could to swim*).',
        },
        {
          title: 'Be able to: para los tiempos que "can" no tiene',
          body: '**Can** solo existe en presente y **could** en pasado. Para el futuro, el presente perfecto o después de otro verbo, usa **be able to**.',
          table: {
            head: ['Tiempo', 'Ejemplo'],
            rows: [
              ['Futuro', "I'll be able to help you tomorrow."],
              ['Presente perfecto', "I haven't been able to call her."],
              ['Después de otro verbo', "I'd like to be able to play the guitar."],
              ['Pasado (un logro concreto)', 'The fire was big, but everyone was able to escape.'],
            ],
          },
        },
        {
          title: 'Un logro en una ocasión concreta',
          body: 'Para decir que **lograste** hacer algo una vez, en afirmativo no se usa *could*. Usa **was/were able to** o **managed to**. En negativo, *couldn\'t* sirve siempre.',
          examples: [
            ex('The exam was hard, but I was able to finish it.', 'El examen era difícil, pero logré terminarlo.'),
            ex('We managed to find a taxi.', 'Conseguimos encontrar un taxi.'),
            ex("I couldn't find my keys this morning.", 'No pude encontrar mis llaves esta mañana.'),
          ],
        },
      ],
      vocab: vocab(`
        could | podía / sabía | I could ride a bike at six.
        be able to | poder / ser capaz de | Will you be able to come?
        manage to | lograr / conseguir | She managed to pass the test.
        swim | nadar
        climb | escalar / trepar
        ride a bike | andar en bici
        draw | dibujar
        skill | habilidad
        learn | aprender
        practise | practicar | You need to practise every day.
        as a child | de niño
        by myself | yo solo / sin ayuda | I couldn't do it by myself.
      `),
      practice: [
        mc('When I was five, I ___ swim.', ['could', 'can', 'was able', 'could to']),
        mc("I'm sorry, I won't ___ come to your party.", ['be able to', 'can', 'could', 'able to']),
        mc("She ___ open the door because it was locked.", ["couldn't", "can't", "wasn't able", "didn't could"]),
        mc('El tren se fue, pero al final logramos subir:', ['We managed to get on.', 'We could get on.', 'We can get on.', 'We could to get on.']),
        fill("I haven't ___ able to sleep well this week.", 'been'),
        fill("I'd love to ___ able to speak Japanese.", 'be'),
        fill('Could you ___ when you were three? — No, I learned at six. (leer)', 'read'),
        match([
          ['could', 'podía'],
          ['manage to', 'lograr'],
          ['as a child', 'de niño'],
          ['by myself', 'yo solo'],
        ]),
        order('Will you be able to help me tomorrow?', '¿Podrás ayudarme mañana?'),
        listen("I couldn't swim until I was ten."),
      ],
      exam: [
        mc('Elige la correcta:', ['My father could speak three languages.', 'My father could speaks three languages.', 'My father could to speak three languages.', 'My father coulds speak three languages.']),
        mc('Futuro de "can":', ['will be able to', 'will can', 'can will', 'will could']),
        mc('Logro en una ocasión concreta (afirmativo):', ['I was able to fix the computer yesterday.', 'I could fix the computer yesterday.', 'I can fixed the computer yesterday.', 'I could fixed the computer yesterday.']),
        mc("I've ___ to contact him all day.", ["n't been able", "n't could", "n't can", "n't able"]),
        mc('"Managed to" significa…', ['logró', 'manejó', 'quiso', 'intentó sin éxito']),
        fill("She ___ walk until she was two. (no podía)", ["couldn't", 'could not']),
        fill("After the course, you'll be ___ to write emails in English.", 'able'),
        fill('The box was heavy, but we ___ to carry it upstairs. (logramos)', 'managed'),
        fill("I want to ___ able to cook for my family.", 'be'),
        match([
          ['climb', 'escalar'],
          ['draw', 'dibujar'],
          ['skill', 'habilidad'],
          ['practise', 'practicar'],
        ]),
        order("I couldn't do it by myself.", 'No pude hacerlo yo solo.'),
        listen("I wasn't able to finish my homework last night."),
      ],
    },
  ],
  [
    'a2-future-arrangements-travel',
    {
      id: 'a2-invitations',
      level: 'A2',
      title: 'Invitations and making plans',
      titleEs: 'Invitaciones y hacer planes',
      category: 'skills',
      summary: "Would you like to…? Do you fancy…? I'd love to. I'm afraid I can't. How about Saturday?",
      goal: 'Invitar a alguien, aceptar o rechazar con cortesía y quedar en un día y una hora.',
      lesson: [
        {
          title: 'Invitar',
          examples: [
            ex('Would you like to come to dinner on Friday?', '¿Te gustaría venir a cenar el viernes?'),
            ex('Do you want to go to the cinema tonight?', '¿Quieres ir al cine esta noche?'),
            ex('Do you fancy a coffee?', '¿Se te antoja un café? (británico, informal)'),
            ex("We're having a party on Saturday. Can you come?", 'Vamos a hacer una fiesta el sábado. ¿Puedes venir?'),
          ],
          tip: '**Would you like to** + verbo. **Do you fancy** + sustantivo o verbo con *-ing*: *Do you fancy going out?*',
        },
        {
          title: 'Aceptar y rechazar',
          table: {
            head: ['Aceptar', 'Rechazar con cortesía'],
            rows: [
              ["I'd love to!", "I'd love to, but I'm busy that day."],
              ['That sounds great.', "I'm afraid I can't."],
              ['Yes, why not?', "Sorry, I've got other plans."],
              ['Good idea!', 'Maybe another time?'],
            ],
          },
          tip: 'Al rechazar, da siempre una razón breve o propone otra fecha. Un *No* solo suena seco en inglés.',
        },
        {
          title: 'Quedar en día, hora y lugar',
          examples: [
            ex('Are you free on Thursday?', '¿Estás libre el jueves?'),
            ex('How about Saturday instead?', '¿Qué tal el sábado mejor?'),
            ex('What time shall we meet?', '¿A qué hora nos vemos?'),
            ex("Let's meet outside the station at seven.", 'Veámonos afuera de la estación a las siete.'),
            ex('See you then!', '¡Nos vemos entonces!'),
          ],
        },
      ],
      vocab: vocab(`
        invite | invitar | Thanks for inviting me.
        invitation | invitación
        free | libre | Are you free tomorrow?
        busy | ocupado
        plans | planes
        fancy | tener ganas / antojarse | Do you fancy a pizza?
        I'd love to | me encantaría
        I'm afraid | me temo / lo siento
        instead | en su lugar / mejor
        meet | quedar / verse
        party | fiesta
        get together | reunirse | Let's get together next week.
        another time | en otra ocasión
      `),
      practice: [
        mc('___ you like to come to my birthday party?', ['Would', 'Do', 'Will', 'Are']),
        mc('Do you fancy ___ for a walk?', ['going', 'go', 'to go', 'went']),
        mc('Rechazo cortés:', ["I'd love to, but I'm working that day.", 'No.', "I don't want.", 'No, thanks, never.']),
        mc('"How about Sunday instead?" sirve para…', ['proponer otro día', 'aceptar la invitación', 'preguntar la hora', 'decir que no te gusta el domingo']),
        fill("I'd ___ to! What time?", 'love'),
        fill("I'm ___ I can't. I've got an exam.", 'afraid'),
        fill('What time ___ we meet?', 'shall'),
        match([
          ['busy', 'ocupado'],
          ['free', 'libre'],
          ['invite', 'invitar'],
          ['instead', 'mejor / en su lugar'],
        ]),
        order("Let's meet outside the cinema at eight.", 'Veámonos afuera del cine a las ocho.'),
        listen('Are you free on Saturday evening?'),
      ],
      exam: [
        mc('Elige la correcta:', ['Would you like to have lunch with us?', 'Would you like have lunch with us?', 'Do you like to have lunch with us now?', 'Would you liking to have lunch with us?']),
        mc('"Do you fancy a coffee?" es…', ['una invitación informal', 'una queja', 'una pregunta sobre gustos generales', 'un pedido en un restaurante']),
        mc('Respuesta para aceptar:', ['That sounds great!', "I'm afraid I can't.", 'Maybe another time.', "Sorry, I've got plans."]),
        mc('"See you then!" significa…', ['¡Nos vemos entonces!', '¡Mira eso!', '¡Te veo allá ahora!', '¡Hasta nunca!']),
        mc('Do you want ___ to the beach on Sunday?', ['to go', 'go', 'going', 'goes']),
        fill('Are you ___ on Friday night? — Yes, I am. Why? (libre)', 'free'),
        fill("Sorry, I can't make it. Maybe ___ time?", 'another'),
        fill("I can't on Monday. How ___ Tuesday?", 'about'),
        fill('Thanks for ___ me! I had a great time.', 'inviting'),
        match([
          ['party', 'fiesta'],
          ['plans', 'planes'],
          ['meet', 'verse'],
          ['get together', 'reunirse'],
        ]),
        order('Would you like to come to dinner on Friday?', '¿Te gustaría venir a cenar el viernes?'),
        listen("I'd love to, but I'm busy that evening."),
      ],
    },
  ],
  [
    'a2-present-perfect-just-yet',
    {
      id: 'a2-present-perfect-past-simple',
      level: 'A2',
      title: 'Present perfect or past simple?',
      titleEs: '¿Present perfect o past simple?',
      category: 'grammar',
      summary: "I've been to Paris. I went there in 2019. Have you ever…? — Yes. When did you go?",
      goal: 'Elegir bien entre present perfect y past simple al contar experiencias.',
      lesson: [
        {
          title: 'La regla clave: ¿se dice cuándo?',
          table: {
            head: ['Present perfect', 'Past simple'],
            rows: [
              ['No dice cuándo (o el tiempo no ha terminado)', 'Dice cuándo, un momento terminado'],
              ["I've seen that film.", 'I saw it last week.'],
              ["She's lost her phone.", 'She lost it yesterday.'],
              ['ever, never, just, already, yet, this week, today', 'yesterday, last…, … ago, in 2020, when I was…'],
            ],
          },
          tip: 'Error muy común: *I have seen him yesterday.* Si dices **yesterday**, usa past simple: **I saw him yesterday.**',
        },
        {
          title: 'Una conversación típica',
          body: 'Se empieza con present perfect (experiencia en general) y se sigue con past simple (detalles concretos).',
          examples: [
            ex('Have you ever been to Mexico City?', '¿Alguna vez has estado en la Ciudad de México?'),
            ex('Yes, I have. I went there last year.', 'Sí. Fui el año pasado.'),
            ex('Did you like it?', '¿Te gustó?'),
            ex('I loved it. We visited the pyramids.', 'Me encantó. Visitamos las pirámides.'),
          ],
        },
        {
          title: 'Been vs. gone',
          points: [
            "**She's been to London.** = fue y ya volvió (experiencia).",
            "**She's gone to London.** = se fue y todavía está allá.",
          ],
        },
      ],
      vocab: vocab(`
        ever | alguna vez | Have you ever tried sushi?
        never | nunca
        ago | hace (tiempo) | I met her two years ago.
        already | ya
        yet | todavía / ya (en preguntas)
        just | acabar de
        experience | experiencia
        abroad | en el extranjero | Have you ever lived abroad?
        try | probar | I've never tried snails.
        win | ganar
        lose | perder
        break | romper | He's broken his arm.
      `),
      practice: [
        mc('I ___ that film last Saturday.', ['saw', 'have seen', 'have saw', 'seen']),
        mc('___ you ever eaten Thai food?', ['Have', 'Did', 'Do', 'Has']),
        mc('She ___ her keys. She can\'t get in.', ["'s lost", 'lose', 'losed', 'has lose']),
        mc('Have you been to Rome? — Yes. I ___ there in 2018.', ['went', 'have gone', 'have been', 'go']),
        fill('We ___ married ten years ago. (casarse)', 'got'),
        fill("I've ___ been to Canada. I'd love to go. (nunca)", 'never'),
        fill('When ___ you start learning English?', 'did'),
        match([
          ['yesterday', 'past simple'],
          ['ever', 'present perfect'],
          ['ago', 'hace (tiempo)'],
          ['yet', 'pregunta o negativo'],
        ]),
        order('Have you ever lived abroad?', '¿Alguna vez has vivido en el extranjero?'),
        listen("I've been to Paris twice. The last time was in May."),
      ],
      exam: [
        mc('Elige la correcta:', ['I saw Maria yesterday.', 'I have seen Maria yesterday.', 'I have saw Maria yesterday.', 'I did see Maria yesterday ago.']),
        mc('"He\'s gone to Spain" significa…', ['se fue y sigue allá', 'fue y ya regresó', 'nunca ha ido', 'va a ir pronto']),
        mc('Have you finished your homework ___?', ['yet', 'ago', 'yesterday', 'last night']),
        mc('Elige la correcta:', ['They have lived here since 2015.', 'They lived here since 2015 until now.', 'They have lived here in 2015.', 'They live here since 2015.']),
        mc('Did you enjoy the concert? — Yes, it ___ amazing.', ['was', 'has been', 'is been', 'have been']),
        fill('I ___ my phone. Can you help me find it? (he perdido)', ["'ve lost", 'have lost']),
        fill('My parents ___ to the USA in 1995. (se mudaron)', 'moved'),
        fill('Have you ___ been to a football match?', 'ever'),
        fill("She left two hours ___.", 'ago'),
        match([
          ['abroad', 'en el extranjero'],
          ['try', 'probar'],
          ['win', 'ganar'],
          ['already', 'ya'],
        ]),
        order('I met my best friend ten years ago.', 'Conocí a mi mejor amigo hace diez años.'),
        listen('Have you ever won a prize? Yes, I won one at school.'),
      ],
    },
  ],
  [
    'a2-have-to-must',
    {
      id: 'a2-requests-permission',
      level: 'A2',
      title: 'Requests, offers and permission',
      titleEs: 'Pedir favores, ofrecer ayuda y pedir permiso',
      category: 'skills',
      summary: 'Could you…? Can I…? May I…? Do you mind if…? Shall I…? I\'ll do it.',
      goal: 'Pedir favores y permiso con cortesía y ofrecer ayuda.',
      lesson: [
        {
          title: 'Pedir un favor',
          table: {
            head: ['Más informal', 'Más cortés'],
            rows: [
              ['Can you help me?', 'Could you help me, please?'],
              ['Can you open the window?', 'Would you mind opening the window?'],
            ],
          },
          tip: '**Would you mind** + verbo con **-ing**. Para decir que sí, se responde en negativo: *No, not at all.* (= no me molesta).',
        },
        {
          title: 'Pedir permiso',
          examples: [
            ex('Can I use your phone?', '¿Puedo usar tu teléfono?'),
            ex('Could I leave early today?', '¿Podría salir temprano hoy?'),
            ex('May I come in?', '¿Puedo pasar? (formal)'),
            ex('Do you mind if I open the window?', '¿Te molesta si abro la ventana?'),
          ],
          points: [
            'Sí: **Sure. / Of course. / Go ahead.**',
            "No: **Sorry, you can't.** / **I'm afraid not.**",
          ],
        },
        {
          title: 'Ofrecer ayuda',
          examples: [
            ex('Shall I carry your bag?', '¿Te llevo la bolsa?'),
            ex("I'll help you with that.", 'Yo te ayudo con eso.'),
            ex('Can I get you anything?', '¿Te traigo algo?'),
            ex("That's very kind of you.", 'Muy amable de tu parte.'),
          ],
          tip: 'Para ofrecer en el momento se usa **I\'ll**, no el presente: *I\'ll get it!* (no *I get it!*).',
        },
      ],
      vocab: vocab(`
        favour | favor | Can I ask you a favour?
        borrow | pedir prestado | Can I borrow your pen?
        lend | prestar | Could you lend me ten dollars?
        mind | importar / molestar | Do you mind waiting?
        of course | claro
        go ahead | adelante
        kind | amable
        carry | cargar / llevar
        turn down | bajar (volumen) | Could you turn down the music?
        pass | pasar (algo a alguien) | Could you pass the salt?
        help | ayudar
        sure | claro / seguro
      `),
      practice: [
        mc('___ you open the door for me, please?', ['Could', 'Shall', 'May', 'Do']),
        mc('Would you mind ___ the window?', ['closing', 'close', 'to close', 'closed']),
        mc('Do you mind if I sit here? — ___ (sí, adelante)', ['No, not at all.', 'Yes, I do.', 'Yes, sit.', 'I mind.']),
        mc('Ofrecer ayuda:', ['Shall I help you?', 'Do I help you?', 'Will I help you?', 'Am I help you?']),
        fill('Can I ___ your umbrella? I\'ll bring it back tomorrow. (pedir prestado)', 'borrow'),
        fill('Could you ___ me your car this weekend? (prestar)', 'lend'),
        fill("The phone's ringing. — I'___ get it!", 'll'),
        match([
          ['borrow', 'pedir prestado'],
          ['lend', 'prestar'],
          ['go ahead', 'adelante'],
          ['favour', 'favor'],
        ]),
        order('Could you pass the salt please?', '¿Me pasas la sal, por favor?'),
        listen('Do you mind if I open the window?'),
      ],
      exam: [
        mc('Forma más formal de pedir permiso:', ['May I use the bathroom?', 'Can I use the bathroom?', 'I use the bathroom?', 'Let me use bathroom.']),
        mc('Could you lend me a pen? — ___', ['Sure, here you are.', 'Yes, I could.', 'No, I lend.', 'Yes, you could.']),
        mc('Elige la correcta:', ['Would you mind waiting a moment?', 'Would you mind to wait a moment?', 'Would you mind wait a moment?', 'Would you mind waited a moment?']),
        mc('"That\'s very kind of you" se usa para…', ['agradecer un ofrecimiento', 'pedir un favor', 'negar un permiso', 'disculparse']),
        mc('Your bags look heavy. ___ carry one?', ['Shall I', 'Do I', 'Am I', 'Will I to']),
        fill('Can I ask you a ___? — Of course. (favor)', ['favour', 'favor']),
        fill('Could you turn ___ the TV? I\'m on the phone.', 'down'),
        fill("Can I come in? — Yes, go ___.", 'ahead'),
        fill("Can I park here? — I'm ___ not. It's private.", 'afraid'),
        match([
          ['carry', 'cargar'],
          ['pass', 'pasar'],
          ['kind', 'amable'],
          ['mind', 'molestar'],
        ]),
        order('Would you mind helping me with this box?', '¿Te importaría ayudarme con esta caja?'),
        listen("Could I leave early today? I've got a doctor's appointment."),
      ],
    },
  ],
  [
    'a2-shopping-indefinite',
    {
      id: 'a2-hotel-restaurant',
      level: 'A2',
      title: 'At the hotel and the restaurant',
      titleEs: 'En el hotel y en el restaurante',
      category: 'skills',
      summary: "I've got a reservation. Is breakfast included? A table for two. I'll have the… Could we have the bill?",
      goal: 'Registrarte en un hotel, pedir en un restaurante y resolver un pequeño problema.',
      lesson: [
        {
          title: 'En el hotel',
          examples: [
            ex("Hello, I've got a reservation. My name's Ana Ruiz.", 'Hola, tengo una reservación a nombre de Ana Ruiz.'),
            ex("I'd like a double room for two nights.", 'Quisiera una habitación doble por dos noches.'),
            ex('Is breakfast included?', '¿El desayuno está incluido?'),
            ex('What time is check-out?', '¿A qué hora hay que dejar la habitación?'),
            ex("The air conditioning doesn't work.", 'El aire acondicionado no funciona.'),
          ],
          points: [
            '**single room** (una cama individual), **double room** (cama matrimonial), **twin room** (dos camas).',
            '**reception** (recepción), **key card** (tarjeta-llave), **room service** (servicio a la habitación).',
          ],
        },
        {
          title: 'En el restaurante',
          examples: [
            ex('A table for four, please.', 'Una mesa para cuatro, por favor.'),
            ex('Could we see the menu, please?', '¿Podemos ver el menú, por favor?'),
            ex("I'll have the chicken, please.", 'Yo quiero el pollo, por favor.'),
            ex("What do you recommend?", '¿Qué nos recomienda?'),
            ex("I'm allergic to nuts.", 'Soy alérgico a las nueces.'),
            ex('Could we have the bill, please?', '¿Nos trae la cuenta, por favor?'),
          ],
          tip: 'Al pedir, **I\'ll have…** es lo más natural. El mesero pregunta: *Are you ready to order?* y *How would you like your steak?* (*rare, medium, well done*).',
        },
        {
          title: 'Las partes del menú',
          table: {
            head: ['Británico', 'Americano', 'Significado'],
            rows: [
              ['starter', 'appetizer', 'entrada'],
              ['main course', 'entrée', 'plato fuerte'],
              ['dessert', 'dessert', 'postre'],
              ['bill', 'check', 'cuenta'],
            ],
          },
        },
      ],
      vocab: vocab(`
        reservation | reservación | I've got a reservation.
        double room | habitación doble
        check in | registrarse | We checked in at three.
        check out | dejar el hotel
        reception | recepción
        included | incluido
        towel | toalla | Could I have an extra towel?
        starter | entrada
        main course | plato fuerte
        dessert | postre
        recommend | recomendar
        allergic | alérgico | I'm allergic to seafood.
        tip | propina
        waiter | mesero
      `),
      practice: [
        mc('Para pedir en un restaurante:', ["I'll have the fish, please.", 'I have fish.', 'Give me fish.', 'I am fish.']),
        mc('"Twin room" es…', ['habitación con dos camas', 'habitación doble matrimonial', 'habitación para gemelos', 'habitación individual']),
        mc('En EE. UU., "the bill" se dice…', ['the check', 'the ticket', 'the count', 'the pay']),
        fill('Is breakfast ___ in the price?', 'included'),
        fill("I'd like to check ___, please. Here's my key card.", 'out'),
        fill('What do you ___? — The fish is very good today.', 'recommend'),
        fill("I'm ___ to peanuts. Is there any in this dish?", 'allergic'),
        match([
          ['starter', 'entrada'],
          ['dessert', 'postre'],
          ['towel', 'toalla'],
          ['waiter', 'mesero'],
        ]),
        order('A table for two please.', 'Una mesa para dos, por favor.'),
        listen("I've got a reservation for three nights."),
      ],
      exam: [
        mc('Llegas al hotel. Dices:', ["Hi, I've got a reservation under the name Lopez.", 'Hi, I reserve myself Lopez.', 'Hi, my reservation is call Lopez.', 'Hi, I am reservation.']),
        mc('"Check-out" es…', ['la hora de dejar la habitación', 'la cuenta del restaurante', 'la recepción', 'el registro de llegada']),
        mc('How would you like your steak? — ___', ['Medium, please.', 'Very much, please.', 'With a fork.', 'Yes, I would.']),
        mc('"Main course" en EE. UU. suele llamarse…', ['entrée', 'starter', 'side', 'appetizer']),
        mc('Problema en la habitación:', ["The shower doesn't work.", "The shower don't work.", 'The shower not working is.', "The shower isn't work."]),
        fill('Could I have an extra ___? (toalla)', 'towel'),
        fill('Are you ready to ___? — Yes, I\'ll have the soup.', 'order'),
        fill('Could we have the ___, please? We\'d like to pay.', ['bill', 'check']),
        fill("We'd like a ___ room with a big bed. (doble)", 'double'),
        match([
          ['reception', 'recepción'],
          ['tip', 'propina'],
          ['included', 'incluido'],
          ['reservation', 'reservación'],
        ]),
        order('What time is breakfast served?', '¿A qué hora se sirve el desayuno?'),
        listen("I'll have the chicken and a glass of water, please."),
      ],
    },
  ],
  [
    'a2-hotel-restaurant',
    {
      id: 'a2-phone-calls',
      level: 'A2',
      title: 'Phone calls and messages',
      titleEs: 'Llamadas telefónicas y mensajes',
      category: 'skills',
      summary: "Hello, this is… Can I speak to…? Hold on. Can I take a message? I'll call back later.",
      goal: 'Hacer una llamada sencilla, dejar un recado y entender frases típicas al teléfono.',
      lesson: [
        {
          title: 'Empezar la llamada',
          examples: [
            ex("Hello, this is Pablo. Can I speak to Mr Brown, please?", 'Hola, habla Pablo. ¿Puedo hablar con el señor Brown?'),
            ex("Who's calling, please?", '¿De parte de quién?'),
            ex('Hold on, please.', 'Espere un momento, por favor.'),
            ex("I'll put you through.", 'Le comunico.'),
          ],
          tip: 'Al teléfono se dice **This is Pablo** (no *I am Pablo*) y **Is that Laura?** (no *Are you Laura?*).',
        },
        {
          title: 'Si la persona no está',
          examples: [
            ex("I'm sorry, she's not available right now.", 'Lo siento, ahora no está disponible.'),
            ex('Can I take a message?', '¿Le dejo un recado?'),
            ex('Could you ask her to call me back?', '¿Podría pedirle que me devuelva la llamada?'),
            ex("I'll call back later.", 'Vuelvo a llamar más tarde.'),
          ],
        },
        {
          title: 'Problemas en la línea',
          points: [
            "**Sorry, I can't hear you very well.** — No te escucho bien.",
            '**Could you speak up / speak more slowly, please?** — ¿Puede hablar más alto / más despacio?',
            "**You're breaking up.** — Se está cortando.",
            '**Could you repeat that, please?** — ¿Puede repetirlo?',
          ],
        },
      ],
      vocab: vocab(`
        call | llamar / llamada | I'll call you tonight.
        call back | devolver la llamada
        hold on | esperar (en línea)
        hang up | colgar | Don't hang up!
        message | mensaje / recado
        voicemail | buzón de voz | I left a voicemail.
        available | disponible
        put through | comunicar (con alguien)
        speak up | hablar más alto
        text | mandar un mensaje de texto | Text me when you arrive.
        missed call | llamada perdida
        wrong number | número equivocado | Sorry, wrong number.
      `),
      practice: [
        mc('Al teléfono, para decir quién eres:', ["This is Carla.", "I'm Carla speaking you.", 'Here Carla.', 'It am Carla.']),
        mc('"Hold on, please" significa…', ['Espere, por favor', 'Cuelgue, por favor', 'Hable más alto', 'Llame después']),
        mc('"Can I take a message?" lo dice…', ['quien contesta cuando la persona no está', 'quien llama para despedirse', 'el buzón de voz', 'quien quiere colgar']),
        fill('Could you ask him to call me ___?', 'back'),
        fill("Sorry, I can't hear you. Could you speak ___?", 'up'),
        fill("Don't hang ___! I've got one more question.", 'up'),
        match([
          ['voicemail', 'buzón de voz'],
          ['missed call', 'llamada perdida'],
          ['wrong number', 'número equivocado'],
          ['available', 'disponible'],
        ]),
        order('Can I speak to Mr Brown please?', '¿Puedo hablar con el señor Brown, por favor?'),
        listen("Who's calling, please?"),
        listen("You're breaking up. I'll call you back."),
      ],
      exam: [
        mc('Para preguntar si hablas con Laura:', ['Is that Laura?', 'Are you Laura?', 'You are Laura?', 'Laura is you?']),
        mc('"I\'ll put you through" significa…', ['Le comunico', 'Le cuelgo', 'Le devuelvo la llamada', 'Le dejo un mensaje']),
        mc('"You\'re breaking up" significa…', ['Se está cortando la llamada', 'Estás terminando conmigo', 'Estás rompiendo algo', 'Hablas muy rápido']),
        mc('Respuesta a "Can I take a message?":', ['Yes, please. Tell her Juan called.', 'Yes, take it.', 'No, I message.', 'Yes, I can.']),
        mc('Llamaste a un desconocido por error. Dices:', ['Sorry, wrong number.', 'Sorry, bad call.', 'Sorry, error phone.', 'Sorry, not you.']),
        fill("I'm sorry, Ms Lee isn't ___ at the moment. (disponible)", 'available'),
        fill('I left a message on her ___. (buzón de voz)', 'voicemail'),
        fill('___ me when you get home, OK? (mándame un mensaje)', 'Text'),
        fill('Could you ___ that, please? I didn\'t catch the number.', 'repeat'),
        match([
          ['call back', 'devolver la llamada'],
          ['hang up', 'colgar'],
          ['hold on', 'esperar'],
          ['speak up', 'hablar más alto'],
        ]),
        order("I'll call back later this afternoon.", 'Vuelvo a llamar más tarde esta tarde.'),
        listen('Hello, this is Pablo. Can I leave a message for Sarah?'),
      ],
    },
  ],
  [
    'a2-jobs-work',
    {
      id: 'a2-technology',
      level: 'A2',
      title: 'Technology and the internet',
      titleEs: 'La tecnología e internet',
      category: 'vocabulary',
      summary: 'download an app, log in, send an email, charge your phone, the Wi-Fi password',
      goal: 'Hablar de cómo usas el teléfono, la computadora e internet.',
      lesson: [
        {
          title: 'Verbos de todos los días',
          points: [
            '**download / upload** (descargar / subir) un archivo, **install** una app.',
            '**log in / log out** (iniciar / cerrar sesión), **sign up** (registrarse).',
            '**search for** something online (buscar en internet), **click on** a link.',
            '**charge** your phone (cargar), **turn on / turn off** (encender / apagar).',
            '**post** a photo (publicar), **share** (compartir), **follow** someone (seguir).',
          ],
          examples: [
            ex("My phone's dead. I need to charge it.", 'Mi teléfono se murió. Necesito cargarlo.'),
            ex("What's the Wi-Fi password?", '¿Cuál es la contraseña del wifi?'),
            ex('I downloaded a new app to learn English.', 'Descargué una app nueva para aprender inglés.'),
          ],
        },
        {
          title: 'Cosas y lugares',
          table: {
            head: ['Inglés', 'Español'],
            rows: [
              ['laptop', 'computadora portátil'],
              ['screen', 'pantalla'],
              ['keyboard', 'teclado'],
              ['charger', 'cargador'],
              ['website', 'sitio web'],
              ['attachment', 'archivo adjunto'],
              ['username / password', 'usuario / contraseña'],
            ],
          },
          tip: 'En inglés se dice **on the internet**, **online**, **on social media** y **on my phone**: *I saw it on Instagram.*',
        },
        {
          title: 'Cuando algo falla',
          examples: [
            ex("The internet isn't working.", 'El internet no funciona.'),
            ex('My laptop keeps crashing.', 'Mi laptop se traba / se cae a cada rato.'),
            ex('Have you tried turning it off and on again?', '¿Ya intentaste apagarlo y volver a prenderlo?'),
          ],
        },
      ],
      vocab: vocab(`
        download | descargar | Download the app for free.
        upload | subir (un archivo)
        log in | iniciar sesión | I can't log in.
        password | contraseña
        charge | cargar (batería)
        charger | cargador | Can I borrow your charger?
        screen | pantalla
        keyboard | teclado
        website | sitio web
        attachment | archivo adjunto | I've sent the file as an attachment.
        online | en línea
        social media | redes sociales
        battery | batería | My battery is low.
        crash | colgarse / fallar
      `),
      practice: [
        mc('Para usar tu cuenta, primero tienes que…', ['log in', 'log out', 'hang up', 'turn down']),
        mc('I saw your photo ___ Instagram.', ['on', 'in', 'at', 'by']),
        mc('"Attachment" es…', ['archivo adjunto', 'contraseña', 'conexión', 'enlace']),
        fill("My battery is low. I need to ___ my phone.", 'charge'),
        fill("What's the Wi-Fi ___? (contraseña)", 'password'),
        fill('I ___ a new app yesterday. It\'s free. (descargué)', 'downloaded'),
        fill('Click ___ the link to open the page.', 'on'),
        match([
          ['screen', 'pantalla'],
          ['keyboard', 'teclado'],
          ['charger', 'cargador'],
          ['website', 'sitio web'],
        ]),
        order("I can't log in to my account.", 'No puedo iniciar sesión en mi cuenta.'),
        listen('Have you tried turning it off and on again?'),
      ],
      exam: [
        mc('"Upload" significa…', ['subir un archivo', 'descargar', 'actualizar la página', 'borrar']),
        mc('Elige la correcta:', ['I spend two hours a day on social media.', 'I spend two hours a day in social media.', 'I spend two hours a day at social media.', 'I spend two hours a day by social media.']),
        mc('"My laptop keeps crashing" significa…', ['mi laptop falla a cada rato', 'mi laptop se cayó al piso', 'mi laptop está cargando', 'mi laptop es nueva']),
        mc('Para crear una cuenta nueva:', ['sign up', 'log out', 'turn off', 'hang up']),
        mc("Can I borrow your ___? My phone is dead.", ['charger', 'keyboard', 'password', 'website']),
        fill('Please send me the document as an ___. (adjunto)', 'attachment'),
        fill("Don't forget to log ___ when you use a public computer.", 'out'),
        fill('I ___ for the answer online. (busqué)', 'searched'),
        fill("The internet isn't ___. Can you check the router?", 'working'),
        match([
          ['battery', 'batería'],
          ['online', 'en línea'],
          ['share', 'compartir'],
          ['post', 'publicar'],
        ]),
        order('Turn off your phone during the exam.', 'Apaga tu teléfono durante el examen.'),
        listen("What's the Wi-Fi password, please?"),
      ],
    },
  ],
];
