import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part2: Unit[] = [
  {
    id: 'b2-past-modals',
    level: 'B2',
    title: 'Past modals: must have, might have, can\'t have, needn\'t have',
    titleEs: "Modales en pasado: must have, might have, can't have, needn't have",
    category: 'grammar',
    summary: "She must have forgotten; He can't have seen us; You needn't have bought it",
    goal: 'Hacer deducciones y valoraciones sobre el pasado.',
    lesson: [
      {
        title: 'Deducción sobre el pasado: modal + have + participio',
        table: {
          head: ['Modal', 'Significado', 'Ejemplo'],
          rows: [
            ['must have', 'seguro que sí', 'The ground is wet. It **must have rained**.'],
            ['might / may / could have', 'posiblemente', "She's late. She **might have missed** the bus."],
            ["can't / couldn't have", 'seguro que no', "He **can't have seen** us. He didn't say hello."],
          ],
        },
      },
      {
        title: 'Otros usos',
        points: [
          '**should(n\'t) have**: crítica o arrepentimiento: *You should have called me.*',
          '**could have**: posibilidad no realizada: *You could have been killed!* (¡Te pudiste haber matado!)',
          "**needn't have + participio**: hiciste algo innecesario: *You needn't have brought wine. We have lots.*",
          "**didn't need to + infinitivo**: no era necesario (y probablemente no lo hiciste): *I didn't need to take a taxi, so I walked.*",
        ],
        tip: '*He must have gone* = seguro que se fue. *He had to go* = tuvo que irse (obligación). ¡No las confundas!',
      },
      {
        title: 'Forma continua',
        body: 'Para deducir acciones en progreso: *She didn\'t answer. She **must have been sleeping**.*',
      },
    ],
    vocab: vocab(`
      deduction | deducción
      evidence | evidencia
      footprints | huellas
      burglar | ladrón (de casas)
      break in | entrar a robar
      misunderstand | malentender
      oversleep | quedarse dormido
      get stuck | quedarse atorado
      vanish | desaparecer
      unnecessary | innecesario
      careless | descuidado
      crash | estrellarse / choque
    `),
    practice: [
      mc("The window is broken. Someone ___ it.", ['must have broken', "can't have broken", 'must break', 'should broken']),
      mc("He ___ the email. He would have replied.", ["can't have read", 'must have read', "mustn't have read", 'should have read']),
      mc("She's not here. She ___ overslept.", ['might have', 'must', "can't have", 'should']),
      mc("You ___ cooked so much. We've already eaten.", ["needn't have", "mustn't have", "can't have", "couldn't"]),
      fill("You ___ have told me it was your birthday! I didn't buy you a present. (deberías)", 'should'),
      fill('They must have ___ (forget) about the meeting.', 'forgotten'),
      fill('Be careful! You could have ___ (kill) yourself!', 'killed'),
      match([
        ['must have', 'seguro que sí (pasado)'],
        ["can't have", 'seguro que no (pasado)'],
        ['might have', 'quizás (pasado)'],
        ["needn't have", 'fue innecesario'],
      ]),
      order('She must have been very tired after the trip.', 'Debió de estar muy cansada después del viaje.'),
      listen("They can't have arrived yet. It's too early."),
    ],
    exam: [
      mc('The burglars ___ through the back window. It was open.', ['must have got in', "can't have got in", 'must get in', 'should have get in']),
      mc("I ___ an umbrella. It didn't rain after all.", ["needn't have taken", "mustn't have taken", "didn't need take", "couldn't have took"]),
      mc('Elige la correcta:', ['He might have missed the train.', 'He might has missed the train.', 'He might missed the train.', 'He might have miss the train.']),
      mc("She ___ stolen the money. She was with me all day.", ["couldn't have", 'must have', 'should have', 'might has']),
      mc("Where were you? You ___ called! I was worried.", ['could have', "can't have", 'must have', 'needn\'t have']),
      fill("I didn't ___ to wake up early, so I slept until 10. (no necesité)", 'need'),
      fill("Their car isn't here. They ___ have left already. (seguro que sí)", 'must'),
      fill('I think I ___ (malentendí) the instructions.', 'misunderstood'),
      fill("The lights were off. They must have ___ (sleep). (forma continua)", 'been sleeping'),
      match([
        ['oversleep', 'quedarse dormido'],
        ['break in', 'entrar a robar'],
        ['vanish', 'desaparecer'],
        ['footprints', 'huellas'],
      ]),
      order("You shouldn't have driven so fast.", 'No deberías haber manejado tan rápido.'),
      listen("He can't have finished the book already."),
    ],
  },
  {
    id: 'b2-be-used-to',
    level: 'B2',
    title: 'Used to, be used to and get used to',
    titleEs: 'Used to, be used to y get used to',
    category: 'grammar',
    summary: "I'm used to getting up early; I'm getting used to the cold",
    goal: 'Distinguir hábitos pasados de costumbres y adaptación.',
    lesson: [
      {
        title: 'Tres estructuras distintas',
        table: {
          head: ['Estructura', 'Significado', 'Ejemplo'],
          rows: [
            ['used to + **infinitivo**', 'hábito pasado (ya no)', 'I **used to live** in Puebla.'],
            ['be used to + **-ing / sustantivo**', 'estar acostumbrado', "I**'m used to living** alone. She's **used to** the noise."],
            ['get used to + **-ing / sustantivo**', 'acostumbrarse (proceso)', "I**'m getting used to driving** on the left."],
          ],
        },
        tip: 'En *be / get used to*, **to** es preposición, así que va seguido de **-ing**: *I\'m used to **work*** ✗ → *I\'m used to **working*** ✓.',
      },
      {
        title: 'Todos los tiempos',
        body: '*be used to* y *get used to* se conjugan en cualquier tiempo.',
        examples: [
          ex("When I moved to Canada, I wasn't used to the cold.", 'Cuando me mudé a Canadá, no estaba acostumbrado al frío.'),
          ex("You'll soon get used to it.", 'Pronto te acostumbrarás.'),
          ex("I've never got used to working nights.", 'Nunca me he acostumbrado a trabajar de noche.'),
          ex("I can't get used to the food here.", 'No logro acostumbrarme a la comida de aquí.'),
        ],
      },
    ],
    vocab: vocab(`
      adapt | adaptarse
      adjust | ajustarse
      culture shock | choque cultural
      homesick | con nostalgia de casa
      settle in | instalarse / adaptarse
      routine | rutina
      night shift | turno de noche
      drive on the left | manejar por la izquierda
      climate | clima
      strange | extraño
      familiar | familiar / conocido
      challenge | reto
    `),
    practice: [
      mc("I'm not used to ___ so early.", ['getting up', 'get up', 'got up', 'gets up']),
      mc("When I was a child I ___ play the violin.", ['used to', 'was used to', 'got used to', 'am used to']),
      mc("It took me months to ___ the spicy food.", ['get used to', 'used to', 'be use to', 'use to']),
      mc("She's a nurse, so she's used ___ nights.", ['to working', 'to work', 'working', 'work']),
      fill("Don't worry, you'll soon get used ___ it.", 'to'),
      fill("I ___ used to driving on the left yet. It's difficult. (todavía no me acostumbro, present continuous)", ["'m not getting", 'am not getting']),
      fill("At first I felt very ___. I missed my family. (nostalgia)", 'homesick'),
      match([
        ['used to live', 'vivía antes'],
        ['be used to living', 'estar acostumbrado a vivir'],
        ['get used to living', 'acostumbrarse a vivir'],
        ['settle in', 'adaptarse a un lugar nuevo'],
      ]),
      order("I'm used to working under pressure.", 'Estoy acostumbrado a trabajar bajo presión.'),
      listen('It took me a long time to get used to the climate.'),
    ],
    exam: [
      mc('Elige la correcta:', ["I'm used to living in a big city.", "I'm used to live in a big city.", 'I used to living in a big city.', "I'm use to living in a big city."]),
      mc("He ___ smoke, but he gave up five years ago.", ['used to', 'is used to', 'got used to', 'was used'] ),
      mc("Moving abroad can cause culture ___.", ['shock', 'homesick', 'routine', 'familiar']),
      mc("Have you ___ used to your new job yet?", ['got', 'been get', 'did get', 'used']),
      mc("I wasn't used ___ so much noise.", ['to', 'with', 'at', 'for']),
      fill('She is getting ___ (used) to her new routine.', 'used'),
      fill("We're used to ___ (wait) in long queues.", 'waiting'),
      fill('It took them a few weeks to settle ___.', 'in'),
      fill("I never ___ used to the cold winters. (pasado de get)", 'got'),
      match([
        ['adapt', 'adaptarse'],
        ['homesick', 'con nostalgia'],
        ['challenge', 'reto'],
        ['night shift', 'turno de noche'],
      ]),
      order('Did you use to play any sports at school?', '¿Practicabas algún deporte en la escuela?'),
      listen("You'll get used to it after a few weeks."),
    ],
  },
  {
    id: 'b2-reporting-verbs',
    level: 'B2',
    title: 'Reporting verbs: suggest, warn, deny, accuse…',
    titleEs: 'Verbos para reportar: suggest, warn, deny, accuse…',
    category: 'grammar',
    summary: 'She advised me to…, He denied stealing…, They accused him of…',
    goal: 'Reportar lo que otros dijeron con verbos más precisos que say o tell.',
    lesson: [
      {
        title: 'Patrones de los verbos',
        table: {
          head: ['Patrón', 'Verbos', 'Ejemplo'],
          rows: [
            ['verbo + to + inf.', 'agree, offer, promise, refuse, threaten', 'He **offered to drive** me home.'],
            ['verbo + objeto + to + inf.', 'advise, ask, encourage, invite, remind, warn, persuade', 'She **reminded me to buy** milk.'],
            ['verbo + -ing', 'admit, deny, recommend, suggest', 'He **denied breaking** the window.'],
            ['verbo + prep. + -ing', 'apologise for, insist on, complain about', 'She **apologised for being** late.'],
            ['verbo + objeto + prep. + -ing', 'accuse sb of, blame sb for, congratulate sb on, thank sb for', 'They **accused him of lying**.'],
            ['verbo + that', 'explain, claim, admit, agree, suggest', 'He **claimed that** he was innocent.'],
          ],
        },
      },
      {
        title: 'suggest: cuidado',
        body: '*suggest* nunca va con objeto + to: *He suggested me to go* ✗.',
        examples: [
          ex('He suggested going to the beach.', 'Sugirió ir a la playa.'),
          ex('He suggested that we (should) go to the beach.', 'Sugirió que fuéramos a la playa.'),
        ],
      },
    ],
    vocab: vocab(`
      advise | aconsejar
      warn | advertir
      remind | recordar (a alguien)
      persuade | convencer
      threaten | amenazar
      deny | negar
      admit | admitir
      accuse of | acusar de
      blame for | culpar de
      apologise for | disculparse por
      insist on | insistir en
      congratulate on | felicitar por
      claim | afirmar
      encourage | animar
    `),
    practice: [
      mc('She ___ me to see a doctor.', ['advised', 'suggested', 'said', 'insisted']),
      mc('He denied ___ the money.', ['taking', 'to take', 'take', 'that take']),
      mc('They accused him ___ cheating.', ['of', 'for', 'about', 'with']),
      mc('The teacher suggested ___ a break.', ['taking', 'us to take', 'to take', 'that taking']),
      fill('She apologised ___ arriving late.', 'for'),
      fill('My mum reminded me ___ (call) my grandmother.', 'to call'),
      fill('He offered ___ (help) me with the boxes.', 'to help'),
      match([
        ['warn', 'advertir'],
        ['threaten', 'amenazar'],
        ['persuade', 'convencer'],
        ['claim', 'afirmar'],
      ]),
      order('They congratulated me on passing the exam.', 'Me felicitaron por aprobar el examen.'),
      listen('He admitted making a mistake.'),
    ],
    exam: [
      mc('"I\'ll pay for dinner," he said. → He ___ to pay for dinner.', ['offered', 'suggested', 'admitted', 'accused']),
      mc('"You broke the vase!" → She ___ me of breaking the vase.', ['accused', 'blamed', 'denied', 'warned']),
      mc('"Don\'t swim there. It\'s dangerous." → He ___ us not to swim there.', ['warned', 'denied', 'suggested', 'admitted']),
      mc('Elige la correcta:', ['She suggested going for a walk.', 'She suggested us to go for a walk.', 'She suggested to go for a walk.', 'She suggested us going for a walk.']),
      mc('"It was me. I ate the cake." → He ___ eating the cake.', ['admitted', 'denied', 'refused', 'warned']),
      fill('"No, I won\'t do it!" → She refused ___ (do) it.', 'to do'),
      fill('They blamed the referee ___ losing the match.', 'for'),
      fill('My boss insisted ___ checking everything twice.', 'on'),
      fill('"Go on, apply for the job!" → She encouraged me ___ (apply) for the job.', 'to apply'),
      match([
        ['deny', 'negar'],
        ['admit', 'admitir'],
        ['blame', 'culpar'],
        ['remind', 'recordar a alguien'],
      ]),
      order('The doctor advised him to stop smoking.', 'El doctor le aconsejó dejar de fumar.'),
      listen('She threatened to call the police.'),
    ],
  },
  {
    id: 'b2-participle-clauses',
    level: 'B2',
    title: 'Participle clauses and reduced relative clauses',
    titleEs: 'Oraciones de participio y relativas reducidas',
    category: 'grammar',
    summary: 'Feeling tired, I went to bed; The man sitting next to me…; Having finished…',
    goal: 'Escribir frases más compactas y elegantes.',
    lesson: [
      {
        title: 'Relativas reducidas',
        body: 'Podemos acortar una oración de relativo quitando el pronombre y *be*.',
        table: {
          head: ['Completa', 'Reducida'],
          rows: [
            ['The woman **who is sitting** next to me…', 'The woman **sitting** next to me…'],
            ['A book **which was written** in 1900…', 'A book **written** in 1900…'],
            ['People **who live** here pay less.', 'People **living** here pay less.'],
          ],
        },
        points: ['**-ing** = sentido activo. **participio (-ed)** = sentido pasivo.'],
      },
      {
        title: 'Oraciones de participio',
        points: [
          '**Causa** (-ing): ***Feeling** tired, I went to bed early.* (= Because I felt tired…)',
          '**Acciones simultáneas**: *She walked home, **listening** to music.*',
          '**Acción anterior** (*Having* + participio): ***Having finished** the exam, she left.* (= After she had finished…)',
          '**Pasiva**: ***Built** in 1920, the house needs repairs.*',
        ],
        tip: 'El sujeto de las dos partes debe ser el mismo: *Walking down the street, **a car** hit me* ✗ (el coche no caminaba) → *Walking down the street, **I** was hit by a car* ✓.',
      },
    ],
    vocab: vocab(`
      clause | oración / cláusula
      participle | participio
      compact | compacto
      notice | aviso / notar
      passenger | pasajero
      found | encontrado / fundar
      known as | conocido como
      based on | basado en
      located | ubicado
      surrounded by | rodeado de
      realise | darse cuenta
      exhausted | agotado
    `),
    practice: [
      mc('The girl ___ to Tom is my sister.', ['talking', 'talked', 'who talking', 'talks']),
      mc('The film, ___ on a true story, won an Oscar.', ['based', 'basing', 'which based', 'base']),
      mc('___ the door, she went inside.', ['Opening', 'Opened', 'Having open', 'Open']),
      mc('___ her homework, she watched TV.', ['Having finished', 'Finishing having', 'Finished having', 'Have finished']),
      fill('Not ___ (know) what to do, I called my father.', 'knowing'),
      fill('The museum, ___ (locate) in the city centre, is free on Sundays.', 'located'),
      fill('Most of the products ___ (sell) here are local.', 'sold'),
      match([
        ['known as', 'conocido como'],
        ['based on', 'basado en'],
        ['located in', 'ubicado en'],
        ['surrounded by', 'rodeado de'],
      ]),
      order('Feeling exhausted, he went straight to bed.', 'Sintiéndose agotado, se fue directo a la cama.'),
      listen('Passengers travelling to Cancún should go to gate 5.'),
    ],
    exam: [
      mc('Elige la correcta:', ['Walking home, I saw an old friend.', 'Walking home, an old friend saw me.', 'Walked home, I saw an old friend.', 'Having walk home, I saw an old friend.']),
      mc('The bridge, ___ in 1890, is still in use.', ['built', 'building', 'having build', 'which built']),
      mc('Anyone ___ to join the club should contact Ana.', ['wishing', 'wished', 'wishes', 'who wishing']),
      mc('___ all his money, he had to borrow from friends.', ['Having spent', 'Spending having', 'Spent', 'Having spend']),
      mc('The man ___ by the police was later released.', ['arrested', 'arresting', 'who arresting', 'arrests']),
      fill('___ (realise) she was late, she started to run.', 'Realising'),
      fill('The town, ___ (surround) by mountains, is beautiful.', 'surrounded'),
      fill('Students ___ (want) to take the exam must register by Friday.', 'wanting'),
      fill('Having ___ (lose) his keys, he couldn\'t get in.', 'lost'),
      match([
        ['the man sitting there', 'the man who is sitting there'],
        ['a song written by Juan Gabriel', 'a song which was written by Juan Gabriel'],
        ['Having eaten,', 'After I had eaten,'],
        ['Feeling ill,', 'Because I felt ill,'],
      ]),
      order('Having said goodbye, she got on the train.', 'Habiéndose despedido, subió al tren.'),
      listen('Not wanting to wake the baby, they spoke quietly.'),
    ],
  },
];
