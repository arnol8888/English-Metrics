import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part2: Unit[] = [
  {
    id: 'a1-articles-plurals',
    level: 'A1',
    title: 'Articles a/an/the and plural nouns',
    titleEs: 'Artículos a/an/the y plurales',
    category: 'grammar',
    summary: 'a book, an apple, the car; books, boxes, children',
    goal: 'Usar correctamente a, an y the, y formar el plural de los sustantivos.',
    lesson: [
      {
        title: 'A y An (un / una)',
        body: '*A* y *an* significan "un/una" y solo se usan con sustantivos **singulares contables**. La elección depende del **sonido** (no de la letra) con el que empieza la palabra siguiente.',
        points: [
          '**a** + sonido de consonante: *a book, a car, a university* (suena /ju/), *a European*.',
          '**an** + sonido de vocal: *an apple, an egg, an hour* (la h no suena), *an umbrella*.',
        ],
        examples: [ex('I have a car and an umbrella.', 'Tengo un coche y un paraguas.'), ex("It's an old house.", 'Es una casa vieja.')],
      },
      {
        title: 'The (el, la, los, las)',
        body: '*The* es invariable: sirve para masculino, femenino, singular y plural. Se usa cuando hablamos de algo **específico** o que ya se mencionó.',
        examples: [
          ex('I have a dog. The dog is black.', 'Tengo un perro. El perro es negro.'),
          ex('Close the door, please.', 'Cierra la puerta, por favor.'),
          ex('The sun is hot.', 'El sol está caliente.'),
        ],
        tip: 'Para hablar en general **no** se usa *the*: *I like dogs* (me gustan los perros, en general).',
      },
      {
        title: 'Plurales regulares',
        table: {
          head: ['Regla', 'Ejemplo'],
          rows: [
            ['La mayoría: + **s**', 'book → books, car → cars'],
            ['-s, -ss, -sh, -ch, -x, -o: + **es**', 'bus → buses, box → boxes, watch → watches, potato → potatoes'],
            ['consonante + y: **y → ies**', 'city → cities, baby → babies'],
            ['vocal + y: + **s**', 'boy → boys, day → days'],
            ['-f / -fe: **→ ves**', 'knife → knives, wife → wives, leaf → leaves'],
          ],
        },
      },
      {
        title: 'Plurales irregulares',
        body: 'Algunos plurales no siguen reglas y hay que memorizarlos:',
        table: {
          head: ['Singular', 'Plural'],
          rows: [
            ['man', 'men'],
            ['woman', 'women'],
            ['child', 'children'],
            ['person', 'people'],
            ['foot', 'feet'],
            ['tooth', 'teeth'],
            ['mouse', 'mice'],
            ['fish / sheep', 'fish / sheep (igual)'],
          ],
        },
      },
    ],
    vocab: vocab(`
      book | libro
      apple | manzana
      egg | huevo
      umbrella | paraguas
      box | caja
      watch | reloj de pulsera
      bus | autobús
      city | ciudad
      child / children | niño / niños
      person / people | persona / personas
      man / men | hombre / hombres
      woman / women | mujer / mujeres
      knife / knives | cuchillo / cuchillos
      tooth / teeth | diente / dientes
      hour | hora | I work eight hours a day.
    `),
    practice: [
      mc('I eat ___ apple every day.', ['an', 'a', 'the', '—']),
      mc('She is ___ university student.', ['a', 'an', 'the', '—']),
      mc('Wait ___ hour, please.', ['an', 'a', 'the', '—']),
      mc('El plural de *child* es:', ['children', 'childs', 'childes', 'childrens']),
      fill('one box, two ___', 'boxes'),
      fill('one city, three ___', 'cities'),
      fill('one woman, two ___', 'women'),
      fill('I have a cat. ___ cat is white.', 'The'),
      match([
        ['man', 'men'],
        ['foot', 'feet'],
        ['person', 'people'],
        ['tooth', 'teeth'],
        ['knife', 'knives'],
      ]),
      listen('There are three children in the park.'),
    ],
    exam: [
      mc('He is ___ engineer.', ['an', 'a', 'the', '—']),
      mc('I have ___ European car.', ['a', 'an', 'the', '—']),
      mc('El plural de *mouse* es:', ['mice', 'mouses', 'mices', 'mouse']),
      mc('El plural de *day* es:', ['days', 'daies', 'dayes', 'dais']),
      mc('Elige la frase correcta:', ['I like dogs.', 'I like the dogs in general.', 'I like a dogs.', 'I like dog.']),
      fill('one baby, two ___', 'babies'),
      fill('one watch, four ___', 'watches'),
      fill('one potato, five ___', 'potatoes'),
      fill('one leaf, many ___', 'leaves'),
      fill('Please open ___ window. It\'s hot. (la ventana)', 'the'),
      order('The children are in the garden.', 'Los niños están en el jardín.'),
      listen('I need an umbrella.'),
    ],
  },
  {
    id: 'a1-this-that',
    level: 'A1',
    title: 'This, that, these, those — everyday objects',
    titleEs: 'This, that, these, those y objetos cotidianos',
    category: 'grammar',
    summary: 'Señalar cosas cercanas y lejanas, en singular y plural',
    goal: 'Señalar y preguntar por objetos: "¿Qué es esto?", "Esas son mis llaves".',
    lesson: [
      {
        title: 'Los demostrativos',
        table: {
          head: ['', 'Cerca (aquí)', 'Lejos (allí)'],
          rows: [
            ['Singular', '**this** (este, esta, esto)', '**that** (ese, esa, aquel…)'],
            ['Plural', '**these** (estos, estas)', '**those** (esos, aquellos…)'],
          ],
        },
        examples: [
          ex('This is my phone.', 'Este es mi teléfono.'),
          ex('That car is very expensive.', 'Ese coche es muy caro.'),
          ex('These shoes are new.', 'Estos zapatos son nuevos.'),
          ex('Those are my keys.', 'Esas son mis llaves.'),
        ],
      },
      {
        title: 'Preguntar qué es algo',
        examples: [
          ex("What's this? — It's a pen.", '¿Qué es esto? — Es una pluma.'),
          ex("What are those? — They're glasses.", '¿Qué son esos? — Son lentes.'),
          ex('Is that your bag?', '¿Es esa tu bolsa?'),
        ],
        tip: 'Al responder, *this/that* se convierte en **it**, y *these/those* en **they**: *What\'s this? — **It\'s** a key.*',
      },
      {
        title: 'Presentar a alguien',
        body: 'Para presentar a una persona se usa *This is…*: *This is my friend, Sam.* (Te presento a mi amigo Sam).',
      },
    ],
    vocab: vocab(`
      phone | teléfono | This is my new phone.
      key | llave | Where are my keys?
      bag | bolsa / mochila | Is that your bag?
      wallet | cartera | My wallet is in my bag.
      pen | pluma / bolígrafo | Can I use your pen?
      pencil | lápiz
      glasses | lentes / gafas | These are my glasses.
      watch | reloj de pulsera
      notebook | cuaderno
      chair | silla
      table | mesa
      door | puerta
      window | ventana
      computer | computadora
      bottle | botella | This bottle is empty.
    `),
    practice: [
      mc('(Tienes las llaves en la mano) ___ are my keys.', ['These', 'This', 'That', 'Those']),
      mc('(Señalas un coche lejos) ___ car is beautiful.', ['That', 'This', 'These', 'Those']),
      mc("What's that? — ___ a computer.", ["It's", "They're", "This's", "That are"]),
      mc('(Presentas a tu hermana) ___ is my sister, Ana.', ['This', 'These', 'Those', 'It']),
      fill('(lejos, plural) ___ houses are very big.', 'Those'),
      fill('(cerca, singular) ___ pen is red.', 'This'),
      fill("What are these? — ___ are glasses.", 'They'),
      match([
        ['this', 'este / esta'],
        ['that', 'ese / aquel'],
        ['these', 'estos / estas'],
        ['those', 'esos / aquellos'],
      ]),
      order('Is that your wallet?', '¿Esa es tu cartera?'),
      listen('These are my new shoes.'),
    ],
    exam: [
      mc('(Cerca, plural) ___ books are interesting.', ['These', 'This', 'Those', 'That']),
      mc('(Lejos, singular) Look at ___ bird!', ['that', 'these', 'those', 'this']),
      mc("What are those? — ___ my keys.", ["They're", "It's", "That's", "Those is"]),
      mc('¿Cuál es correcta?', ['Those chairs are old.', 'That chairs are old.', 'This chairs are old.', 'Those chair are old.']),
      mc('— Is this your bag? — Yes, ___.', ['it is', 'this is', 'that is', 'it are']),
      fill('(cerca) ___ is my friend, Mike. (Te presento a…)', 'This'),
      fill("What's this? — It's ___ umbrella.", 'an'),
      fill('(lejos, plural) Are ___ your glasses?', 'those'),
      fill('(cerca, plural) ___ apples are delicious.', 'These'),
      match([
        ['key', 'llave'],
        ['wallet', 'cartera'],
        ['notebook', 'cuaderno'],
        ['glasses', 'lentes'],
      ]),
      order('What are these things?', '¿Qué son estas cosas?'),
      listen('That is my brother.'),
    ],
  },
  {
    id: 'a1-possessives-family',
    level: 'A1',
    title: "Possessive adjectives, 's and the family",
    titleEs: "Posesivos, el 's y la familia",
    category: 'grammar',
    summary: "my, your, his, her… Maria's brother y los miembros de la familia",
    goal: 'Hablar de tu familia y decir de quién son las cosas.',
    lesson: [
      {
        title: 'Adjetivos posesivos',
        body: 'Van **delante** del sustantivo y **no cambian** en plural: *my book, my books*.',
        table: {
          head: ['Pronombre', 'Posesivo', 'Ejemplo'],
          rows: [
            ['I', '**my** (mi, mis)', 'my car'],
            ['you', '**your** (tu, su, sus)', 'your house'],
            ['he', '**his** (su, de él)', 'his mother'],
            ['she', '**her** (su, de ella)', 'her father'],
            ['it', '**its** (su, de eso)', 'its tail'],
            ['we', '**our** (nuestro)', 'our children'],
            ['they', '**their** (su, de ellos)', 'their dog'],
          ],
        },
        tip: '*His* se usa si el **dueño** es hombre y *her* si es mujer, sin importar la cosa poseída: *Ana and **her** brother*, *Luis and **his** sister*.',
      },
      {
        title: "El genitivo sajón: 's",
        body: "Para decir de quién es algo se añade **'s** al poseedor: *Maria's car* = el coche de María. Si el poseedor es plural terminado en -s, solo se añade el apóstrofo: *my parents' house*.",
        examples: [
          ex("This is Tom's bike.", 'Esta es la bici de Tom.'),
          ex("My sister's name is Lucy.", 'El nombre de mi hermana es Lucy.'),
          ex("The students' books are on the desk.", 'Los libros de los estudiantes están en el escritorio.'),
        ],
        tip: "No confundas **it's** (= it is) con **its** (posesivo): *It's a dog. Its name is Max.*",
      },
      {
        title: 'La familia',
        points: [
          '*mother / father* → *parents* (padres)',
          '*son / daughter* → *children* (hijos)',
          '*brother / sister* (hermano / hermana)',
          '*grandmother / grandfather* → *grandparents*',
          '*uncle / aunt* (tío / tía), *cousin* (primo/a), *nephew / niece* (sobrino / sobrina)',
          '*husband / wife* (esposo / esposa)',
        ],
      },
    ],
    vocab: vocab(`
      mother | madre | My mother is a nurse.
      father | padre
      parents | padres | My parents live in Puebla.
      brother | hermano
      sister | hermana
      son | hijo
      daughter | hija
      grandparents | abuelos
      uncle | tío
      aunt | tía
      cousin | primo / prima
      husband | esposo
      wife | esposa
      nephew | sobrino
      niece | sobrina
      family | familia | I have a big family.
    `),
    practice: [
      mc('Laura loves ___ brother.', ['her', 'his', 'their', 'its']),
      mc('Carlos and ___ wife live in Lima.', ['his', 'her', 'their', 'your']),
      mc('We love ___ house.', ['our', 'we', 'us', 'their']),
      mc('The dog is eating. ___ food is in the kitchen.', ['Its', "It's", 'His', 'Their']),
      fill("This is the car of my father. = This is my ___ car.", "father's"),
      fill('My mother\'s sister is my ___.', 'aunt'),
      fill('My uncle\'s son is my ___.', 'cousin'),
      match([
        ['I', 'my'],
        ['he', 'his'],
        ['she', 'her'],
        ['we', 'our'],
        ['they', 'their'],
      ]),
      order("What is your sister's name?", '¿Cómo se llama tu hermana?'),
      listen('My parents are from Guadalajara.'),
    ],
    exam: [
      mc('Mr. and Mrs. Smith love ___ children.', ['their', 'his', 'her', 'our']),
      mc('Is this ___ pen, Anna? — Yes, thank you.', ['your', 'you', 'yours', "you're"]),
      mc("Elige la correcta:", ["My brother's name is Leo.", 'My brother name is Leo.', 'The name of my brother is Leo is.', "My brother's is name Leo."]),
      mc('My father\'s father is my ___.', ['grandfather', 'uncle', 'cousin', 'nephew']),
      mc('My sister\'s daughter is my ___.', ['niece', 'nephew', 'aunt', 'cousin']),
      fill('John has a sister. ___ sister is a doctor.', 'His'),
      fill('My brother and I love ___ grandparents.', 'our'),
      fill('This is the house of my parents. = This is my ___ house.', "parents'"),
      fill('The cat is playing with ___ toy.', 'its'),
      match([
        ['husband', 'esposo'],
        ['daughter', 'hija'],
        ['uncle', 'tío'],
        ['nephew', 'sobrino'],
      ]),
      order('Their son is a teacher.', 'Su hijo (de ellos) es maestro.'),
      listen("My cousin's name is Daniel."),
    ],
  },
  {
    id: 'a1-present-simple',
    level: 'A1',
    title: 'Present simple: affirmative — jobs',
    titleEs: 'Presente simple: afirmativo y profesiones',
    category: 'grammar',
    summary: 'I work, she works: la -s de la tercera persona y las profesiones',
    goal: 'Hablar de hábitos, rutinas, trabajos y verdades generales.',
    lesson: [
      {
        title: '¿Cuándo se usa?',
        points: [
          'Hábitos y rutinas: *I drink coffee every morning.*',
          'Hechos permanentes: *She lives in Monterrey.*',
          'Verdades generales: *Water boils at 100 °C.*',
          'Trabajos: *He works in a hospital.*',
        ],
      },
      {
        title: 'La forma: la -s de he / she / it',
        body: 'El verbo es igual que el infinitivo, **excepto** con *he, she, it*, donde se añade **-s**.',
        table: {
          head: ['Sujeto', 'Verbo'],
          rows: [
            ['I / You / We / They', 'work, live, play'],
            ['He / She / It', 'work**s**, live**s**, play**s**'],
          ],
        },
      },
      {
        title: 'Reglas de ortografía de la -s',
        table: {
          head: ['Regla', 'Ejemplo'],
          rows: [
            ['La mayoría: + s', 'read → reads, eat → eats'],
            ['-s, -sh, -ch, -x, -o: + es', 'watch → watches, go → goes, do → does, wash → washes'],
            ['consonante + y: y → ies', 'study → studies, fly → flies'],
            ['vocal + y: + s', 'play → plays, buy → buys'],
            ['Irregular', '**have → has**'],
          ],
        },
        examples: [
          ex('My sister studies medicine.', 'Mi hermana estudia medicina.'),
          ex('He has two cars.', 'Él tiene dos coches.'),
          ex('She works in an office.', 'Ella trabaja en una oficina.'),
          ex('They live in a small flat.', 'Ellos viven en un departamento pequeño.'),
        ],
        tip: 'El error más común: olvidar la -s. **She works**, no *She work*.',
      },
    ],
    vocab: vocab(`
      doctor | médico/a | My aunt is a doctor.
      nurse | enfermero/a
      engineer | ingeniero/a
      lawyer | abogado/a
      waiter / waitress | mesero / mesera
      cook / chef | cocinero/a
      police officer | policía
      shop assistant | dependiente/a
      driver | conductor/a
      farmer | granjero/a
      accountant | contador/a
      work | trabajar | I work in a bank.
      live | vivir | She lives in Madrid.
      study | estudiar | He studies English.
      office | oficina
    `),
    practice: [
      mc('She ___ in a hospital.', ['works', 'work', 'working', 'is work']),
      mc('My parents ___ in Mexico City.', ['live', 'lives', 'living', 'is live']),
      mc('He ___ two brothers.', ['has', 'have', 'haves', 'is have']),
      mc('Third person of *study*:', ['studies', 'studys', 'studes', 'studyes']),
      fill('Tom ___ (watch) TV every evening.', 'watches'),
      fill('My father ___ (go) to work by bus.', 'goes'),
      fill('Ana ___ (play) tennis on Saturdays.', 'plays'),
      match([
        ['doctor', 'médico'],
        ['lawyer', 'abogado'],
        ['waiter', 'mesero'],
        ['engineer', 'ingeniero'],
        ['nurse', 'enfermero'],
      ]),
      order('She works in a big office.', 'Ella trabaja en una oficina grande.'),
      listen('He teaches English at a school.'),
    ],
    exam: [
      mc('My brother ___ English at university.', ['studies', 'study', 'studys', 'studying']),
      mc('We ___ in a small town.', ['live', 'lives', 'living', 'are live']),
      mc('The shop ___ at 9 a.m.', ['opens', 'open', 'opening', 'is open at']),
      mc('A person who works in a restaurant and brings you food is a ___.', ['waiter', 'farmer', 'lawyer', 'driver']),
      mc('Elige la frase correcta:', ['She has a new job.', 'She have a new job.', 'She haves a new job.', 'She is have a new job.']),
      fill('He ___ (fix) cars. He is a mechanic.', 'fixes'),
      fill('My cat ___ (sleep) all day.', 'sleeps'),
      fill('The baby ___ (cry) at night.', 'cries'),
      fill('Mr. Lopez ___ (do) his homework with his son.', 'does'),
      match([
        ['go', 'goes'],
        ['have', 'has'],
        ['fly', 'flies'],
        ['buy', 'buys'],
      ]),
      order('My mother is a nurse in a hospital.', 'Mi madre es enfermera en un hospital.'),
      listen('She lives in a big house.'),
    ],
  },
  {
    id: 'a1-present-simple-questions',
    level: 'A1',
    title: 'Present simple: negatives and questions',
    titleEs: 'Presente simple: negaciones y preguntas',
    category: 'grammar',
    summary: "do/does, don't/doesn't y respuestas cortas",
    goal: 'Preguntar y responder sobre hábitos y gustos con do y does.',
    lesson: [
      {
        title: 'La negación con don\'t / doesn\'t',
        body: "Se usa el auxiliar **do not (don't)** o **does not (doesn't)** + verbo en infinitivo **sin -s**.",
        table: {
          head: ['Sujeto', 'Negación'],
          rows: [
            ['I / You / We / They', "**don't** work"],
            ['He / She / It', "**doesn't** work (¡sin -s!)"],
          ],
        },
        examples: [ex("I don't like coffee.", 'No me gusta el café.'), ex("She doesn't eat meat.", 'Ella no come carne.')],
        tip: "La -s ya está en *doesn't*, así que el verbo va sin -s: *She doesn't **work***, nunca *She doesn't works*.",
      },
      {
        title: 'Preguntas con Do / Does',
        body: '**Do / Does + sujeto + verbo (infinitivo)**.',
        examples: [
          ex('Do you speak English?', '¿Hablas inglés?'),
          ex('Does he live here?', '¿Él vive aquí?'),
          ex('Where do you work?', '¿Dónde trabajas?'),
          ex('What time does the film start?', '¿A qué hora empieza la película?'),
        ],
      },
      {
        title: 'Respuestas cortas',
        table: {
          head: ['Pregunta', 'Sí', 'No'],
          rows: [
            ['Do you like pizza?', 'Yes, I do.', "No, I don't."],
            ['Does she work here?', 'Yes, she does.', "No, she doesn't."],
            ['Do they have a car?', 'Yes, they do.', "No, they don't."],
          ],
        },
      },
    ],
    vocab: vocab(`
      like | gustar | I like music.
      speak | hablar | Do you speak French?
      drink | beber | I don't drink coffee.
      eat | comer | Does she eat fish?
      watch | ver (TV) | We watch TV at night.
      listen to | escuchar | I listen to music.
      read | leer | Do you read books?
      drive | manejar / conducir | He doesn't drive.
      understand | entender | I don't understand.
      know | saber / conocer | Do you know him?
      need | necesitar | We need help.
      want | querer | What do you want?
    `),
    practice: [
      mc('___ you like chocolate?', ['Do', 'Does', 'Are', 'Is']),
      mc('___ your brother work here?', ['Does', 'Do', 'Is', 'Are']),
      mc("She ___ like horror films.", ["doesn't", "don't", "isn't", 'not']),
      mc("— Do they speak English? — No, they ___.", ["don't", "doesn't", "aren't", 'not']),
      fill("He doesn't ___ (eat) meat.", 'eat'),
      fill('Where ___ you live?', 'do'),
      fill('What time ___ the bus leave?', 'does'),
      order('Do you speak Spanish?', '¿Hablas español?'),
      match([
        ['Do you drive?', 'Yes, I do.'],
        ['Does she smoke?', "No, she doesn't."],
        ['Do they work here?', 'Yes, they do.'],
        ['Does it rain a lot?', 'Yes, it does.'],
      ]),
      listen("I don't understand the question."),
    ],
    exam: [
      mc('___ she have any children?', ['Does', 'Do', 'Is', 'Has']),
      mc("We ___ watch TV in the morning.", ["don't", "doesn't", "aren't", 'no']),
      mc('Elige la frase correcta:', ["He doesn't play football.", "He doesn't plays football.", "He don't play football.", 'He not play football.']),
      mc('Elige la pregunta correcta:', ['Where does your sister work?', 'Where does your sister works?', 'Where do your sister work?', 'Where your sister works?']),
      mc('— Does your dog bite? — No, it ___.', ["doesn't", "don't", "isn't", 'not']),
      fill('___ you know the answer?', 'Do'),
      fill("My father ___ drink coffee. (negativo)", ["doesn't", 'does not']),
      fill('What ___ he do? — He is a pilot.', 'does'),
      fill('— Do you like cats? — Yes, I ___.', 'do'),
      fill("They don't ___ (need) a car.", 'need'),
      order("She doesn't live in London.", 'Ella no vive en Londres.'),
      listen('What time does the class start?'),
    ],
  },
];
