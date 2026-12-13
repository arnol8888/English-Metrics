import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

/** Topics added in the third round, each placed after the topic named first. */
export const part6: [string, Unit][] = [
  [
    'c2-register-style',
    {
      id: 'c2-vague-language',
      level: 'C2',
      title: 'Vague language: sort of, -ish, give or take, and so on',
      titleEs: 'Lenguaje impreciso: sort of, -ish, give or take, and so on',
      category: 'skills',
      summary: 'sort of / kind of, -ish, or so, give or take, and stuff like that, whatsit, thingy, loads',
      goal: 'Sonar natural en conversación usando la imprecisión que usan los nativos, y saber cuándo evitarla.',
      keywords: ['lenguaje impreciso', 'vago', 'coloquial', 'conversacion natural', 'sort of', 'kind of', 'nativo'],
      lesson: [
        {
          title: 'Por qué ser impreciso',
          body: 'Los nativos no hablan como un libro. Ser impreciso a propósito suena **relajado y cercano**, suaviza opiniones y evita sonar pedante cuando el dato exacto no importa.',
          tip: 'En un informe, un correo formal o un examen escrito, este lenguaje **sobra**. Es para la conversación.',
        },
        {
          title: 'Aproximar números y horas',
          points: [
            '**-ish**: *Come round at seven**ish**.* · *She\'s forty**ish**.*',
            '**or so**: *It took an hour **or so**.*',
            '**give or take**: *It\'s 200 kilometres, **give or take**.*',
            '**something like / in the region of**: *It cost **something like** £500.*',
            '**loads / tons / a bunch of**: *There were **loads of** people.*',
          ],
        },
        {
          title: 'Suavizar: sort of, kind of, a bit',
          examples: [
            ex("It's sort of difficult to explain.", 'Es como difícil de explicar.'),
            ex("I'm kind of tired, to be honest.", 'La verdad estoy algo cansado.'),
            ex('It was a bit of a disaster.', 'Fue un poco un desastre.'),
            ex("He's not exactly the friendliest person.", 'No es precisamente la persona más simpática.'),
          ],
          tip: '*Not exactly* + algo positivo es una forma muy británica de criticar con suavidad.',
        },
        {
          title: 'Cerrar listas y nombrar sin el nombre',
          points: [
            'Para cerrar listas: **and so on, and stuff (like that), and things, or whatever, and all that**.',
            'Cuando no recuerdas la palabra: **thingy, whatsit, what\'s-his-name, what\'s-her-name**.',
            '*Pass me the **thingy**, the… you know, the remote.*',
          ],
        },
      ],
      vocab: vocab(`
        sort of | más o menos, como | It's sort of complicated.
        kind of | algo, un poco | I'm kind of busy right now.
        -ish | más o menos (con números) | Let's meet at sixish.
        or so | más o menos | It'll take a week or so.
        give or take | más o menos, arriba o abajo | Two hours, give or take.
        something like | algo así como | It cost something like fifty pounds.
        in the region of | del orden de | in the region of a million
        and so on | etcétera | books, films and so on
        and stuff like that | y cosas así | We talked about music and stuff like that.
        or whatever | o lo que sea | Bring a cake or whatever.
        thingy | cosa, chisme | Where's the thingy for the TV?
        what's-his-name | fulano, como se llame | What's-his-name from the office called.
        a bit of a | un poco un | It was a bit of a shock.
        not exactly | no precisamente | It's not exactly cheap.
      `),
      practice: [
        mc('"Nos vemos a eso de las siete" es…', ["Let's meet at sevenish.", "Let's meet at seven exactly.", "Let's meet at seven or whatever o'clock.", "Let's meet sevenly."]),
        mc('"It took an hour or so" significa…', ['Tardó más o menos una hora.', 'Tardó una hora exacta.', 'Tardó una o dos horas seguro.', 'No tardó nada.']),
        mc('"It\'s not exactly cheap" quiere decir…', ['Es bastante caro.', 'Es barato.', 'No sé el precio exacto.', 'Es gratis.']),
        mc('¿Dónde NO deberías usar "and stuff like that"?', ['en un informe formal', 'con amigos', 'en una charla relajada', 'en un mensaje a tu hermano']),
        mc('"Thingy" se usa cuando…', ['no recuerdas el nombre de algo', 'algo es pequeño', 'algo es bonito', 'algo es muy caro']),
        match([
          ['give or take', 'más o menos'],
          ['or whatever', 'o lo que sea'],
          ['a bit of a', 'un poco un'],
          ['and so on', 'etcétera'],
        ]),
        fill("It's ___ of difficult to explain. (como)", ['sort', 'kind']),
        fill('She must be forty___. (cuarenta y pico)', 'ish'),
        fill("It's 200 kilometres, give or ___.", 'take'),
        order('It was a bit of a disaster.', 'Fue un poco un desastre.'),
        order("I'm kind of tired, to be honest.", 'La verdad estoy algo cansado.'),
        listen("We talked about music and stuff like that."),
        listen("It'll take a week or so."),
      ],
      exam: [
        mc('"Costó algo así como 500 libras" es…', ['It cost something like £500.', 'It cost something £500 like.', 'It cost like something £500.', 'It cost £500 something.']),
        mc('Elige la frase más natural en una conversación:', ['There were loads of people.', 'There was an elevated quantity of persons.', 'People were in a big number.', 'There were people of loads.']),
        mc('"What\'s-his-name called" significa…', ['Llamó fulano, el que no recuerdo cómo se llama.', 'Llamó alguien preguntando su nombre.', '¿Cómo se llama el que llamó?', 'Llamó para dar su nombre.']),
        mc('¿Cuál suaviza una crítica?', ["He's not exactly the friendliest person.", 'He is a very unfriendly person.', 'He is the worst person.', 'He is unfriendly, period.']),
        mc('"In the region of a million" significa…', ['alrededor de un millón', 'en la región de un millón de habitantes', 'exactamente un millón', 'más de un millón seguro']),
        mc('En un informe académico, "kind of interesting" debería cambiarse por…', ['quite interesting', 'sort of interesting', 'interesting and stuff', 'interestingish']),
        fill('Bring a salad, some drinks, or ___. (o lo que sea)', 'whatever'),
        fill("Where's the ___ for the TV? (el chisme)", ['thingy', 'whatsit']),
        fill('It was a bit ___ a shock.', 'of'),
        fill('It will take an hour ___ so.', 'or'),
        match([
          ['sort of', 'más o menos'],
          ['something like', 'algo así como'],
          ['not exactly', 'no precisamente'],
          ['in the region of', 'del orden de'],
        ]),
        order('Come round at sevenish.', 'Ven a eso de las siete.'),
        order("It's sort of complicated to explain.", 'Es como complicado de explicar.'),
        listen("It's two hours away, give or take."),
        listen('We need pens, paper and so on.'),
      ],
    },
  ],
];
