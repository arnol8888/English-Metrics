import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

/** Topics added in the second round, each placed after the topic named first. */
export const part5: [string, Unit][] = [
  [
    'a1-numbers',
    {
      id: 'a1-personal-info',
      level: 'A1',
      title: 'Personal information and filling in forms',
      titleEs: 'Datos personales y formularios',
      category: 'skills',
      summary: "What's your address? first name, surname, phone number, email, date of birth",
      goal: 'Dar y pedir datos personales y llenar un formulario sencillo.',
      lesson: [
        {
          title: 'Preguntas para pedir datos',
          examples: [
            ex("What's your first name?", '¿Cuál es tu nombre?'),
            ex("What's your surname?", '¿Cuál es tu apellido?'),
            ex('How do you spell that?', '¿Cómo se escribe?'),
            ex("What's your phone number?", '¿Cuál es tu número de teléfono?'),
            ex("What's your email address?", '¿Cuál es tu correo electrónico?'),
            ex('Where do you live?', '¿Dónde vives?'),
            ex('When is your birthday?', '¿Cuándo es tu cumpleaños?'),
          ],
          tip: 'En inglés se dice **What\'s your name?**, no *How is your name?* (eso pregunta cómo está tu nombre).',
        },
        {
          title: 'Cómo se dicen los datos',
          points: [
            'Teléfonos: número por número. El 0 se dice **oh** o **zero**: *eight one, oh, five…*',
            'Dos números iguales seguidos: **double**: 77 = *double seven*.',
            'Correos: **@** = *at*, **.** = *dot*: *ana dot lopez at mail dot com*.',
            'Direcciones: el número va primero: *25 Oak Street* (*twenty-five Oak Street*).',
          ],
        },
        {
          title: 'Un formulario típico',
          table: {
            head: ['Campo', 'Significado'],
            rows: [
              ['First name', 'Nombre'],
              ['Surname / Last name', 'Apellido'],
              ['Date of birth', 'Fecha de nacimiento'],
              ['Nationality', 'Nacionalidad'],
              ['Address', 'Dirección'],
              ['Postcode / ZIP code', 'Código postal'],
              ['Marital status', 'Estado civil'],
              ['Signature', 'Firma'],
            ],
          },
          tip: '**Mr** (señor), **Mrs** (señora casada), **Ms** (señora o señorita, la opción neutral), **Miss** (señorita).',
        },
      ],
      vocab: vocab(`
        first name | nombre | My first name is Laura.
        surname | apellido | Her surname is García.
        address | dirección | My address is 12 Park Road.
        phone number | número de teléfono | Can I have your phone number?
        email address | correo electrónico | What's your email address?
        date of birth | fecha de nacimiento | Write your date of birth here.
        age | edad
        single | soltero
        married | casado
        postcode | código postal
        form | formulario | Please fill in this form.
        spell | deletrear | How do you spell your name?
        sign | firmar | Sign here, please.
      `),
      practice: [
        mc('¿Cómo preguntas el nombre de alguien?', ["What's your name?", 'How is your name?', 'Who is your name?', 'What your name?']),
        mc('"Surname" significa…', ['apellido', 'nombre', 'apodo', 'firma']),
        mc('¿Cómo se lee 77 en un teléfono?', ['double seven', 'two seven', 'seven twice', 'seventy-seven twice']),
        fill('How do you ___ your surname? — G-A-R-C-I-A.', 'spell'),
        fill("What's your email ___? — It's ana at mail dot com.", 'address'),
        fill('Please ___ in this form.', 'fill'),
        match([
          ['@', 'at'],
          ['.', 'dot'],
          ['0', 'oh'],
          ['Mr', 'señor'],
        ]),
        order('What is your phone number?', '¿Cuál es tu número de teléfono?', ["What's your phone number?"]),
        listen('My date of birth is the third of May.'),
        listen('I live at twenty-five Oak Street.'),
      ],
      exam: [
        mc('"Date of birth" es…', ['fecha de nacimiento', 'fecha de hoy', 'día festivo', 'cumpleaños de un amigo']),
        mc('Tratamiento neutral para una mujer:', ['Ms', 'Mr', 'Mrs', 'Sir']),
        mc('¿Cómo se dice un correo en voz alta?', ['juan dot perez at mail dot com', 'juan point perez arroba mail point com', 'juan dot perez in mail dot com', 'juan perez on mail com']),
        mc('Elige la pregunta correcta:', ['Where do you live?', 'Where you live?', 'Where are you live?', 'Where does you live?']),
        mc('"Married" significa…', ['casado', 'soltero', 'divorciado', 'novio']),
        fill("What's your ___? — It's 5 Lake Road, Monterrey.", 'address'),
        fill("___ is your birthday? — It's on 4th July.", 'When'),
        fill('Please ___ your name at the bottom of the page.', 'sign'),
        fill("What's your first name? — Carlos. And your ___? — Ruiz.", ['surname', 'last name']),
        match([
          ['first name', 'nombre'],
          ['surname', 'apellido'],
          ['postcode', 'código postal'],
          ['signature', 'firma'],
        ]),
        order('How do you spell your surname?', '¿Cómo se escribe tu apellido?'),
        listen('My phone number is double five, three, oh, eight.'),
      ],
    },
  ],
  [
    'a1-possessives-family',
    {
      id: 'a1-have-got',
      level: 'A1',
      title: 'Have got and describing people',
      titleEs: 'Have got y cómo describir personas',
      category: 'grammar',
      summary: "I've got brown eyes. She hasn't got a car. Has he got…? tall, short, friendly",
      goal: 'Describir el aspecto y el carácter de una persona y hablar de lo que tienes.',
      lesson: [
        {
          title: 'Have got = tener',
          body: 'En inglés británico es muy común **have got** para posesiones, familia y aspecto físico. Significa lo mismo que *have*.',
          table: {
            head: ['', 'Afirmativo', 'Negativo', 'Pregunta'],
            rows: [
              ['I / you / we / they', "I've got a sister.", "I haven't got a car.", 'Have you got a pet?'],
              ['he / she / it', "She's got long hair.", "He hasn't got a job.", 'Has she got children?'],
            ],
          },
          tip: "Respuestas cortas: **Yes, I have.** / **No, she hasn't.** No se dice *Yes, I have got.*",
        },
        {
          title: 'Aspecto físico',
          points: [
            'Altura y cuerpo: **tall** (alto), **short** (bajo), **slim** (delgado), **of medium height** (de estatura media).',
            'Pelo: **long / short**, **straight / curly / wavy**, **blond / dark / red / grey**.',
            'Ojos: **blue / brown / green eyes**. Otros: **a beard** (barba), **glasses** (lentes).',
          ],
          examples: [
            ex("She's got short curly hair and green eyes.", 'Tiene el pelo corto y rizado y los ojos verdes.'),
            ex("He's tall and he's got a beard.", 'Es alto y tiene barba.'),
          ],
          tip: 'Ojo: altura y cuerpo van con **be** (*He is tall*). Pelo, ojos y barba van con **have got** (*He has got a beard*).',
        },
        {
          title: 'Carácter',
          points: [
            '**friendly** (amigable), **kind** (amable), **funny** (gracioso), **shy** (tímido).',
            '**clever** (listo), **lazy** (flojo), **hard-working** (trabajador), **quiet** (callado).',
            'Para preguntar: **What does she look like?** (aspecto) / **What is she like?** (carácter).',
          ],
        },
      ],
      vocab: vocab(`
        tall | alto | My brother is very tall.
        short | bajo / corto
        slim | delgado
        curly hair | pelo rizado | She's got curly hair.
        straight hair | pelo lacio
        blond | rubio
        beard | barba | My dad has got a beard.
        glasses | lentes | I wear glasses.
        friendly | amigable | Our neighbours are very friendly.
        shy | tímido
        funny | gracioso
        hard-working | trabajador
        lazy | flojo
        look like | parecerse / verse | What does your sister look like?
      `),
      practice: [
        mc("She ___ got two brothers.", ['has', 'have', 'is', 'does']),
        mc('___ you got a car?', ['Have', 'Has', 'Do', 'Are']),
        mc("He ___ got a beard.", ["hasn't", "haven't", "doesn't", "isn't"]),
        mc('Para preguntar por el aspecto físico:', ['What does he look like?', 'What is he like?', 'How is he like?', 'What does he like?']),
        fill("I've got blue ___. (ojos)", 'eyes'),
        fill("My sister is very ___. She never talks in class. (tímida)", 'shy'),
        fill('Has your dog got a long tail? — Yes, it ___.', 'has'),
        match([
          ['curly', 'rizado'],
          ['slim', 'delgado'],
          ['kind', 'amable'],
          ['lazy', 'flojo'],
        ]),
        order("She has got long dark hair.", 'Ella tiene el pelo largo y oscuro.', ["She's got long dark hair."]),
        listen("He's tall and he's got glasses."),
      ],
      exam: [
        mc('Elige la correcta:', ["My parents have got a small house.", 'My parents has got a small house.', 'My parents have a got small house.', 'My parents got have a small house.']),
        mc('Has she got any children? — No, she ___.', ["hasn't", "haven't", "isn't", "doesn't"]),
        mc('"What is she like?" pregunta por…', ['su carácter', 'su aspecto', 'sus gustos', 'su trabajo']),
        mc('Elige la correcta:', ['He is tall.', 'He has got tall.', 'He have tall.', 'He is got tall.']),
        mc('"Hard-working" significa…', ['trabajador', 'difícil', 'cansado', 'trabajo duro']),
        fill("We ___ got a garden. (no tenemos)", ["haven't", 'have not']),
        fill("___ your brother got a girlfriend?", 'Has'),
        fill("My grandfather has got a white ___. (barba)", 'beard'),
        fill("I can't see well without my ___. (lentes)", 'glasses'),
        match([
          ['friendly', 'amigable'],
          ['funny', 'gracioso'],
          ['tall', 'alto'],
          ['straight', 'lacio'],
        ]),
        order('What does your best friend look like?', '¿Cómo es físicamente tu mejor amigo?'),
        listen("She's got short blond hair and brown eyes."),
      ],
    },
  ],
  [
    'a1-have-got',
    {
      id: 'a1-possessive-pronouns',
      level: 'A1',
      title: "Whose is it? Possessive pronouns",
      titleEs: 'Whose? y los pronombres posesivos (mine, yours…)',
      category: 'grammar',
      summary: "Whose bag is this? It's mine. Is this yours? It's not hers, it's his.",
      goal: 'Preguntar y decir de quién es algo.',
      lesson: [
        {
          title: 'Adjetivo posesivo vs. pronombre posesivo',
          body: 'El **adjetivo** va antes de un sustantivo (*my bag*). El **pronombre** sustituye al sustantivo (*It\'s mine*).',
          table: {
            head: ['Adjetivo', 'Pronombre', 'Ejemplo'],
            rows: [
              ['my', 'mine', "This pen is **mine**."],
              ['your', 'yours', 'Is this coat **yours**?'],
              ['his', 'his', 'The red car is **his**.'],
              ['her', 'hers', "That phone isn't **hers**."],
              ['our', 'ours', 'The big house is **ours**.'],
              ['their', 'theirs', 'Those bikes are **theirs**.'],
            ],
          },
          tip: 'Nunca lleva apóstrofo: **yours**, **hers**, **ours**, **theirs** (no *your\'s*).',
        },
        {
          title: 'Whose? (¿de quién?)',
          examples: [
            ex('Whose keys are these?', '¿De quién son estas llaves?'),
            ex("They're Maria's.", 'Son de María.'),
            ex("Whose is this umbrella? — It's mine.", '¿De quién es este paraguas? — Es mío.'),
          ],
          tip: "No confundas **whose** (de quién) con **who's** (= who is, quién es). Suenan igual.",
        },
      ],
      vocab: vocab(`
        whose | de quién | Whose phone is ringing?
        mine | mío | That seat is mine.
        yours | tuyo / suyo (de usted) | Is this yours?
        his | suyo (de él)
        hers | suyo (de ella)
        ours | nuestro
        theirs | suyo (de ellos)
        keys | llaves
        umbrella | paraguas
        wallet | cartera
        belong to | pertenecer a | This bag belongs to my mum.
        lost property | objetos perdidos
      `),
      practice: [
        mc("This isn't my coffee. ___ is the black one.", ['Mine', 'My', 'Me', 'I']),
        mc('___ bag is this?', ['Whose', "Who's", 'Who', 'Which of']),
        mc("Is this Ana's book? — Yes, it's ___.", ['hers', 'her', "her's", 'she']),
        mc('Elige la correcta:', ['The house is ours.', "The house is our's.", 'The house is our.', 'The house is us.']),
        fill("These aren't our seats. ___ are in row 5. (los nuestros)", 'Ours'),
        fill("Is this pen ___? — No, it isn't mine. (tuyo)", 'yours'),
        fill('___ jacket is this? — It\'s Tom\'s.', 'Whose'),
        match([
          ['my', 'mine'],
          ['her', 'hers'],
          ['their', 'theirs'],
          ['your', 'yours'],
        ]),
        order('Whose umbrella is this?', '¿De quién es este paraguas?'),
        listen("It isn't mine. I think it's his."),
      ],
      exam: [
        mc("Those children are ___. (de ellos)", ['theirs', 'their', "their's", 'them']),
        mc('"Who\'s" significa…', ['who is', 'whose', 'who has got only', 'of who']),
        mc('Elige la correcta:', ['Is this wallet yours?', "Is this wallet your's?", 'Is this wallet your?', 'Is this yours wallet?']),
        mc('This car is ___. (de él)', ['his', 'him', 'he', "his's"]),
        mc("Whose are these shoes? — They're ___.", ["Paul's", 'Paul', 'of Paul', "Pauls'"]),
        fill("That's not your drink. It's ___! (mío)", 'mine'),
        fill('The blue house is ___. We live there. (nuestra)', 'ours'),
        fill("This phone ___ to my sister. (pertenece)", 'belongs'),
        fill('Is that her bag? — Yes, it\'s ___.', 'hers'),
        match([
          ['whose', 'de quién'],
          ['keys', 'llaves'],
          ['wallet', 'cartera'],
          ['umbrella', 'paraguas'],
        ]),
        order('Are these keys yours or mine?', '¿Estas llaves son tuyas o mías?'),
        listen('Whose jacket is on the chair?'),
      ],
    },
  ],
  [
    'a1-food',
    {
      id: 'a1-cafe',
      level: 'A1',
      title: 'At the café: ordering and paying',
      titleEs: 'En la cafetería: pedir y pagar',
      category: 'skills',
      summary: "Can I have a coffee, please? How much is it? Here you are. Eat in or take away?",
      goal: 'Pedir algo de comer o beber, preguntar el precio y pagar.',
      lesson: [
        {
          title: 'Pedir',
          examples: [
            ex('Can I have a black coffee, please?', '¿Me da un café negro, por favor?'),
            ex("I'd like a cheese sandwich, please.", 'Quisiera un sándwich de queso, por favor.'),
            ex('A bottle of water, please.', 'Una botella de agua, por favor.'),
            ex("That's all, thanks.", 'Es todo, gracias.'),
          ],
          tip: 'En inglés no se dice *Give me a coffee* (suena brusco). Usa **Can I have…?** o **I\'d like…**',
        },
        {
          title: 'Lo que dice el mesero',
          points: [
            '**What can I get you?** — ¿Qué le sirvo?',
            '**Anything else?** — ¿Algo más?',
            '**Eat in or take away?** (EE. UU.: *For here or to go?*) — ¿Para aquí o para llevar?',
            '**Small, medium or large?** — ¿Chico, mediano o grande?',
            '**Here you are.** — Aquí tiene.',
          ],
        },
        {
          title: 'Precios y pagar',
          points: [
            '**How much is it?** / **How much is that?** — ¿Cuánto es?',
            '$4.50 = *four dollars fifty* (o *four fifty*). £2.99 = *two pounds ninety-nine*.',
            '**Can I pay by card?** — ¿Puedo pagar con tarjeta? / **in cash** — en efectivo.',
            '**Keep the change.** — Quédese con el cambio.',
          ],
        },
      ],
      vocab: vocab(`
        menu | menú
        order | pedir | Are you ready to order?
        coffee | café
        tea | té
        juice | jugo
        sandwich | sándwich
        cake | pastel
        bill | cuenta | Can we have the bill, please?
        price | precio
        cash | efectivo | Can I pay in cash?
        card | tarjeta
        change | cambio (dinero) | Here's your change.
        take away | para llevar
        receipt | recibo / ticket
      `),
      practice: [
        mc('Forma educada de pedir:', ['Can I have a tea, please?', 'Give me a tea.', 'I want tea now.', 'Tea for me give.']),
        mc('"Anything else?" significa…', ['¿Algo más?', '¿Otra cosa diferente?', '¿Nada?', '¿Algo de comer?']),
        mc('¿Cómo preguntas el precio?', ['How much is it?', 'How many is it?', 'What cost?', 'How much it costs?']),
        fill("I'd ___ an orange juice, please.", 'like'),
        fill('Can I pay by ___? (tarjeta)', 'card'),
        fill("Eat in or take ___?", 'away'),
        match([
          ['bill', 'cuenta'],
          ['change', 'cambio'],
          ['cash', 'efectivo'],
          ['receipt', 'recibo'],
        ]),
        order('Can we have the bill please?', '¿Nos trae la cuenta, por favor?'),
        listen('A medium latte to take away, please.'),
        listen("That's six dollars fifty."),
      ],
      exam: [
        mc('El mesero dice "What can I get you?". Respondes:', ['A cappuccino, please.', 'Yes, you can.', "I'm fine, thanks.", "It's six dollars."]),
        mc('"For here or to go?" es la versión…', ['americana de "Eat in or take away?"', 'británica de "Anything else?"', 'formal de "Here you are"', 'informal de "How much is it?"']),
        mc('$3.25 se dice…', ['three dollars twenty-five', 'three twenty-five dollars cents', 'three point twenty-five dollar', 'three and twenty-five']),
        mc('"Keep the change" significa…', ['Quédese con el cambio', 'Cambie el pedido', 'Guarde el recibo', 'Cambie de mesa']),
        mc('Elige la correcta:', ["I'd like a piece of cake, please.", "I'd like piece of cake, please.", "I like a piece of cake, please.", "I'd like a cake piece, please."]),
        fill('Can I have the ___, please? (cuenta)', 'bill'),
        fill("Here you ___. — Thank you!", 'are'),
        fill("How ___ is the chocolate cake? — It's four dollars.", 'much'),
        fill('Can I pay in ___? (efectivo)', 'cash'),
        match([
          ['small', 'chico'],
          ['medium', 'mediano'],
          ['large', 'grande'],
          ['bottle', 'botella'],
        ]),
        order('Are you ready to order?', '¿Están listos para pedir?'),
        listen("That's all, thanks. Can I pay by card?"),
      ],
    },
  ],
  [
    'a1-can',
    {
      id: 'a1-transport',
      level: 'A1',
      title: 'Transport: getting around town',
      titleEs: 'Transporte: cómo moverse por la ciudad',
      category: 'vocabulary',
      summary: 'by bus, on foot, take the train, How long does it take? a return ticket',
      goal: 'Decir cómo vas a los lugares, comprar un boleto y preguntar cuánto tarda.',
      lesson: [
        {
          title: 'Medios de transporte',
          points: [
            '**by** + transporte: *by bus, by car, by train, by plane, by bike, by taxi, by metro / underground*.',
            'Excepción: **on foot** (a pie). *I go to work on foot.* = *I walk to work.*',
            'Con verbos: **take** the bus / a taxi, **drive** a car, **ride** a bike, **catch / miss** the train.',
          ],
          tip: 'Si hay un posesivo, no se usa *by*: *by car* pero **in my car**; *by bike* pero **on my bike**.',
        },
        {
          title: '¿Cuánto tarda?',
          examples: [
            ex('How do you get to work?', '¿Cómo llegas al trabajo?'),
            ex('I usually take the metro.', 'Normalmente tomo el metro.'),
            ex('How long does it take?', '¿Cuánto tiempo tarda?'),
            ex('It takes about twenty minutes.', 'Tarda unos veinte minutos.'),
          ],
        },
        {
          title: 'Comprar un boleto',
          examples: [
            ex('A single to Boston, please.', 'Un boleto sencillo a Boston, por favor.'),
            ex('A return ticket, please.', 'Un boleto de ida y vuelta, por favor.'),
            ex('What time does the next train leave?', '¿A qué hora sale el siguiente tren?'),
            ex('Which platform is it?', '¿De qué andén sale?'),
          ],
          tip: 'En EE. UU.: *one-way* (sencillo) y *round-trip* (ida y vuelta).',
        },
      ],
      vocab: vocab(`
        bus stop | parada de autobús | The bus stop is near my house.
        train station | estación de tren
        airport | aeropuerto
        ticket | boleto
        single ticket | boleto sencillo
        return ticket | boleto de ida y vuelta
        platform | andén
        timetable | horario | Check the timetable.
        catch | alcanzar / tomar | I need to catch the 8 o'clock bus.
        miss | perder (el transporte) | I missed the train.
        on foot | a pie
        traffic | tráfico
        get on / get off | subir / bajar | Get off at the next stop.
      `),
      practice: [
        mc('I go to school ___ bus.', ['by', 'on', 'in', 'with']),
        mc('I walk to work. = I go to work ___ foot.', ['on', 'by', 'in', 'with']),
        mc('How long ___ it take?', ['does', 'is', 'do', 'has']),
        fill('It ___ about thirty minutes by car.', 'takes'),
        fill("Hurry up or we'll ___ the train! (perder)", 'miss'),
        fill('A ___ ticket, please. I want to come back tomorrow. (ida y vuelta)', 'return'),
        match([
          ['platform', 'andén'],
          ['timetable', 'horario'],
          ['bus stop', 'parada'],
          ['traffic', 'tráfico'],
        ]),
        order('How do you get to the airport?', '¿Cómo llegas al aeropuerto?'),
        listen('Get off at the next stop.'),
        listen('What time does the next bus leave?'),
      ],
      exam: [
        mc('Elige la correcta:', ['She goes to work in her car.', 'She goes to work by her car.', 'She goes to work on her car.', 'She goes to work with car her.']),
        mc('"I missed the bus" significa…', ['Perdí el autobús', 'Extrañé el autobús', 'Tomé el autobús', 'Esperé el autobús']),
        mc('En EE. UU., "return ticket" es…', ['round-trip ticket', 'one-way ticket', 'back ticket', 'double ticket']),
        mc('Para preguntar el andén:', ['Which platform is it?', 'Where platform?', 'What is platform?', 'Which is the platform number it?']),
        mc('"Take a taxi" significa…', ['tomar un taxi', 'llevar un taxi', 'manejar un taxi', 'esperar un taxi']),
        fill('I ride my ___ to the park every Sunday. (bici)', ['bike', 'bicycle']),
        fill('How long does it take? — It ___ two hours.', 'takes'),
        fill('We need to get ___ the bus here. (subirnos)', 'on'),
        fill('Can I see the train ___? I want to check the times.', 'timetable'),
        match([
          ['by plane', 'en avión'],
          ['on foot', 'a pie'],
          ['by train', 'en tren'],
          ['by metro', 'en metro'],
        ]),
        order('It takes twenty minutes to get there.', 'Se tarda veinte minutos en llegar.'),
        listen('A single ticket to the city centre, please.'),
      ],
    },
  ],
  [
    'a1-time-questions',
    {
      id: 'a1-pronunciation',
      level: 'A1',
      title: 'Basic pronunciation: final -s, -ed and "th"',
      titleEs: 'Pronunciación básica: la -s final, la -ed y la "th"',
      category: 'skills',
      summary: 'works /s/, lives /z/, watches /ɪz/; walked /t/, played /d/, wanted /ɪd/; think, this',
      goal: 'Pronunciar bien las terminaciones -s y -ed y el sonido "th".',
      lesson: [
        {
          title: 'Las tres -s',
          body: 'La -s de plurales y de la tercera persona (*he works*) suena de tres maneras. Escucha los ejemplos con el altavoz.',
          table: {
            head: ['Sonido', 'Cuándo', 'Ejemplos'],
            rows: [
              ['/s/', 'después de p, t, k, f', 'works, books, cats, laughs'],
              ['/z/', 'después de vocales y la mayoría de consonantes', 'lives, plays, dogs, rooms'],
              ['/ɪz/ (sílaba extra)', 'después de s, z, sh, ch, x, ge', 'watches, buses, boxes, oranges'],
            ],
          },
          examples: [
            ex('She watches TV and he plays games.', 'Ella ve la tele y él juega videojuegos.'),
            ex('My cats like boxes.', 'A mis gatos les gustan las cajas.'),
          ],
        },
        {
          title: 'Las tres -ed',
          table: {
            head: ['Sonido', 'Cuándo', 'Ejemplos'],
            rows: [
              ['/t/', 'después de p, k, s, sh, ch, f', 'walked, stopped, watched'],
              ['/d/', 'después de vocales y otras consonantes', 'played, lived, opened'],
              ['/ɪd/ (sílaba extra)', 'solo después de t y d', 'wanted, needed, visited'],
            ],
          },
          tip: 'Error típico: decir *walk-ed* con dos sílabas. Solo se añade sílaba después de **t** o **d**: *want-ed*, *need-ed*.',
          examples: [
            ex('I walked to the park and played football.', 'Caminé al parque y jugué fútbol.'),
            ex('We wanted to visit you.', 'Queríamos visitarte.'),
          ],
        },
        {
          title: 'La "th"',
          points: [
            'Pon la punta de la lengua entre los dientes y sopla.',
            'Sin voz (como la "z" de España): **think, three, thank you, mouth**.',
            'Con voz (vibra): **this, that, the, mother, brother**.',
            'No la cambies por "t" o "d": *three* ≠ *tree*, *they* ≠ *day*.',
          ],
          examples: [ex('Thank you for this.', 'Gracias por esto.'), ex('Three brothers.', 'Tres hermanos.')],
        },
      ],
      vocab: vocab(`
        sound | sonido
        syllable | sílaba
        stress | acento (fuerza en una sílaba)
        tongue | lengua (de la boca)
        teeth | dientes
        voice | voz
        three | tres
        tree | árbol
        think | pensar
        thank you | gracias
        mother | madre
        clothes | ropa
      `),
      practice: [
        mc('¿Qué palabra tiene una sílaba extra al final?', ['watches', 'works', 'plays', 'reads']),
        mc('¿Qué palabra termina en sonido /ɪd/?', ['wanted', 'walked', 'played', 'cleaned']),
        mc('"walked" se pronuncia…', ['con una sílaba: /wɔːkt/', 'con dos sílabas: walk-ed', 'como "walk-id"', 'igual que "walk"']),
        mc('¿Qué palabra tiene "th" con voz (vibra)?', ['mother', 'think', 'three', 'thanks']),
        match([
          ['works', '/s/'],
          ['lives', '/z/'],
          ['buses', '/ɪz/'],
          ['needed', '/ɪd/'],
        ]),
        fill('No confundas "three" (tres) con "___" (árbol).', 'tree'),
        listen('She watches TV every evening.'),
        listen('I think there are three of them.'),
        listen('We visited my brother and his wife.'),
      ],
      exam: [
        mc('¿Qué plural tiene una sílaba extra?', ['oranges', 'apples', 'books', 'pens']),
        mc('¿Qué verbo en pasado suena con /t/ al final?', ['stopped', 'played', 'needed', 'opened']),
        mc('¿Cuál NO lleva sílaba extra?', ['cleaned', 'decided', 'started', 'waited']),
        mc('Para la "th" la lengua va…', ['entre los dientes', 'detrás de los dientes de abajo', 'en el paladar', 'fuera de la boca, muy lejos']),
        mc('¿Qué par suena distinto por la "th"?', ['they / day', 'see / sea', 'two / too', 'eye / I']),
        match([
          ['laughs', '/s/'],
          ['dogs', '/z/'],
          ['boxes', '/ɪz/'],
          ['visited', '/ɪd/'],
        ]),
        fill('Después de t y d, la terminación -ed añade una ___. (sílaba)', ['syllable', 'sílaba']),
        listen('My mother washes the clothes on Thursday.'),
        listen('He watched a film and then he relaxed.'),
        listen('Thank you for the three books.'),
      ],
    },
  ],
];
