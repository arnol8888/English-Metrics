import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

/** Topics added in the third round, each placed after the topic named first. */
export const part6: [string, Unit][] = [
  [
    'b2-both-either-neither',
    {
      id: 'b2-quantifiers-advanced',
      level: 'B2',
      title: 'Advanced quantifiers: few vs a few, plenty of, hardly any, a great deal of',
      titleEs: 'Cuantificadores avanzados: few / a few, plenty of, hardly any…',
      category: 'grammar',
      summary: 'few / a few, little / a little, plenty of, hardly any, a great deal of, a large number of, most of',
      goal: 'Hablar de cantidades con precisión y con el matiz correcto.',
      keywords: ['cuantificadores', 'cantidades', 'few', 'little', 'plenty', 'hardly any'],
      lesson: [
        {
          title: 'Few o a few, little o a little',
          body: 'La diferencia está en el **matiz**: con *a* la cantidad es pequeña pero **suficiente** (positivo). Sin *a* la cantidad es **casi nada** (negativo).',
          table: {
            head: ['', 'Contables', 'Incontables', 'Matiz'],
            rows: [
              ['positivo', 'a few friends', 'a little time', 'unos cuantos, algo: suficiente'],
              ['negativo', 'few friends', 'little time', 'pocos, poco: casi nada'],
              ['muy pocos', 'very few', 'very little', 'casi nada'],
              ['bastantes', 'quite a few', 'quite a bit of', 'un buen número'],
            ],
          },
          examples: [
            ex("I've got a few friends here, so I'm not lonely.", 'Tengo algunos amigos aquí, así que no estoy solo.'),
            ex('Few people understood the joke.', 'Poca gente entendió el chiste.'),
          ],
        },
        {
          title: 'Mucha cantidad',
          points: [
            '**plenty of** = de sobra, más que suficiente: *Don\'t rush, we\'ve got **plenty of** time.*',
            '**a large number of** + contables: *a large number of complaints*.',
            '**a great deal of / a large amount of** + incontables (formal): *a great deal of money*.',
            '**loads of / tons of** (informal): *loads of people*.',
          ],
          tip: '*A large amount of people* ✗ → *a large **number** of people* ✓. **Amount** va con incontables y **number** con contables.',
        },
        {
          title: 'Casi nada: hardly any, no, none',
          points: [
            '**hardly any** = casi ningún / casi nada: *There\'s **hardly any** milk left.*',
            '**no** + sustantivo (verbo afirmativo): *There\'s **no** sugar.* = *There isn\'t **any** sugar.*',
            '**none (of)** sin sustantivo detrás: *"How many came?" "**None**."* · ***None of** my friends came.*',
          ],
          tip: 'No se usan dos negativos: *There isn\'t no sugar* ✗ → *There\'s no sugar* o *There isn\'t any sugar* ✓.',
        },
        {
          title: 'Most, most of y la mayoría',
          points: [
            '**most** + sustantivo en general: ***Most** people like music.* (sin *the*, sin *of*)',
            '**most of** + the / my / these…: ***Most of the** students passed.*',
            '**the majority of** (más formal): *The majority of voters…*',
          ],
          tip: 'Error común: *The most of people* ✗ → *Most people* ✓.',
        },
      ],
      vocab: vocab(`
        a few | unos cuantos | I've got a few ideas.
        few | pocos (casi ninguno) | Few people know the answer.
        a little | un poco (suficiente) | I speak a little Italian.
        little | poco (casi nada) | There's little hope now.
        quite a few | bastantes | Quite a few people came.
        plenty of | de sobra | We've got plenty of food.
        a great deal of | gran cantidad de | It takes a great deal of effort.
        a large number of | gran número de | A large number of people complained.
        hardly any | casi ningún, casi nada | There's hardly any milk left.
        none of | ninguno de | None of my friends came.
        most of | la mayoría de | Most of the shops were closed.
        the majority of | la mayoría de | The majority of students agreed.
        loads of | montones de | There were loads of people.
      `),
      practice: [
        mc("Don't worry, I've got ___ money. I can lend you some. (algo, suficiente)", ['a little', 'little', 'few', 'a few']),
        mc('___ people came to the meeting. It was almost empty.', ['Few', 'A few', 'A little', 'Little']),
        mc('Elige la correcta:', ['Most people like music.', 'The most people like music.', 'Most of people like music.', 'The most of people like music.']),
        mc('Elige la correcta:', ['a large number of complaints', 'a large amount of complaints', 'a great deal of complaints', 'a large number of advice']),
        mc("There's ___ milk left. We need to buy some. (casi nada)", ['hardly any', 'hardly no', 'any hardly', 'none']),
        match([
          ['plenty of', 'de sobra'],
          ['quite a few', 'bastantes'],
          ['none of', 'ninguno de'],
          ['loads of', 'montones de'],
        ]),
        fill("Don't rush. We've got ___ of time.", 'plenty'),
        fill('___ of my friends came. Not one! (Ninguno)', 'None'),
        fill('It takes a great ___ of effort. (gran cantidad)', 'deal'),
        order('Most of the shops were closed.', 'La mayoría de las tiendas estaban cerradas.'),
        order('I have a few questions for you.', 'Tengo algunas preguntas para ti.'),
        listen('There is hardly any time left.'),
        listen('Quite a few people agreed with her.'),
      ],
      exam: [
        mc('He has ___ friends, so he often feels lonely.', ['few', 'a few', 'a little', 'little']),
        mc("I speak ___ Japanese. Enough to order food. (un poco)", ['a little', 'little', 'a few', 'few']),
        mc('Elige la correcta:', ["There isn't any sugar.", "There isn't no sugar.", "There's no any sugar.", "There's none sugar."]),
        mc('Elige la correcta:', ['A large number of people complained.', 'A large amount of people complained.', 'A great deal of people complained.', 'A large number of people complaint.']),
        mc('"Plenty of" significa…', ['de sobra', 'muy poco', 'algo de', 'casi nada']),
        mc('Elige la correcta:', ['The majority of students passed.', 'The majority of the students passed it all of.', 'Majority of students passed.', 'The most of students passed.']),
        fill('There were ___ of people at the concert. (montones, informal)', ['loads', 'tons', 'lots']),
        fill('There is ___ hope of finding them now. (poca, casi nada)', 'little'),
        fill('"How many tickets are left?" "___." (Ninguno)', 'None'),
        fill('We had ___ any problems. (casi ningún)', 'hardly'),
        match([
          ['a few', 'unos cuantos'],
          ['few', 'pocos'],
          ['a little', 'un poco'],
          ['little', 'poco'],
        ]),
        order('None of my friends came to the party.', 'Ninguno de mis amigos vino a la fiesta.'),
        order('It takes a great deal of patience.', 'Requiere muchísima paciencia.'),
        listen('We have plenty of food for everyone.'),
        listen('Very few people know the answer.'),
      ],
    },
  ],
  [
    'b2-crime-law',
    {
      id: 'b2-science-technology',
      level: 'B2',
      title: 'Science and technology',
      titleEs: 'La ciencia y la tecnología',
      category: 'vocabulary',
      summary: 'research, experiment, breakthrough, artificial intelligence, device, upgrade, cutting-edge',
      goal: 'Hablar de avances científicos y tecnológicos y de su impacto en la vida diaria.',
      keywords: ['ciencia', 'tecnologia', 'inteligencia artificial', 'investigacion', 'science', 'technology', 'AI'],
      lesson: [
        {
          title: 'La investigación científica',
          points: [
            '**research** (incontable) = investigación: *do research into…* · *a piece of research*.',
            '**carry out an experiment** = hacer un experimento · **test a theory** = poner a prueba una teoría.',
            '**discovery** = descubrimiento (algo que ya existía) · **invention** = invento (algo nuevo).',
            '**breakthrough** = gran avance · **findings / results** = resultados · **evidence** = pruebas.',
          ],
          tip: '*Researches* casi nunca se usa: *research* es incontable. Di *a lot of research*, no *a lot of researches*.',
        },
        {
          title: 'La tecnología de todos los días',
          table: {
            head: ['Inglés', 'Español'],
            rows: [
              ['device / gadget', 'dispositivo / aparato'],
              ['update / upgrade', 'actualizar / mejorar a una versión superior'],
              ['download / upload', 'descargar / subir'],
              ['user-friendly', 'fácil de usar'],
              ['cutting-edge / state-of-the-art', 'de vanguardia / de última generación'],
              ['outdated / obsolete', 'anticuado / obsoleto'],
              ['artificial intelligence (AI)', 'inteligencia artificial'],
              ['data / privacy / security', 'datos / privacidad / seguridad'],
            ],
          },
        },
        {
          title: 'Hablar del impacto',
          examples: [
            ex('Technology has transformed the way we work.', 'La tecnología ha transformado nuestra forma de trabajar.'),
            ex("We're becoming too dependent on our phones.", 'Nos estamos volviendo demasiado dependientes del teléfono.'),
            ex('AI could replace some jobs, but it will create others.', 'La IA podría reemplazar algunos empleos, pero creará otros.'),
            ex('The benefits outweigh the risks.', 'Los beneficios superan a los riesgos.'),
            ex('It raises serious concerns about privacy.', 'Plantea serias preocupaciones sobre la privacidad.'),
          ],
        },
        {
          title: 'Colocaciones útiles',
          points: [
            '**make progress** (avanzar), **make a discovery**, **make a breakthrough**.',
            '**conduct / carry out research**, **run a test**, **collect data**.',
            '**keep up with** = mantenerse al día: *It\'s hard to keep up with new technology.*',
            '**a side effect** = un efecto secundario · **a drawback** = una desventaja.',
          ],
        },
      ],
      vocab: vocab(`
        research | investigación | They're doing research into cancer.
        experiment | experimento | We carried out an experiment.
        breakthrough | gran avance | It was a major breakthrough.
        discovery | descubrimiento | The discovery of penicillin changed medicine.
        evidence | pruebas, evidencia | There's no evidence for that.
        findings | resultados, hallazgos | The findings were published last week.
        device | dispositivo | Turn off all electronic devices.
        upgrade | mejorar, actualizar a una versión superior | I need to upgrade my laptop.
        user-friendly | fácil de usar | The app is very user-friendly.
        cutting-edge | de vanguardia | They use cutting-edge technology.
        outdated | anticuado | My phone is completely outdated.
        artificial intelligence | inteligencia artificial | Artificial intelligence is everywhere.
        privacy | privacidad | Social media is a threat to privacy.
        keep up with | mantenerse al día con | I can't keep up with all the changes.
        drawback | desventaja | The main drawback is the price.
        outweigh | superar, pesar más que | The benefits outweigh the risks.
      `),
      practice: [
        mc('"Gran avance" es…', ['breakthrough', 'breakdown', 'outbreak', 'break-in']),
        mc('Elige la correcta:', ["They're doing a lot of research.", "They're doing a lot of researches.", "They're making many researches.", "They're doing a research lots."]),
        mc('"Fácil de usar" es…', ['user-friendly', 'easy-user', 'friendly-use', 'user-easy']),
        mc('"Invention" o "discovery": la penicilina fue un…', ['discovery', 'invention', 'device', 'upgrade']),
        mc('"Drawback" significa…', ['desventaja', 'retroceso tecnológico', 'dibujo', 'devolución']),
        match([
          ['device', 'dispositivo'],
          ['outdated', 'anticuado'],
          ['findings', 'resultados'],
          ['privacy', 'privacidad'],
        ]),
        fill('We carried ___ an experiment in the lab.', 'out'),
        fill("It's hard to keep ___ with new technology.", 'up'),
        fill('The benefits ___ the risks. (superan)', 'outweigh'),
        order('Technology has transformed the way we work.', 'La tecnología ha transformado cómo trabajamos.'),
        order('There is no evidence for that theory.', 'No hay pruebas de esa teoría.'),
        listen('It was a major breakthrough in medicine.'),
        listen('I need to upgrade my laptop.'),
      ],
      exam: [
        mc('"De vanguardia" es…', ['cutting-edge', 'edge-cutting', 'front-line tech', 'avant-tech']),
        mc('Elige la correcta:', ['There is a lot of evidence.', 'There are a lot of evidences.', 'There is many evidence.', 'There are an evidence.']),
        mc('"Side effect" es…', ['efecto secundario', 'efecto lateral de pantalla', 'efecto especial', 'efecto al lado']),
        mc('Elige la colocación correcta:', ['make a discovery', 'do a discovery', 'take a discovery', 'have a discovery']),
        mc('"It raises concerns about privacy" significa…', ['Plantea preocupaciones sobre la privacidad.', 'Aumenta la privacidad.', 'Levanta la privacidad.', 'Cuida la privacidad.']),
        mc('"Obsolete" significa…', ['obsoleto', 'absoluto', 'observado', 'obligatorio']),
        fill('The ___ were published last week. (resultados)', ['findings', 'results']),
        fill("We're becoming too dependent ___ our phones.", 'on'),
        fill('Please turn off all electronic ___. (dispositivos)', 'devices'),
        fill('Scientists have ___ great progress. (hecho)', 'made'),
        match([
          ['breakthrough', 'gran avance'],
          ['evidence', 'pruebas'],
          ['upgrade', 'mejorar'],
          ['drawback', 'desventaja'],
        ]),
        order('Artificial intelligence could replace some jobs.', 'La inteligencia artificial podría reemplazar algunos empleos.'),
        order('The app is very user-friendly.', 'La aplicación es muy fácil de usar.'),
        listen('The benefits clearly outweigh the risks.'),
        listen("I can't keep up with all the changes."),
      ],
    },
  ],
  [
    'b2-presentations',
    {
      id: 'b2-meetings',
      level: 'B2',
      title: 'Meetings: interrupting, clarifying and summarising',
      titleEs: 'Reuniones de trabajo: interrumpir, aclarar y resumir',
      category: 'skills',
      summary: "Sorry to interrupt, but… / Could you clarify…? / So, to sum up… / Let's move on",
      goal: 'Participar en una reunión en inglés: opinar, interrumpir con cortesía, aclarar y cerrar acuerdos.',
      keywords: ['reuniones', 'trabajo', 'juntas', 'meetings', 'business', 'oficina'],
      lesson: [
        {
          title: 'Abrir y dirigir la reunión',
          examples: [
            ex("Shall we get started? Thanks for coming.", '¿Empezamos? Gracias por venir.'),
            ex("The purpose of today's meeting is to agree on the budget.", 'El objetivo de hoy es acordar el presupuesto.'),
            ex("Let's move on to the next item on the agenda.", 'Pasemos al siguiente punto del orden del día.'),
            ex("We're running out of time, so let's keep it brief.", 'Se nos acaba el tiempo, así que seamos breves.'),
          ],
        },
        {
          title: 'Interrumpir y retomar la palabra',
          points: [
            '*Sorry to interrupt, but…* · *Can I just come in here?* · *If I could just add something…*',
            'Para que no te interrumpan: *If I could just finish my point…* · *Bear with me for a second.*',
            'Para dar la palabra: *What do you think, Ana?* · *Would anyone like to add anything?*',
          ],
          tip: 'En inglés de negocios se suavizan mucho las interrupciones con **just**, **sorry** y preguntas: *Could I just…?* suena mucho mejor que *Wait, I want to say…*',
        },
        {
          title: 'Aclarar y confirmar',
          examples: [
            ex('Could you clarify what you mean by "soon"?', '¿Podrías aclarar a qué te refieres con "pronto"?'),
            ex('Sorry, I didn\'t quite catch that.', 'Perdón, no alcancé a entender eso.'),
            ex('So what you\'re saying is that we need more staff?', '¿Entonces lo que dices es que necesitamos más personal?'),
            ex('Just to confirm, the deadline is Friday?', 'Solo para confirmar, ¿la fecha límite es el viernes?'),
          ],
        },
        {
          title: 'Cerrar: resumir y repartir tareas',
          points: [
            '*So, to sum up, we\'ve agreed to…* · *Let\'s recap the main points.*',
            '**action points** = tareas acordadas: *Who\'s going to take care of that?* · *Carlos will follow up with the client.*',
            '*Let\'s touch base next week.* (hablamos la próxima semana) · *I\'ll send round the minutes.* (el acta)',
          ],
        },
      ],
      vocab: vocab(`
        agenda | orden del día | What's next on the agenda?
        item | punto (de la agenda) | Let's move on to item three.
        minutes | acta de la reunión | Who's taking the minutes?
        chair | presidir, moderar | Laura will chair the meeting.
        interrupt | interrumpir | Sorry to interrupt.
        clarify | aclarar | Could you clarify that point?
        catch | entender (al oír) | I didn't catch your name.
        sum up | resumir | To sum up, we need more time.
        recap | recapitular | Let's recap the key points.
        deadline | fecha límite | The deadline is Friday.
        follow up | dar seguimiento | I'll follow up by email.
        action points | tareas acordadas | Let's go over the action points.
        touch base | ponerse en contacto | Let's touch base next week.
        postpone | posponer | We need to postpone the meeting.
        reach an agreement | llegar a un acuerdo | We finally reached an agreement.
      `),
      practice: [
        mc('Forma educada de interrumpir:', ['Sorry to interrupt, but…', 'Stop, I talk now.', 'Wait, listen to me.', 'No, no, no, my turn.']),
        mc('"Orden del día" es…', ['agenda', 'diary', 'order list', 'day plan']),
        mc('"Minutes" en una reunión es…', ['el acta', 'los minutos que dura', 'la lista de asistentes', 'el descanso']),
        mc('Para resumir al final dices…', ['So, to sum up…', 'So, to begin with…', 'By the way…', 'Shall we get started?']),
        mc('"I didn\'t quite catch that" significa…', ['No alcancé a entender eso.', 'No lo atrapé.', 'No me gustó eso.', 'No lo encontré.']),
        match([
          ['deadline', 'fecha límite'],
          ['postpone', 'posponer'],
          ['clarify', 'aclarar'],
          ['follow up', 'dar seguimiento'],
        ]),
        fill("Let's move ___ to the next item.", 'on'),
        fill('Could you ___ what you mean by "soon"? (aclarar)', 'clarify'),
        fill('We finally ___ an agreement. (llegamos a)', 'reached'),
        order('Shall we get started?', '¿Empezamos?'),
        order('Just to confirm, the deadline is Friday?', 'Solo para confirmar, ¿la fecha límite es el viernes?'),
        listen("Let's touch base next week."),
        listen("I'll send round the minutes this afternoon."),
      ],
      exam: [
        mc('Para que no te interrumpan dices…', ['If I could just finish my point…', 'Sorry to interrupt, but…', 'Could you clarify…?', 'Let\'s move on.']),
        mc('"Chair a meeting" significa…', ['presidir una reunión', 'poner las sillas', 'cancelar una reunión', 'asistir a una reunión']),
        mc('"We\'re running out of time" significa…', ['Se nos acaba el tiempo.', 'Vamos con tiempo de sobra.', 'Corremos contra el reloj de la oficina.', 'Nos fuimos temprano.']),
        mc('Elige la correcta:', ['Who is going to take care of that?', 'Who is going to take care that?', 'Who goes to take care of that?', 'Who is going take care of that?']),
        mc('"Action points" son…', ['las tareas acordadas', 'los puntos de acción de un videojuego', 'las diapositivas', 'los asistentes']),
        mc('"So what you\'re saying is…" sirve para…', ['confirmar que entendiste', 'interrumpir', 'abrir la reunión', 'cerrar la reunión']),
        fill('We need to ___ the meeting until Monday. (posponer)', 'postpone'),
        fill("Let's ___ the key points. (recapitular)", 'recap'),
        fill("I'll follow ___ with the client tomorrow.", 'up'),
        fill('Can I just come ___ here? (intervenir)', 'in'),
        match([
          ['agenda', 'orden del día'],
          ['minutes', 'acta'],
          ['sum up', 'resumir'],
          ['catch', 'entender al oír'],
        ]),
        order("The purpose of today's meeting is to agree on the budget.", 'El objetivo de hoy es acordar el presupuesto.'),
        order('Would anyone like to add anything?', '¿Alguien quiere añadir algo?'),
        listen('Sorry, could you repeat that, please?'),
        listen("We're running out of time, so let's keep it brief."),
      ],
    },
  ],
];
