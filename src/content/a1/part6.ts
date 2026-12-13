import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

/** Topics added in the third round, each placed after the topic named first. */
export const part6: [string, Unit][] = [
  [
    'a1-numbers',
    {
      id: 'a1-telling-time',
      level: 'A1',
      title: 'Telling the time',
      titleEs: 'La hora y el reloj: preguntar y decir la hora',
      category: 'vocabulary',
      summary: "What time is it? It's half past six. o'clock, quarter past, quarter to, a.m. / p.m.",
      goal: 'Preguntar y decir la hora, leer un reloj y decir a qué hora pasa algo.',
      keywords: ['reloj', 'hora', 'horas', 'la hora', 'que hora es', 'time', 'clock', 'watch', "o'clock", 'half past', 'quarter'],
      lesson: [
        {
          title: 'Preguntar la hora',
          body: 'Para preguntar la hora hay dos formas muy comunes. La respuesta siempre empieza con **It\'s…**',
          examples: [
            ex('What time is it?', '¿Qué hora es?'),
            ex("Excuse me, what's the time?", 'Disculpa, ¿qué hora es?'),
            ex('Do you have the time?', '¿Tienes hora?'),
            ex("It's three o'clock.", 'Son las tres en punto.'),
          ],
          tip: '*Do you have the time?* pregunta la hora. **No** es lo mismo que *Do you have time?* (¿tienes tiempo?).',
        },
        {
          title: "Las horas en punto: o'clock",
          points: [
            "Para la hora exacta se usa el número + **o'clock**: *It's five o'clock* (5:00).",
            "*O'clock* solo se usa con horas exactas. Para 5:10 **no** se dice *five o'clock ten*.",
            'En inglés no se dice *son las*: se dice **It\'s** (= it is) para cualquier hora, también para la una: *It\'s one o\'clock.*',
          ],
          examples: [
            ex("It's one o'clock.", 'Es la una en punto.'),
            ex("It's twelve o'clock.", 'Son las doce en punto.'),
          ],
        },
        {
          title: 'Leer el reloj: past y to',
          body: 'En la forma tradicional, de **1 a 30 minutos** se dice cuántos minutos han pasado (**past**). De **31 a 59** se dice cuántos faltan para la hora siguiente (**to**).',
          table: {
            head: ['Hora', 'Forma con past / to', 'Español'],
            rows: [
              ['7:05', 'five past seven', 'las siete y cinco'],
              ['7:15', 'quarter past seven', 'las siete y cuarto'],
              ['7:20', 'twenty past seven', 'las siete y veinte'],
              ['7:30', 'half past seven', 'las siete y media'],
              ['7:40', 'twenty to eight', 'las ocho menos veinte'],
              ['7:45', 'quarter to eight', 'las ocho menos cuarto'],
              ['7:55', 'five to eight', 'las ocho menos cinco'],
            ],
          },
          tip: '**Quarter** = cuarto (15 minutos) y **half** = media (30 minutos). Con 7:45 piensa en la hora que **viene**: *quarter to eight*, no *quarter to seven*.',
        },
        {
          title: 'La forma digital: la más fácil',
          points: [
            'Puedes decir la hora y luego los minutos, como en un reloj digital: *It\'s seven fifteen* (7:15).',
            'Con minutos del 1 al 9 se dice **oh**: 7:05 = *seven oh five*.',
            '7:30 = *seven thirty* · 7:45 = *seven forty-five* · 10:50 = *ten fifty*.',
            'Las dos formas son correctas. La digital es muy común en horarios de trenes, vuelos y en Estados Unidos.',
          ],
          examples: [
            ex("It's six forty.", 'Son las seis cuarenta (las siete menos veinte).'),
            ex('The train leaves at nine oh five.', 'El tren sale a las nueve y cinco.'),
          ],
        },
        {
          title: 'a.m., p.m., mediodía y medianoche',
          points: [
            '**a.m.** = de las 12 de la noche a las 12 del día (la mañana): *7 a.m.* = 7 de la mañana.',
            '**p.m.** = de las 12 del día a las 12 de la noche: *7 p.m.* = 7 de la tarde/noche.',
            '**noon / midday** = mediodía (12:00) · **midnight** = medianoche (00:00).',
            'También se dice *in the morning*, *in the afternoon*, *in the evening* y *at night*: *eight in the evening* (8 p.m.).',
            'En la conversación casi no se usa el reloj de 24 horas: 19:00 se dice *seven p.m.* o *seven in the evening*.',
          ],
        },
        {
          title: 'A qué hora: at',
          body: 'Para decir **a qué hora** pasa algo se usa **at**. Para una hora aproximada se usa **about** o **around**.',
          examples: [
            ex('What time does the class start?', '¿A qué hora empieza la clase?'),
            ex('It starts at half past nine.', 'Empieza a las nueve y media.'),
            ex('I have lunch at about two.', 'Como a eso de las dos.'),
            ex('The shop opens from nine to six.', 'La tienda abre de nueve a seis.'),
            ex("It's almost midnight.", 'Ya casi es medianoche.'),
          ],
          tip: 'Error común: *in seven o\'clock* ✗ → **at** *seven o\'clock* ✓. Con las horas siempre **at**.',
        },
        {
          title: 'El reloj y sus partes',
          points: [
            '**clock** = reloj de pared o de mesa · **watch** = reloj de pulsera.',
            '**alarm clock** = despertador · **hand** = manecilla: *the hour hand*, *the minute hand*.',
            'Un reloj puede ir adelantado (**fast**), atrasado (**slow**) o estar parado (**stopped**): *My watch is five minutes fast.*',
            '**On time** = puntual · **late** = tarde · **early** = temprano.',
          ],
        },
      ],
      vocab: vocab(`
        What time is it? | ¿Qué hora es? | What time is it, please?
        o'clock | en punto | It's ten o'clock.
        quarter past | y cuarto | It's quarter past four.
        half past | y media | It's half past six.
        quarter to | menos cuarto | It's quarter to nine.
        minute | minuto | Wait a minute, please.
        hour | hora | The film is two hours long.
        noon | mediodía | We have lunch at noon.
        midnight | medianoche | I go to bed at midnight.
        a.m. | de la mañana | The bus leaves at 6 a.m.
        p.m. | de la tarde / noche | The shop closes at 8 p.m.
        clock | reloj (de pared) | The clock is on the wall.
        watch | reloj (de pulsera) | I have a new watch.
        alarm clock | despertador | My alarm clock rings at seven.
        early | temprano | I get up early.
        late | tarde (con retraso) | Sorry, I'm late!
        on time | puntual, a tiempo | The train is on time.
        about | más o menos, a eso de | See you at about five.
      `),
      practice: [
        mc('¿Cómo preguntas la hora?', ['What time is it?', 'What hour is it?', 'How time is it?', 'Which hour is?']),
        mc('7:30 es…', ['half past seven', 'half past eight', 'half to seven', 'seven half']),
        mc('9:15 es…', ['quarter past nine', 'quarter to nine', 'fifteen to nine', 'quarter past ten']),
        mc('5:45 es…', ['quarter to six', 'quarter to five', 'quarter past six', 'half to six']),
        mc('3:00 es…', ["three o'clock", "o'clock three", 'three hours', 'the three']),
        mc('"Watch" es…', ['reloj de pulsera', 'reloj de pared', 'despertador', 'minuto']),
        match([
          ['6:05', 'five past six'],
          ['6:20', 'twenty past six'],
          ['6:40', 'twenty to seven'],
          ['6:55', 'five to seven'],
        ]),
        fill("It's ten ___. (10:00 en punto)", ["o'clock", 'oclock']),
        fill('The class starts ___ nine. (a las)', 'at'),
        fill("It's half ___ four. (4:30)", 'past'),
        order('What time is it?', '¿Qué hora es?'),
        order('The film starts at eight.', 'La película empieza a las ocho.'),
        listen("It's quarter past two."),
        listen('I get up at seven.'),
      ],
      exam: [
        mc('8:30 es…', ['half past eight', 'half past nine', 'half to nine', 'eight and half']),
        mc('10:45 es…', ['quarter to eleven', 'quarter to ten', 'quarter past eleven', 'forty-five past ten']),
        mc('4:10 es…', ['ten past four', 'ten to four', 'four to ten', 'ten past five']),
        mc('1:50 es…', ['ten to two', 'ten to one', 'fifty past two', 'ten past two']),
        mc('7:05 en forma digital es…', ['seven oh five', 'seven zero five', 'seven and five', 'five seven']),
        mc('Elige la correcta:', ['The meeting is at three.', 'The meeting is in three.', 'The meeting is on three.', 'The meeting is to three.']),
        mc('"Midnight" es…', ['medianoche', 'mediodía', 'de la mañana', 'la noche entera']),
        mc('"Do you have the time?" significa…', ['¿Tienes hora?', '¿Tienes tiempo?', '¿Tienes reloj?', '¿Llegas a tiempo?']),
        fill("It's quarter ___ six. (5:45)", 'to'),
        fill("It's twenty ___ eleven. (11:20)", 'past'),
        fill('The shop opens at 9 ___. (de la mañana)', ['a.m.', 'am', 'a.m']),
        fill('What ___ does the bus leave? (hora)', 'time'),
        match([
          ['clock', 'reloj de pared'],
          ['alarm clock', 'despertador'],
          ['noon', 'mediodía'],
          ['on time', 'puntual'],
        ]),
        order('The bank opens at half past eight.', 'El banco abre a las ocho y media.'),
        order('I have lunch at about two.', 'Como a eso de las dos.'),
        listen("It's ten to six."),
        listen('The train leaves at nine fifteen.'),
      ],
    },
  ],
  [
    'a1-have-got',
    {
      id: 'a1-adjectives',
      level: 'A1',
      title: 'Common adjectives and opposites',
      titleEs: 'Adjetivos comunes y sus opuestos',
      category: 'vocabulary',
      summary: 'big / small, old / new, cheap / expensive; very, really; a big house',
      goal: 'Describir personas, cosas y lugares con adjetivos sencillos.',
      keywords: ['adjetivos', 'opuestos', 'contrarios', 'describir', 'adjectives', 'opposites'],
      lesson: [
        {
          title: 'Dónde va el adjetivo',
          points: [
            'El adjetivo va **antes** del sustantivo: *a **big** house* (una casa grande), *a **red** car*.',
            'O **después** del verbo *to be*: *The house is **big**.*',
            'El adjetivo **no cambia** en plural: *two big houses* (no *bigs*).',
            'Con *a / an*, fíjate en el sonido del adjetivo: *an old car*, *a new car*.',
          ],
          examples: [
            ex('She has a small dog.', 'Ella tiene un perro pequeño.'),
            ex('These shoes are new.', 'Estos zapatos son nuevos.'),
            ex("It's an old city.", 'Es una ciudad antigua.'),
          ],
          tip: 'Error común: *a house big* ✗ → *a big house* ✓; *reds cars* ✗ → *red cars* ✓.',
        },
        {
          title: 'Opuestos para describir cosas',
          table: {
            head: ['Adjetivo', 'Opuesto', 'Español'],
            rows: [
              ['big', 'small', 'grande / pequeño'],
              ['new', 'old', 'nuevo / viejo'],
              ['cheap', 'expensive', 'barato / caro'],
              ['hot', 'cold', 'caliente / frío'],
              ['fast', 'slow', 'rápido / lento'],
              ['easy', 'difficult', 'fácil / difícil'],
              ['clean', 'dirty', 'limpio / sucio'],
              ['full', 'empty', 'lleno / vacío'],
            ],
          },
        },
        {
          title: 'Opuestos para describir personas',
          table: {
            head: ['Adjetivo', 'Opuesto', 'Español'],
            rows: [
              ['tall', 'short', 'alto / bajo'],
              ['young', 'old', 'joven / mayor'],
              ['happy', 'sad', 'feliz / triste'],
              ['friendly', 'unfriendly', 'amable / antipático'],
              ['busy', 'free', 'ocupado / libre'],
              ['tired', 'awake', 'cansado / despierto'],
            ],
          },
          tip: '*Old* es opuesto de *new* para cosas y de *young* para personas. *Short* es opuesto de *tall* (personas) y de *long* (cosas).',
        },
        {
          title: 'Very, really y not very',
          points: [
            '**very** y **really** = muy: *It\'s very cold today.* · *She\'s really nice.*',
            '**not very** suaviza: *The hotel isn\'t very good* (no es muy bueno).',
            '**too** = demasiado (algo negativo): *This bag is too expensive.*',
          ],
          examples: [
            ex('The test was very easy.', 'El examen fue muy fácil.'),
            ex("My phone isn't very new.", 'Mi teléfono no es muy nuevo.'),
          ],
        },
      ],
      vocab: vocab(`
        big | grande | We live in a big city.
        small | pequeño | I have a small car.
        new | nuevo | Is that a new phone?
        old | viejo, antiguo, mayor | This is an old building.
        cheap | barato | The bus is cheap.
        expensive | caro | Taxis are expensive.
        easy | fácil | English is easy!
        difficult | difícil | This exercise is difficult.
        fast | rápido | My computer is fast.
        slow | lento | The internet is slow today.
        clean | limpio | The kitchen is clean.
        dirty | sucio | My shoes are dirty.
        tall | alto (persona) | My brother is very tall.
        short | bajo, corto | She has short hair.
        young | joven | My teacher is young.
        happy | feliz | I'm happy today.
        sad | triste | Why are you sad?
        beautiful | bonito, hermoso | What a beautiful day!
        ugly | feo | It's an ugly building.
        busy | ocupado | I'm busy on Monday.
      `),
      practice: [
        mc('El opuesto de "cheap" es…', ['expensive', 'small', 'easy', 'old']),
        mc('El opuesto de "fast" es…', ['slow', 'short', 'empty', 'free']),
        mc('Elige la correcta:', ['a big house', 'a house big', 'a bigs house', 'big a house']),
        mc('Elige la correcta:', ['two red cars', 'two reds cars', 'two cars reds', 'two car red']),
        mc('"Busy" significa…', ['ocupado', 'aburrido', 'cansado', 'contento']),
        match([
          ['hot', 'cold'],
          ['clean', 'dirty'],
          ['full', 'empty'],
          ['happy', 'sad'],
        ]),
        fill("My grandmother is old, but my sister is ___. (joven)", 'young'),
        fill('This exercise is very ___. (fácil)', 'easy'),
        fill("It's an ___ city. (antigua)", 'old'),
        order('She has a small dog.', 'Ella tiene un perro pequeño.'),
        order('The hotel is very expensive.', 'El hotel es muy caro.'),
        listen('It is a beautiful day.'),
        listen('My brother is very tall.'),
      ],
      exam: [
        mc('El opuesto de "tall" (persona) es…', ['short', 'small', 'young', 'thin']),
        mc('El opuesto de "difficult" es…', ['easy', 'slow', 'cheap', 'new']),
        mc('El opuesto de "new" (cosa) es…', ['old', 'young', 'short', 'dirty']),
        mc('Elige la correcta:', ['They are new shoes.', 'They are news shoes.', 'They are shoes news.', 'They are new shoe.']),
        mc('Elige la correcta:', ['It is an old car.', 'It is a old car.', 'It is old a car.', 'It is car old.']),
        mc('"Too expensive" significa…', ['demasiado caro', 'muy barato', 'también caro', 'bastante barato']),
        mc('"Dirty" significa…', ['sucio', 'difícil', 'oscuro', 'lleno']),
        fill('The bottle is ___. There is no water. (vacía)', 'empty'),
        fill('Taxis are ___, but the bus is cheap. (caros)', 'expensive'),
        fill('The test was ___ easy. (muy)', ['very', 'really']),
        fill("I'm ___ today. I have three meetings. (ocupado)", 'busy'),
        match([
          ['beautiful', 'bonito'],
          ['ugly', 'feo'],
          ['slow', 'lento'],
          ['young', 'joven'],
        ]),
        order('We live in a big city.', 'Vivimos en una ciudad grande.'),
        order("My phone isn't very new.", 'Mi teléfono no es muy nuevo.'),
        listen('The kitchen is clean.'),
        listen('This bag is too expensive.'),
      ],
    },
  ],
  [
    'a1-routine',
    {
      id: 'a1-common-verbs',
      level: 'A1',
      title: 'Everyday verbs: have, go, do, make, take',
      titleEs: 'Verbos de todos los días: have, go, do, make y take',
      category: 'vocabulary',
      summary: 'have breakfast, go shopping, do homework, make dinner, take a photo',
      goal: 'Usar las expresiones más comunes con have, go, do, make y take.',
      keywords: ['verbos', 'expresiones', 'hacer', 'make', 'do', 'have', 'go', 'take', 'collocations'],
      lesson: [
        {
          title: 'Have: comer, tomar y tener',
          points: [
            '**have** se usa con las comidas: *have breakfast / lunch / dinner*.',
            'Y con bebidas y comida: *have a coffee*, *have a sandwich*.',
            'También en: *have a shower* (ducharse), *have a good time* (pasarla bien), *have a break* (tomar un descanso).',
          ],
          examples: [
            ex('I have breakfast at eight.', 'Desayuno a las ocho.'),
            ex('Have a good day!', '¡Que tengas buen día!'),
          ],
        },
        {
          title: 'Go: ir a hacer algo',
          points: [
            '**go + -ing** para actividades: *go shopping*, *go swimming*, *go running*.',
            '**go to** + lugar: *go to work*, *go to school*, *go to the cinema*.',
            'Sin *to* en: *go home*, *go out* (salir), *go to bed* (sí lleva *to*).',
          ],
          examples: [
            ex('We go shopping on Saturdays.', 'Vamos de compras los sábados.'),
            ex('I go home at six.', 'Me voy a casa a las seis.'),
          ],
          tip: 'Error común: *go to home* ✗ → *go home* ✓.',
        },
        {
          title: 'Do y make: los dos son "hacer"',
          body: 'En español los dos se traducen como **hacer**. En general, **do** es para tareas y actividades, y **make** es para crear o producir algo.',
          table: {
            head: ['do', 'make'],
            rows: [
              ['do homework (hacer la tarea)', 'make dinner (hacer la cena)'],
              ['do the housework (las tareas de la casa)', 'make a cake (hacer un pastel)'],
              ['do exercise (hacer ejercicio)', 'make a mistake (cometer un error)'],
              ['do the shopping (hacer las compras)', 'make a phone call (hacer una llamada)'],
              ['do the dishes (lavar los platos)', 'make the bed (tender la cama)'],
            ],
          },
        },
        {
          title: 'Take: tomar y llevar',
          points: [
            '**take a photo** = tomar una foto · **take a bus / a taxi** = tomar un autobús / taxi.',
            '**take time** = tardar: *It takes 20 minutes.*',
            '**take medicine** = tomar medicina · **take an exam** = presentar un examen.',
          ],
          examples: [
            ex('Can I take a photo?', '¿Puedo tomar una foto?'),
            ex('I take the bus to work.', 'Tomo el autobús para ir al trabajo.'),
          ],
        },
      ],
      vocab: vocab(`
        have breakfast | desayunar | I have breakfast at seven.
        have lunch | comer, almorzar | We have lunch at two.
        have dinner | cenar | They have dinner at nine.
        have a shower | ducharse | I have a shower every morning.
        have a good time | pasarla bien | Have a good time at the party!
        go shopping | ir de compras | Let's go shopping.
        go swimming | ir a nadar | I go swimming on Mondays.
        go home | ir a casa | I go home at six.
        go out | salir | Do you go out on Fridays?
        do homework | hacer la tarea | Do your homework, please.
        do exercise | hacer ejercicio | I do exercise every day.
        do the dishes | lavar los platos | I do the dishes after dinner.
        make dinner | hacer la cena | My dad makes dinner.
        make a mistake | cometer un error | Don't worry, everyone makes mistakes.
        make the bed | tender la cama | I make my bed every day.
        take a photo | tomar una foto | Take a photo of us!
        take the bus | tomar el autobús | I take the bus to school.
      `),
      practice: [
        mc('"Desayunar" es…', ['have breakfast', 'make breakfast', 'do breakfast', 'take breakfast']),
        mc('"Hacer la tarea" es…', ['do homework', 'make homework', 'have homework', 'go homework']),
        mc('"Cometer un error" es…', ['make a mistake', 'do a mistake', 'have a mistake', 'take a mistake']),
        mc('Elige la correcta:', ['I go home at six.', 'I go to home at six.', 'I go at home at six.', 'I go in home at six.']),
        mc('"Tomar una foto" es…', ['take a photo', 'make a photo', 'do a photo', 'have a photo']),
        match([
          ['go', 'shopping'],
          ['do', 'the dishes'],
          ['make', 'the bed'],
          ['have', 'a shower'],
        ]),
        fill('I ___ exercise every day. (hago)', 'do'),
        fill('My mum ___ dinner on Sundays. (hace)', 'makes'),
        fill('We go ___ on Saturdays. (de compras)', 'shopping'),
        order('I have lunch at two.', 'Como a las dos.'),
        order('I take the bus to work.', 'Tomo el autobús al trabajo.'),
        listen('Have a good day!'),
        listen('We go swimming on Mondays.'),
      ],
      exam: [
        mc('"Cenar" es…', ['have dinner', 'make dinner', 'do dinner', 'take dinner']),
        mc('"Lavar los platos" es…', ['do the dishes', 'make the dishes', 'have the dishes', 'go the dishes']),
        mc('"Tender la cama" es…', ['make the bed', 'do the bed', 'have the bed', 'take the bed']),
        mc('Elige la correcta:', ['Do you go out on Fridays?', 'Do you make out on Fridays?', 'Do you do out on Fridays?', 'Do you go outside of Fridays?']),
        mc('Elige la correcta:', ['It takes twenty minutes.', 'It makes twenty minutes.', 'It does twenty minutes.', 'It has twenty minutes.']),
        mc('"Ducharse" es…', ['have a shower', 'make a shower', 'do a shower', 'go a shower']),
        fill("Don't worry. Everyone ___ mistakes. (comete)", 'makes'),
        fill('Can I ___ a photo, please? (tomar)', 'take'),
        fill('We ___ breakfast at seven. (desayunamos)', 'have'),
        fill('I go ___ at six. (a casa)', 'home'),
        match([
          ['make', 'a phone call'],
          ['do', 'homework'],
          ['go', 'swimming'],
          ['take', 'a taxi'],
        ]),
        order('I do my homework after school.', 'Hago la tarea después de la escuela.'),
        order('Have a good time at the party!', '¡Pásala bien en la fiesta!'),
        listen('My dad makes dinner.'),
        listen('I take the bus to school.'),
      ],
    },
  ],
];
