import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part3: Unit[] = [
  {
    id: 'a1-routine',
    level: 'A1',
    title: 'Daily routine, telling the time and adverbs of frequency',
    titleEs: 'La rutina diaria, la hora y los adverbios de frecuencia',
    category: 'grammar',
    summary: 'always, usually, sometimes, never; What time is it?',
    goal: 'Describir tu día y decir con qué frecuencia haces las cosas.',
    lesson: [
      {
        title: 'Decir la hora',
        points: [
          '*What time is it?* — *It\'s seven o\'clock.* (7:00)',
          '*It\'s half past seven.* (7:30) — *It\'s quarter past seven.* (7:15)',
          '*It\'s quarter to eight.* (7:45) — *It\'s ten to eight.* (7:50)',
          'Forma digital, muy común: *It\'s seven fifteen* (7:15), *seven forty-five* (7:45).',
          '**a.m.** = de la mañana (antes de mediodía), **p.m.** = de la tarde/noche.',
          'Para decir **a qué hora** se usa *at*: *I get up **at** 6:30.*',
        ],
      },
      {
        title: 'Adverbios de frecuencia',
        table: {
          head: ['Adverbio', 'Frecuencia'],
          rows: [
            ['always', 'siempre (100%)'],
            ['usually', 'normalmente (80%)'],
            ['often', 'a menudo (60%)'],
            ['sometimes', 'a veces (40%)'],
            ['rarely / hardly ever', 'casi nunca (10%)'],
            ['never', 'nunca (0%)'],
          ],
        },
      },
      {
        title: 'La posición del adverbio',
        points: [
          'Van **antes** del verbo principal: *I **always** get up early.*',
          'Pero van **después** del verbo *to be*: *She is **never** late.*',
          'Expresiones como *every day, once a week, twice a month* van al **final**: *I go to the gym three times a week.*',
        ],
        examples: [
          ex('I usually have breakfast at 8.', 'Normalmente desayuno a las 8.'),
          ex('He never drinks coffee.', 'Él nunca toma café.'),
          ex("We're always happy on Fridays.", 'Siempre estamos contentos los viernes.'),
          ex('How often do you go to the cinema?', '¿Con qué frecuencia vas al cine?'),
        ],
        tip: '*Never* ya es negativo: di *I never eat meat*, **no** *I don\'t never eat meat*.',
      },
    ],
    vocab: vocab(`
      get up | levantarse | I get up at 7.
      wake up | despertarse
      have a shower | ducharse | I have a shower every morning.
      get dressed | vestirse
      have breakfast | desayunar
      have lunch | comer (al mediodía)
      have dinner | cenar
      go to work | ir al trabajo
      start | empezar | Work starts at 9.
      finish | terminar | I finish work at 5.
      come home | volver a casa
      go to bed | ir(se) a la cama
      brush your teeth | lavarse los dientes
      every day | todos los días
      once / twice a week | una / dos veces por semana
    `),
    practice: [
      mc('7:30 =', ['half past seven', 'half past eight', 'seven and half', 'quarter past seven']),
      mc('8:45 =', ['quarter to nine', 'quarter past eight', 'quarter to eight', 'nine less quarter']),
      mc('Elige la posición correcta:', ['I always drink tea.', 'I drink always tea.', 'Always I drink tea.', 'I drink tea always every.']),
      mc('Elige la frase correcta:', ['She is usually tired.', 'She usually is tired.', 'Usually she tired is.', 'She is tired usually always.']),
      fill('I get up ___ 6 o\'clock.', 'at'),
      fill('How ___ do you play tennis? (con qué frecuencia) — Twice a week.', 'often'),
      fill('I have ___ at 2 p.m. (comer)', 'lunch'),
      order('He never goes to bed late.', 'Él nunca se va a la cama tarde.'),
      match([
        ['always', 'siempre'],
        ['usually', 'normalmente'],
        ['sometimes', 'a veces'],
        ['never', 'nunca'],
        ['often', 'a menudo'],
      ]),
      listen('I get up at seven o\'clock.'),
    ],
    exam: [
      mc('10:15 =', ['quarter past ten', 'quarter to ten', 'ten past quarter', 'half past ten']),
      mc('6:50 =', ['ten to seven', 'ten past six', 'ten to six', 'fifty past six']),
      mc('Elige la frase correcta:', ['We sometimes eat out.', 'We eat sometimes out.', 'Sometimes we eat out sometimes.', 'We eat out sometimes always.']),
      mc('Elige la frase correcta:', ['He is never late.', 'He never is late.', "He isn't never late.", 'He never late.']),
      mc('Elige la frase correcta:', ["I never drink coffee.", "I don't never drink coffee.", 'I drink never coffee.', 'Never I drink coffee.']),
      fill('I go to the gym three ___ a week. (veces)', 'times'),
      fill('She ___ (always / get up) early.', 'always gets up'),
      fill('What time ___ you have dinner?', 'do'),
      fill('I have a ___ every morning. (ducha)', 'shower'),
      match([
        ['get up', 'levantarse'],
        ['go to bed', 'acostarse'],
        ['have breakfast', 'desayunar'],
        ['get dressed', 'vestirse'],
      ]),
      order('How often do you play tennis?', '¿Con qué frecuencia juegas tenis?'),
      listen('She always has breakfast at eight.'),
    ],
  },
  {
    id: 'a1-there-is',
    level: 'A1',
    title: 'There is / there are — the house and prepositions of place',
    titleEs: 'There is / there are, la casa y preposiciones de lugar',
    category: 'grammar',
    summary: 'Describir tu casa: hay, en, sobre, debajo, al lado de…',
    goal: 'Describir tu casa o tu barrio y decir dónde están las cosas.',
    lesson: [
      {
        title: 'There is / There are = Hay',
        table: {
          head: ['', 'Singular', 'Plural'],
          rows: [
            ['Afirmativo', "There **is** (There's) a sofa.", 'There **are** two beds.'],
            ['Negativo', "There **isn't** a garden.", "There **aren't** any chairs."],
            ['Pregunta', '**Is there** a bathroom?', '**Are there** any windows?'],
            ['Respuesta', "Yes, there is. / No, there isn't.", "Yes, there are. / No, there aren't."],
          ],
        },
        tip: 'En preguntas y negaciones en plural se usa **any**: *Are there **any** shops near here?*',
      },
      {
        title: 'Preposiciones de lugar',
        table: {
          head: ['Preposición', 'Significado', 'Ejemplo'],
          rows: [
            ['in', 'en / dentro de', 'The keys are **in** the bag.'],
            ['on', 'sobre / encima (tocando)', 'The book is **on** the table.'],
            ['under', 'debajo de', 'The cat is **under** the bed.'],
            ['next to', 'al lado de', 'The bank is **next to** the café.'],
            ['between', 'entre', 'The lamp is **between** the sofa and the TV.'],
            ['behind', 'detrás de', 'The garden is **behind** the house.'],
            ['in front of', 'delante de', 'The car is **in front of** the house.'],
            ['opposite', 'enfrente de', 'The school is **opposite** the park.'],
            ['above', 'arriba de (sin tocar)', 'There\'s a picture **above** the bed.'],
          ],
        },
      },
      {
        title: 'Las partes de la casa',
        examples: [
          ex('There are three bedrooms in my house.', 'Hay tres recámaras en mi casa.'),
          ex("There's a big table in the dining room.", 'Hay una mesa grande en el comedor.'),
          ex('Is there a garage?', '¿Hay cochera?'),
        ],
      },
    ],
    vocab: vocab(`
      house | casa
      flat / apartment | departamento / piso
      bedroom | recámara / dormitorio
      bathroom | baño
      kitchen | cocina
      living room | sala
      dining room | comedor
      garden | jardín
      garage | cochera / garaje
      stairs | escaleras
      sofa | sofá
      bed | cama
      shelf | repisa / estante
      fridge | refrigerador
      lamp | lámpara
      mirror | espejo
    `),
    practice: [
      mc('There ___ a sofa in the living room.', ['is', 'are', 'be', 'has']),
      mc('There ___ two bathrooms.', ['are', 'is', 'be', 'have']),
      mc('___ there a garden? — Yes, there is.', ['Is', 'Are', 'Has', 'Does']),
      mc('The cat is ___ the table. (debajo)', ['under', 'on', 'above', 'in']),
      fill("Are there ___ shops near here?", 'any'),
      fill('The bank is ___ the supermarket. (al lado de)', 'next to'),
      fill('The milk is ___ the fridge. (dentro)', 'in'),
      match([
        ['kitchen', 'cocina'],
        ['bedroom', 'recámara'],
        ['living room', 'sala'],
        ['garden', 'jardín'],
        ['stairs', 'escaleras'],
      ]),
      order('There is a lamp in my room.', 'Hay una lámpara en mi cuarto.'),
      listen('There are two bedrooms.'),
    ],
    exam: [
      mc("There ___ any chairs in the kitchen.", ["aren't", "isn't", "don't", 'not']),
      mc('— Are there any eggs? — No, there ___.', ["aren't", "isn't", "don't", 'not']),
      mc('The picture is ___ the sofa. (arriba, sin tocar)', ['above', 'on', 'under', 'in']),
      mc('The car is ___ the house. (delante)', ['in front of', 'behind', 'between', 'opposite']),
      mc('Elige la correcta:', ['There is a mirror in the bathroom.', 'There are a mirror in the bathroom.', 'It has a mirror in the bathroom.', 'Is a mirror in the bathroom.']),
      fill('___ there a lift in the building?', 'Is'),
      fill('The pharmacy is ___ the bank and the café. (entre)', 'between'),
      fill('There ___ three people in the room.', 'are'),
      fill('The keys are ___ the table. (encima)', 'on'),
      match([
        ['behind', 'detrás de'],
        ['opposite', 'enfrente de'],
        ['under', 'debajo de'],
        ['between', 'entre'],
      ]),
      order('Is there a garage in your house?', '¿Hay cochera en tu casa?'),
      listen('The cat is under the bed.'),
    ],
  },
  {
    id: 'a1-can',
    level: 'A1',
    title: "Can and can't — abilities and free time",
    titleEs: "Can / can't: habilidades y tiempo libre",
    category: 'grammar',
    summary: 'Decir lo que sabes y puedes hacer; pedir permiso',
    goal: 'Hablar de tus habilidades y pedir permiso de forma sencilla.',
    lesson: [
      {
        title: 'Can = poder / saber hacer algo',
        body: '*Can* es un verbo modal: es **igual para todas las personas** (sin -s) y va seguido del verbo en infinitivo **sin to**.',
        table: {
          head: ['', 'Forma'],
          rows: [
            ['Afirmativo', 'I / You / He / She / We / They **can swim**.'],
            ['Negativo', "I **can't** (cannot) swim."],
            ['Pregunta', '**Can** you swim?'],
            ['Respuestas', "Yes, I can. / No, I can't."],
          ],
        },
        tip: 'Nunca: *He cans*, *I can to swim*, *Do you can…?*',
      },
      {
        title: 'Usos de can',
        points: [
          'Habilidad: *She can speak three languages.*',
          'Posibilidad: *You can see the sea from my window.*',
          'Pedir permiso: *Can I open the window?*',
          'Pedir un favor: *Can you help me, please?*',
        ],
        examples: [
          ex("I can play the guitar, but I can't sing.", 'Sé tocar la guitarra, pero no sé cantar.'),
          ex('Can I use your phone?', '¿Puedo usar tu teléfono?'),
          ex('Can you speak more slowly, please?', '¿Puedes hablar más despacio, por favor?'),
        ],
      },
      {
        title: 'Actividades de tiempo libre',
        points: [
          '**play** + deportes con pelota y juegos: *play football, play chess, play video games*.',
          '**play** + instrumentos: *play the piano, play the guitar*.',
          '**go** + actividades en -ing: *go swimming, go running, go shopping*.',
          '**do** + otras actividades: *do yoga, do karate, do exercise*.',
        ],
      },
    ],
    vocab: vocab(`
      swim | nadar | Can you swim?
      dance | bailar
      sing | cantar
      cook | cocinar | My dad can cook very well.
      draw | dibujar
      ride a bike | andar en bici
      play the guitar | tocar la guitarra
      play football | jugar fútbol
      go running | salir a correr
      go shopping | ir de compras
      do yoga | hacer yoga
      paint | pintar
      hobby | pasatiempo | What are your hobbies?
      free time | tiempo libre | What do you do in your free time?
    `),
    practice: [
      mc('She ___ speak French.', ['can', 'cans', 'can to', 'is can']),
      mc('___ you ride a bike?', ['Can', 'Do', 'Are', 'Does']),
      mc('I ___ swim. I always stay out of the water.', ["can't", 'can', "don't can", 'not can']),
      mc('I play ___ piano.', ['the', 'a', '—', 'an']),
      fill('— Can he drive? — No, he ___.', ["can't", 'cannot']),
      fill('___ I open the window? (pedir permiso)', 'Can'),
      fill('We go ___ (swim) every Sunday.', 'swimming'),
      match([
        ['play', 'football'],
        ['go', 'shopping'],
        ['do', 'yoga'],
        ['ride', 'a bike'],
      ]),
      order('Can you help me, please?', '¿Me puedes ayudar, por favor?'),
      listen("I can swim but I can't sing."),
    ],
    exam: [
      mc('My grandmother ___ use a computer.', ['can', 'cans', 'can to', 'is can to']),
      mc('Elige la frase correcta:', ["He can't dance.", "He don't can dance.", "He can't to dance.", "He cans't dance."]),
      mc('Elige la pregunta correcta:', ['Can they come tomorrow?', 'Do they can come tomorrow?', 'Can they to come tomorrow?', 'They can come tomorrow?']),
      mc('I ___ karate on Tuesdays.', ['do', 'play', 'go', 'make']),
      mc('They ___ tennis every weekend.', ['play', 'do', 'go', 'make']),
      fill('— Can you cook? — Yes, I ___.', 'can'),
      fill('My sister can ___ (play) the violin.', 'play'),
      fill('Do you want to go ___ (run) with me?', 'running'),
      fill('What do you do in your free ___? (tiempo libre)', 'time'),
      match([
        ['sing', 'cantar'],
        ['draw', 'dibujar'],
        ['swim', 'nadar'],
        ['cook', 'cocinar'],
      ]),
      order('Can I use your phone?', '¿Puedo usar tu teléfono?'),
      listen('Can you speak more slowly, please?'),
    ],
  },
  {
    id: 'a1-imperatives',
    level: 'A1',
    title: 'Imperatives and object pronouns',
    titleEs: 'El imperativo y los pronombres de objeto',
    category: 'grammar',
    summary: 'Open the door, don\'t run; me, you, him, her, us, them',
    goal: 'Dar instrucciones y usar me, him, her, them correctamente.',
    lesson: [
      {
        title: 'El imperativo',
        body: 'Para dar órdenes, instrucciones o consejos se usa el **verbo en infinitivo sin sujeto**. Para la negación: **Don\'t + verbo**. Es igual para tú y ustedes.',
        examples: [
          ex('Open your books.', 'Abran sus libros.'),
          ex('Sit down, please.', 'Siéntate, por favor.'),
          ex("Don't touch that!", '¡No toques eso!'),
          ex("Let's go to the park.", 'Vamos al parque.'),
        ],
        tip: "*Let's* + verbo se usa para sugerir algo que haremos juntos: *Let's eat!* (¡Comamos!).",
      },
      {
        title: 'Pronombres de objeto',
        body: 'Van **después** del verbo o de una preposición. En español a veces van antes ("te quiero"), pero en inglés van después: *I love **you***.',
        table: {
          head: ['Sujeto', 'Objeto', 'Ejemplo'],
          rows: [
            ['I', '**me**', 'Call **me** tomorrow.'],
            ['you', '**you**', 'I love **you**.'],
            ['he', '**him**', 'I know **him**.'],
            ['she', '**her**', 'Ask **her**.'],
            ['it', '**it**', 'I like **it**.'],
            ['we', '**us**', 'Come with **us**.'],
            ['they', '**them**', 'I see **them** every day.'],
          ],
        },
      },
    ],
    vocab: vocab(`
      open | abrir
      close | cerrar
      sit down | sentarse
      stand up | ponerse de pie
      listen | escuchar
      look | mirar | Look at me!
      wait | esperar | Wait for me!
      turn left | gire a la izquierda
      turn right | gire a la derecha
      go straight on | siga derecho
      help | ayudar | Help me, please.
      call | llamar | Call me later.
      be careful | ten cuidado
      hurry up | date prisa
    `),
    practice: [
      mc('___ the door, please. It\'s cold.', ['Close', 'Closes', 'You close', 'To close']),
      mc('___ run in the classroom!', ["Don't", "Doesn't", 'No', 'Not']),
      mc('I love my grandmother. I visit ___ every Sunday.', ['her', 'she', 'him', 'it']),
      mc('Where are my keys? I can\'t find ___.', ['them', 'they', 'it', 'their']),
      fill('Can you help ___? (a mí)', 'me'),
      fill("___ go to the cinema tonight! (sugerencia: vamos)", "Let's"),
      fill('Tom is my friend. I see ___ every day.', 'him'),
      match([
        ['I', 'me'],
        ['he', 'him'],
        ['we', 'us'],
        ['they', 'them'],
        ['she', 'her'],
      ]),
      order("Don't be late, please.", 'No llegues tarde, por favor.'),
      listen('Turn left and go straight on.'),
    ],
    exam: [
      mc('Elige la instrucción correcta:', ['Listen to me.', 'You listen me.', 'To listen me.', 'Listen me to.']),
      mc('Elige la negación correcta:', ["Don't touch it.", 'No touch it.', "Doesn't touch it.", 'Not touch it.']),
      mc('This song is great. I love ___.', ['it', 'him', 'them', 'its']),
      mc('My parents are great. I call ___ every day.', ['them', 'they', 'their', 'us']),
      mc('Come with ___! (nosotros)', ['us', 'we', 'our', 'ours']),
      fill('Please ___ down. (siéntate)', 'sit'),
      fill('Don\'t look at ___. Look at the board! (a mí)', 'me'),
      fill('Where is Sara? I need to talk to ___.', 'her'),
      fill('___ up! We are late. (date prisa)', 'Hurry'),
      match([
        ['turn left', 'gira a la izquierda'],
        ['wait', 'espera'],
        ['be careful', 'ten cuidado'],
        ['stand up', 'ponte de pie'],
      ]),
      order("Let's have a pizza tonight.", 'Comamos una pizza esta noche.'),
      listen('Please call me tomorrow.'),
    ],
  },
  {
    id: 'a1-food',
    level: 'A1',
    title: 'Food and drink — countable and uncountable, some and any',
    titleEs: 'Comida y bebida: contables, incontables, some y any',
    category: 'vocabulary',
    summary: 'some bread, any apples, How much / How many, pedir en un restaurante',
    goal: 'Hablar de comida, hacer la lista del súper y pedir en un restaurante.',
    lesson: [
      {
        title: 'Contables e incontables',
        points: [
          '**Contables**: se pueden contar y tienen plural: *an apple, two apples, an egg, three eggs*.',
          '**Incontables**: no se cuentan y **no tienen plural**: *water, milk, bread, rice, sugar, money, information*.',
          'Para contar incontables se usan recipientes o medidas: *a bottle of water, a slice of bread, a kilo of rice, a cup of coffee*.',
        ],
        tip: 'Nunca digas *breads* o *an information*. Di *some bread* o *a piece of information*.',
      },
      {
        title: 'Some y any',
        table: {
          head: ['Tipo de frase', 'Palabra', 'Ejemplo'],
          rows: [
            ['Afirmativa', '**some**', 'There is **some** milk. I have **some** eggs.'],
            ['Negativa', '**any**', "There isn't **any** milk. I don't have **any** eggs."],
            ['Pregunta', '**any**', 'Is there **any** milk? Do you have **any** eggs?'],
            ['Ofrecer / pedir', '**some**', 'Would you like **some** coffee? Can I have **some** water?'],
          ],
        },
      },
      {
        title: 'How much / How many',
        examples: [
          ex('How many apples do you want?', '¿Cuántas manzanas quieres? (contable)'),
          ex('How much water do you drink?', '¿Cuánta agua bebes? (incontable)'),
          ex('How much is it? — It\'s five dollars.', '¿Cuánto cuesta? — Cinco dólares.'),
        ],
      },
      {
        title: 'En el restaurante',
        examples: [
          ex("I'd like a chicken sandwich, please.", 'Quisiera un sándwich de pollo, por favor.'),
          ex('Can I have the bill, please?', '¿Me trae la cuenta, por favor?'),
          ex('Anything to drink? — An orange juice, please.', '¿Algo de tomar? — Un jugo de naranja, por favor.'),
        ],
      },
    ],
    vocab: vocab(`
      bread | pan
      rice | arroz
      meat | carne
      chicken | pollo
      fish | pescado
      vegetables | verduras
      fruit | fruta
      cheese | queso
      milk | leche
      water | agua
      sugar | azúcar
      juice | jugo
      breakfast | desayuno
      bill / check | la cuenta | Can I have the bill?
      menu | menú
      a bottle of | una botella de
      a cup of | una taza de
    `),
    practice: [
      mc('There is ___ milk in the fridge.', ['some', 'any', 'a', 'many']),
      mc("We don't have ___ bread.", ['any', 'some', 'a', 'many']),
      mc('How ___ eggs do you need?', ['many', 'much', 'any', 'some']),
      mc('¿Cuál es **incontable**?', ['rice', 'apple', 'egg', 'sandwich']),
      fill('How ___ sugar do you want in your coffee?', 'much'),
      fill('Would you like ___ tea? (ofrecer)', 'some'),
      fill('Can I have a ___ of water, please? (botella)', 'bottle'),
      match([
        ['a cup of', 'coffee'],
        ['a slice of', 'bread'],
        ['a bottle of', 'water'],
        ['a kilo of', 'rice'],
      ]),
      order("I'd like a chicken salad, please.", 'Quisiera una ensalada de pollo, por favor.'),
      listen('Can I have the bill, please?'),
    ],
    exam: [
      mc('Are there ___ tomatoes?', ['any', 'some', 'much', 'a']),
      mc('I need ___ information about the trip.', ['some', 'an', 'many', 'a']),
      mc('How ___ money do you have?', ['much', 'many', 'any', 'some']),
      mc('Elige la correcta:', ['I eat a lot of fruit.', 'I eat a lot of fruits breads.', 'I eat an fruit.', 'I eat many fruit.']),
      mc('¿Cómo pides la cuenta?', ['Can I have the bill, please?', 'Give me the account.', 'I want the count.', 'Bring the bill me.']),
      fill('There isn\'t ___ cheese left.', 'any'),
      fill('How ___ bananas are there?', 'many'),
      fill("I'd ___ a glass of orange juice, please.", 'like'),
      fill('I have ___ eggs. Let\'s make an omelette!', 'some'),
      match([
        ['meat', 'carne'],
        ['fish', 'pescado'],
        ['vegetables', 'verduras'],
        ['cheese', 'queso'],
      ]),
      order('How much is a cup of coffee?', '¿Cuánto cuesta una taza de café?'),
      listen('Would you like some water?'),
    ],
  },
];
