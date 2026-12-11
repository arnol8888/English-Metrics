import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part4: Unit[] = [
  {
    id: 'a2-relative-clauses',
    level: 'A2',
    title: 'Defining relative clauses: who, which, that, where',
    titleEs: 'Oraciones de relativo: who, which, that, where',
    category: 'grammar',
    summary: 'A doctor is a person who…; the place where I was born',
    goal: 'Definir y describir personas, cosas y lugares.',
    lesson: [
      {
        title: 'Pronombres relativos',
        table: {
          head: ['Pronombre', 'Uso', 'Ejemplo'],
          rows: [
            ['who', 'personas', 'A chef is a person **who** cooks in a restaurant.'],
            ['which', 'cosas y animales', "It's a machine **which** washes clothes."],
            ['that', 'personas o cosas (informal)', 'The film **that** we saw was great.'],
            ['where', 'lugares', "That's the hospital **where** I was born."],
            ['whose', 'posesión (cuyo)', "That's the man **whose** car was stolen."],
          ],
        },
      },
      {
        title: 'Cuándo se puede omitir',
        body: 'Si el relativo es el **objeto** del verbo (va seguido de otro sujeto), se puede omitir: *The book (that) **I** read was boring.* Si es el sujeto, no: *The man **who lives** next door* (obligatorio).',
        examples: [
          ex('The woman (who) I met yesterday is a pilot.', 'La mujer que conocí ayer es piloto.'),
          ex('The bus which goes to the centre is the 42.', 'El autobús que va al centro es el 42.'),
        ],
        tip: 'No repitas el pronombre: *The car which I bought **it*** ✗ → *The car which I bought* ✓.',
      },
      {
        title: 'Para definir palabras',
        body: 'Útil cuando no recuerdas una palabra: *It\'s a thing which you use to open bottles.* (= a bottle opener). *It\'s a person who…*, *It\'s a place where…*',
      },
    ],
    vocab: vocab(`
      person | persona
      thing | cosa
      place | lugar
      neighbour | vecino
      tool | herramienta
      machine | máquina
      bottle opener | destapador
      waiter | mesero
      lifeguard | salvavidas (persona)
      plumber | plomero
      be born | nacer
      whose | cuyo
      define | definir
    `),
    practice: [
      mc('A pilot is a person ___ flies planes.', ['who', 'which', 'where', 'whose']),
      mc('This is the restaurant ___ we had our first date.', ['where', 'which', 'who', 'that it']),
      mc('A fridge is a machine ___ keeps food cold.', ['which', 'who', 'where', 'whose']),
      mc("That's the girl ___ father is a famous singer.", ['whose', 'who', 'which', "who's"]),
      fill('The man ___ lives next door is very friendly.', ['who', 'that']),
      fill('Is this the book ___ you wanted?', ['that', 'which']),
      fill('A ___ is a person who fixes pipes and toilets.', 'plumber'),
      match([
        ['A waiter is a person who', 'serves food in a restaurant.'],
        ['A library is a place where', 'you can borrow books.'],
        ['A key is a thing which', 'opens a door.'],
        ['A lifeguard is a person who', 'watches swimmers at the beach.'],
      ]),
      order('That is the house where I grew up.', 'Esa es la casa donde crecí.'),
      listen('The people who work here are very kind.'),
    ],
    exam: [
      mc('A dentist is someone ___ looks after your teeth.', ['who', 'which', 'where', 'whose']),
      mc('Elige la correcta:', ['The phone I bought is broken.', 'The phone I bought it is broken.', 'The phone who I bought is broken.', 'The phone where I bought is broken.']),
      mc('Monterrey is the city ___ I was born.', ['where', 'which', 'who', 'that']),
      mc('Elige la frase donde NO se puede omitir el relativo:', ['The woman who helped me was very nice.', 'The film that we watched was long.', 'The cake which you made is delicious.', 'The man that I saw was tall.']),
      mc("I've got a friend ___ brother plays for Tigres.", ['whose', 'who', 'that', 'which']),
      fill('A hammer is a tool ___ you use to hit nails.', ['which', 'that']),
      fill('This is the park ___ we play football on Sundays.', 'where'),
      fill('The students ___ passed the exam got a certificate.', ['who', 'that']),
      fill('A kitchen is a room ___ you cook.', 'where'),
      match([
        ['who', 'personas'],
        ['which', 'cosas'],
        ['where', 'lugares'],
        ['whose', 'posesión'],
      ]),
      order('Do you know the woman who is talking to Juan?', '¿Conoces a la mujer que está hablando con Juan?'),
      listen('This is the hotel where we stayed last summer.'),
    ],
  },
  {
    id: 'a2-town-directions',
    level: 'A2',
    title: 'Places in town and giving directions',
    titleEs: 'Lugares de la ciudad y cómo dar direcciones',
    category: 'skills',
    summary: 'turn left, go straight on, opposite, next to, Excuse me, how do I get to…?',
    goal: 'Pedir y dar indicaciones para llegar a un lugar.',
    lesson: [
      {
        title: 'Pedir indicaciones',
        examples: [
          ex('Excuse me, how do I get to the station?', 'Disculpe, ¿cómo llego a la estación?'),
          ex('Is there a bank near here?', '¿Hay un banco cerca de aquí?'),
          ex("Excuse me, where's the nearest pharmacy?", 'Disculpe, ¿dónde está la farmacia más cercana?'),
          ex('Is it far? / Can I walk there?', '¿Está lejos? / ¿Puedo ir caminando?'),
        ],
      },
      {
        title: 'Dar indicaciones',
        points: [
          '**Go straight on / ahead** (sigue derecho) **until** you get to the traffic lights.',
          '**Turn left / right** (gira a la izquierda / derecha) at the corner.',
          '**Take the second street on the right.** (Toma la segunda calle a la derecha.)',
          '**Go past** the church. (Pasa la iglesia.) **Cross** the road. (Cruza la calle.)',
          "It's **on your left**. You can't miss it. (No tiene pérdida.)",
        ],
      },
      {
        title: 'Preposiciones de lugar',
        table: {
          head: ['Inglés', 'Español'],
          rows: [
            ['next to', 'junto a'],
            ['opposite', 'enfrente de'],
            ['between', 'entre'],
            ['on the corner of', 'en la esquina de'],
            ['behind / in front of', 'detrás de / delante de'],
            ['near / far from', 'cerca de / lejos de'],
          ],
        },
        tip: '*in front of* es "delante de" (lado a lado no). Para "enfrente, cruzando la calle" se usa **opposite**.',
      },
    ],
    vocab: vocab(`
      traffic lights | semáforo
      corner | esquina
      roundabout | glorieta
      bridge | puente
      square | plaza
      town hall | ayuntamiento / presidencia municipal
      post office | oficina de correos
      bus stop | parada de autobús
      car park / parking lot | estacionamiento
      shopping centre / mall | centro comercial
      petrol station / gas station | gasolinera
      straight on | derecho / todo recto
      turn left | gira a la izquierda
      cross | cruzar
      opposite | enfrente de
      nearest | más cercano
    `),
    practice: [
      mc('Excuse me, how do I ___ to the museum?', ['get', 'go', 'arrive', 'come']),
      mc('Go ___ on until you see the bridge.', ['straight', 'right', 'direct', 'forward to']),
      mc('The bank is ___ the café and the cinema.', ['between', 'opposite to', 'among', 'next']),
      mc('The car stops at the red ___.', ['traffic lights', 'roundabout', 'corner', 'square']),
      fill('___ left at the corner and the hotel is on your right.', 'Turn'),
      fill('The pharmacy is ___ to the supermarket. (junto a)', 'next'),
      fill("It's on your left. You can't ___ it.", 'miss'),
      match([
        ['corner', 'esquina'],
        ['bridge', 'puente'],
        ['roundabout', 'glorieta'],
        ['square', 'plaza'],
      ]),
      order('Take the second street on the right.', 'Toma la segunda calle a la derecha.'),
      listen('Is there a bus stop near here?'),
    ],
    exam: [
      mc("The post office is ___ the bank. You just cross the road.", ['opposite', 'between', 'behind of', 'next']),
      mc('Elige la pregunta más educada:', ['Excuse me, could you tell me where the station is?', 'Where is station?', 'Tell me the station.', 'Station where is?']),
      mc('Go ___ the church and turn right.', ['past', 'pass', 'passed by of', 'across of']),
      mc('Where can I leave my car? — In the ___.', ['car park', 'bus stop', 'roundabout', 'town hall']),
      mc('Is it ___? — No, it\'s only five minutes on foot.', ['far', 'near', 'opposite', 'straight']),
      fill('___ the road at the traffic lights. (Cruza)', 'Cross'),
      fill("Excuse me, where's the ___ cash machine? (más cercano)", 'nearest'),
      fill('The café is on the ___ of Main Street and 5th Avenue.', 'corner'),
      fill('Go straight on ___ you get to the square. (hasta que)', 'until'),
      match([
        ['next to', 'junto a'],
        ['opposite', 'enfrente de'],
        ['behind', 'detrás de'],
        ['between', 'entre'],
      ]),
      order('Excuse me, how do I get to the train station?', 'Disculpe, ¿cómo llego a la estación de tren?'),
      listen('Turn left at the roundabout and go straight on.'),
    ],
  },
  {
    id: 'a2-shopping-indefinite',
    level: 'A2',
    title: 'Shopping, clothes and something / anything / nothing',
    titleEs: 'De compras, ropa y something / anything / nothing',
    category: 'vocabulary',
    summary: 'Can I try it on? It suits you; someone, anywhere, nobody',
    goal: 'Comprar ropa y usar pronombres indefinidos.',
    lesson: [
      {
        title: 'En la tienda',
        examples: [
          ex("Can I help you? — No thanks, I'm just looking.", '¿Le puedo ayudar? — No, gracias, solo estoy viendo.'),
          ex('Can I try it on?', '¿Me lo puedo probar?'),
          ex('Where are the changing rooms?', '¿Dónde están los probadores?'),
          ex('Do you have this in a smaller size?', '¿Tiene esto en una talla más chica?'),
          ex("It doesn't fit me. It's too big.", 'No me queda. Es demasiado grande.'),
          ex('That colour really suits you.', 'Ese color te queda muy bien.'),
          ex('Can I pay by card?', '¿Puedo pagar con tarjeta?'),
        ],
        tip: '**fit** = quedar de talla. **suit** = quedar bien (estilo, color). *It fits, but it doesn\'t suit me.*',
      },
      {
        title: 'Pronombres indefinidos',
        table: {
          head: ['', 'persona', 'cosa', 'lugar'],
          rows: [
            ['some- (afirmativas, ofrecer, pedir)', 'someone / somebody', 'something', 'somewhere'],
            ['any- (negativas y preguntas)', 'anyone / anybody', 'anything', 'anywhere'],
            ['no- (= not any)', 'no one / nobody', 'nothing', 'nowhere'],
            ['every- (todos)', 'everyone / everybody', 'everything', 'everywhere'],
          ],
        },
        examples: [
          ex("I didn't buy anything.", 'No compré nada.'),
          ex('I bought nothing.', 'No compré nada.'),
          ex('Is there anybody here?', '¿Hay alguien aquí?'),
          ex('Would you like something to drink?', '¿Quieres algo de tomar?'),
        ],
      },
      {
        title: 'Cuidado con la doble negación',
        body: 'En inglés **no** se usan dos negaciones: *I **don\'t** know **nobody*** ✗ → *I don\'t know **anybody*** ✓ o *I know **nobody*** ✓. Además, *everybody / nobody* van con verbo en singular: *Everybody **is** here.*',
      },
    ],
    vocab: vocab(`
      try on | probarse (ropa)
      changing room | probador
      size | talla
      fit | quedar (de talla)
      suit | quedar bien (estilo)
      receipt | recibo / ticket
      refund | reembolso
      exchange | cambiar (un producto)
      on sale | en oferta / rebajado
      discount | descuento
      cash | efectivo
      jacket | chamarra
      trousers / pants | pantalones
      shoes | zapatos
      dress | vestido
      sweater | suéter
    `),
    practice: [
      mc('Can I ___ these jeans on?', ['try', 'prove', 'test', 'wear']),
      mc("I'm hungry. Is there ___ to eat?", ['anything', 'something not', 'nothing', 'anywhere']),
      mc("I don't know ___ in this town.", ['anybody', 'nobody', 'somebody', 'everybody']),
      mc("These shoes don't ___. They're too small.", ['fit', 'suit', 'match', 'try']),
      fill('Where are the ___ rooms? I want to try this on.', 'changing'),
      fill('— What did you buy? — ___. Everything was too expensive.', 'Nothing'),
      fill("Let's go ___ nice for dinner. (algún lugar)", 'somewhere'),
      match([
        ['receipt', 'recibo'],
        ['refund', 'reembolso'],
        ['size', 'talla'],
        ['discount', 'descuento'],
      ]),
      order('Do you have this dress in a bigger size?', '¿Tiene este vestido en una talla más grande?'),
      listen("No thanks, I'm just looking."),
    ],
    exam: [
      mc('Elige la correcta:', ["I didn't see anyone.", "I didn't see no one.", "I didn't see nobody.", "I not saw anyone."]),
      mc('That green jacket really ___ you.', ['suits', 'fits to', 'tries', 'wears']),
      mc('___ is ready. We can start. (Todos)', ['Everybody', 'Anybody', 'Nobody', 'Somebody']),
      mc("Can I pay ___ card?", ['by', 'with the', 'in', 'on']),
      mc('I want to ___ this shirt for a smaller size.', ['exchange', 'refund', 'try', 'suit']),
      fill('I lost my keys. I looked ___ but I couldn\'t find them. (por todas partes)', 'everywhere'),
      fill('Has ___ seen my phone? (alguien)', ['anybody', 'anyone']),
      fill('These trainers are on ___. They\'re 30% cheaper.', 'sale'),
      fill('Please keep the ___ in case you want to return it.', 'receipt'),
      match([
        ['somewhere', 'algún lugar'],
        ['nowhere', 'ningún lugar'],
        ['something', 'algo'],
        ['nobody', 'nadie'],
      ]),
      order('Excuse me, can I try these shoes on?', 'Disculpe, ¿me puedo probar estos zapatos?'),
      listen('Would you like something to drink?'),
    ],
  },
  {
    id: 'a2-jobs-work',
    level: 'A2',
    title: 'Jobs, work and making phone calls',
    titleEs: 'Trabajos, el trabajo y llamadas telefónicas',
    category: 'vocabulary',
    summary: 'What do you do? I work for / in / as; Can I leave a message?',
    goal: 'Hablar de tu trabajo y manejar una llamada sencilla.',
    lesson: [
      {
        title: 'Hablar del trabajo',
        examples: [
          ex('What do you do? — I\'m a nurse.', '¿A qué te dedicas? — Soy enfermera.'),
          ex('I work for a big company.', 'Trabajo para una empresa grande.'),
          ex('I work in marketing / in a hospital.', 'Trabajo en mercadotecnia / en un hospital.'),
          ex('I work as a translator.', 'Trabajo como traductor.'),
          ex("I'm unemployed / retired / self-employed.", 'Estoy desempleado / jubilado / trabajo por mi cuenta.'),
        ],
        tip: 'Con profesiones se usa **a / an**: *I\'m **an** engineer.* (En español decimos "soy ingeniero", sin artículo.)',
      },
      {
        title: 'Condiciones de trabajo',
        points: [
          '*full-time / part-time* (tiempo completo / medio tiempo)',
          '*salary* (sueldo), *earn* (ganar dinero), *boss* (jefe), *colleague* (compañero de trabajo)',
          '*apply for a job* (solicitar un empleo), *get a job*, *lose your job*, *get promoted* (ascender), *quit* (renunciar)',
        ],
      },
      {
        title: 'Al teléfono',
        examples: [
          ex('Hello, could I speak to Mr Ruiz, please?', 'Hola, ¿podría hablar con el Sr. Ruiz, por favor?'),
          ex('Who\'s calling, please?', '¿De parte de quién?'),
          ex("Hold on, please. / I'll put you through.", 'Un momento, por favor. / Le comunico.'),
          ex("I'm afraid he's not available. Can I take a message?", 'Me temo que no está disponible. ¿Quiere dejar un recado?'),
          ex('Could you ask him to call me back?', '¿Le podría pedir que me devuelva la llamada?'),
        ],
      },
    ],
    vocab: vocab(`
      job | trabajo (puesto)
      work | trabajo (actividad) / trabajar
      company | empresa
      boss | jefe
      colleague | compañero de trabajo
      salary | sueldo
      earn | ganar (dinero)
      full-time | tiempo completo
      part-time | medio tiempo
      apply for | solicitar
      interview | entrevista
      retired | jubilado
      unemployed | desempleado
      quit | renunciar
      call back | devolver la llamada
      leave a message | dejar un recado
    `),
    practice: [
      mc("What do you ___? — I'm a teacher.", ['do', 'work', 'make', 'job']),
      mc("She's ___ engineer.", ['an', 'a', 'the', '—']),
      mc('I work ___ a software company.', ['for', 'as', 'of', 'at the as']),
      mc("He's 70 and doesn't work anymore. He's ___.", ['retired', 'unemployed', 'part-time', 'promoted']),
      fill("I'm going to ___ for a job at the bank. (solicitar)", 'apply'),
      fill("Who's ___, please? — It's Laura Díaz.", 'calling'),
      fill('Could you ask her to call me ___?', 'back'),
      match([
        ['boss', 'jefe'],
        ['colleague', 'compañero de trabajo'],
        ['salary', 'sueldo'],
        ['interview', 'entrevista'],
      ]),
      order('Can I leave a message for Mr Ruiz?', '¿Puedo dejar un recado para el Sr. Ruiz?'),
      listen('I work part-time in a coffee shop.'),
    ],
    exam: [
      mc('Elige la correcta:', ["I'm a doctor.", "I'm doctor.", 'I am the doctor of profession.', 'I doctor.']),
      mc('She works ___ a receptionist in a hotel.', ['as', 'like', 'for', 'of']),
      mc('Hold ___, please. I\'ll put you through.', ['on', 'up', 'off', 'in']),
      mc('He decided to ___ his job and travel the world.', ['quit', 'earn', 'apply', 'retire of']),
      mc('Lawyers usually ___ a lot of money.', ['earn', 'win', 'gain', 'pay']),
      fill("I've got a job ___ next Monday. I'm nervous! (entrevista)", 'interview'),
      fill("I'm afraid she's not here. Can I take a ___?", 'message'),
      fill('My sister works ___ time, from 9 to 6. (tiempo completo)', 'full'),
      fill('After five years he got ___ to manager. (ascendido)', 'promoted'),
      match([
        ['unemployed', 'desempleado'],
        ['self-employed', 'trabaja por su cuenta'],
        ['part-time', 'medio tiempo'],
        ['retired', 'jubilado'],
      ]),
      order('Could I speak to the manager, please?', '¿Podría hablar con el gerente, por favor?'),
      listen("I'm sorry, he's in a meeting. Can he call you back?"),
    ],
  },
  {
    id: 'a2-weather-adjectives-ed-ing',
    level: 'A2',
    title: 'Weather, feelings and -ed / -ing adjectives',
    titleEs: 'El clima, sentimientos y adjetivos en -ed / -ing',
    category: 'vocabulary',
    summary: "It's sunny / foggy; bored vs boring, interested vs interesting",
    goal: 'Hablar del clima y de cómo te sientes sin confundir -ed y -ing.',
    lesson: [
      {
        title: 'El clima',
        table: {
          head: ['Sustantivo', 'Adjetivo', 'Ejemplo'],
          rows: [
            ['sun', 'sunny', "It's sunny today."],
            ['rain', 'rainy', "It's raining. / It's a rainy day."],
            ['cloud', 'cloudy', "It's cloudy."],
            ['wind', 'windy', "It's windy."],
            ['fog', 'foggy', "It's foggy."],
            ['snow', 'snowy', "It's snowing."],
          ],
        },
        points: ['Temperatura: *freezing* (helando) < *cold* < *cool* (fresco) < *warm* (templado) < *hot* < *boiling* (hirviendo)', "*What's the weather like?* = ¿Cómo está el clima?", '*storm* (tormenta), *thunder* (trueno), *lightning* (relámpago)'],
      },
      {
        title: 'Adjetivos -ed y -ing',
        body: '**-ed** describe cómo se **siente** una persona. **-ing** describe la cosa o persona que **causa** el sentimiento.',
        table: {
          head: ['-ed (sentimiento)', '-ing (causa)'],
          rows: [
            ["I'm **bored**. (aburrido)", 'The film is **boring**. (aburrida)'],
            ["She's **interested** in art.", 'Art is **interesting**.'],
            ["We were **tired**.", 'The journey was **tiring**.'],
            ["I'm **excited**!", "It's an **exciting** game."],
            ["He was **surprised**.", 'The news was **surprising**.'],
            ["I'm **confused**.", 'The instructions are **confusing**.'],
          ],
        },
        tip: '*I\'m boring* significa "soy aburrido" (¡una persona que aburre a otros!). Para decir que te aburres: *I\'m **bored***.',
      },
    ],
    vocab: vocab(`
      sunny | soleado
      cloudy | nublado
      windy | con viento
      foggy | con niebla
      storm | tormenta
      thunder | trueno
      lightning | relámpago
      freezing | helando
      warm | templado / cálido
      weather forecast | pronóstico del tiempo
      bored | aburrido (sentirse)
      boring | aburrido (que aburre)
      excited | emocionado
      worried | preocupado
      embarrassed | avergonzado
      relaxing | relajante
    `),
    practice: [
      mc("What's the weather ___?", ['like', 'as', 'how', 'is']),
      mc("This class is so ___. I want to sleep.", ['boring', 'bored', 'bore', 'boredom']),
      mc("I'm very ___ in history.", ['interested', 'interesting', 'interest', 'interests']),
      mc("Take your coat. It's ___ outside! (-5°C)", ['freezing', 'warm', 'boiling', 'cool']),
      fill("I can't see the road. It's very ___. (niebla)", 'foggy'),
      fill('The trip was long and ___ (tire).', 'tiring'),
      fill('According to the weather ___, it will rain tomorrow.', 'forecast'),
      match([
        ['thunder', 'trueno'],
        ['lightning', 'relámpago'],
        ['storm', 'tormenta'],
        ['cloudy', 'nublado'],
      ]),
      order("I'm so excited about the holidays!", '¡Estoy muy emocionado por las vacaciones!'),
      listen("It's cold and windy today."),
    ],
    exam: [
      mc('The instructions were very ___. I didn\'t understand anything.', ['confusing', 'confused', 'confuse', 'confusion']),
      mc('She was ___ when she fell in front of everyone.', ['embarrassed', 'embarrassing', 'embarrass', 'embarrasses']),
      mc('Elige la correcta:', ["It's raining a lot.", "It's raining much.", 'Is raining a lot.', 'It rains now a lot.']),
      mc('A day at the spa is very ___.', ['relaxing', 'relaxed', 'relax', 'relaxes']),
      mc('My parents are ___ because I came home late.', ['worried', 'worrying', 'worry', 'worries']),
      fill('The match was really ___ (excite)!', 'exciting'),
      fill("I'm ___ (bore). Let's do something fun.", 'bored'),
      fill('It\'s very ___ today. Look at the sun! (soleado)', 'sunny'),
      fill('The news was very ___ (surprise). Nobody expected it.', 'surprising'),
      match([
        ['freezing', 'helando'],
        ['warm', 'templado'],
        ['windy', 'con viento'],
        ['foggy', 'con niebla'],
      ]),
      order("What's the weather like in Monterrey?", '¿Cómo es el clima en Monterrey?'),
      listen('I was really surprised by the result.'),
    ],
  },
];
