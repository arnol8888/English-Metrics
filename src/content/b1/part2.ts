import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part2: Unit[] = [
  {
    id: 'b1-second-conditional',
    level: 'B1',
    title: 'Second conditional and wishes about the present',
    titleEs: 'Segundo condicional',
    category: 'grammar',
    summary: 'If I had more money, I would travel; If I were you…',
    goal: 'Hablar de situaciones imaginarias o poco probables y dar consejos.',
    lesson: [
      {
        title: 'Forma',
        body: '**If + pasado simple, would + infinitivo**. Habla de situaciones **irreales o improbables** en el presente o futuro.',
        examples: [
          ex('If I had more time, I would learn to play the guitar.', 'Si tuviera más tiempo, aprendería a tocar la guitarra.'),
          ex("If I won the lottery, I'd buy a house by the sea.", 'Si ganara la lotería, compraría una casa junto al mar.'),
          ex("What would you do if you lost your job?", '¿Qué harías si perdieras tu trabajo?'),
        ],
        tip: 'El pasado aquí **no** es pasado: indica irrealidad. Igual que en español usamos el subjuntivo ("si tuviera").',
      },
      {
        title: 'If I were you',
        body: 'Con *be* se prefiere **were** para todas las personas, sobre todo en **If I were you** (yo que tú), muy útil para aconsejar.',
        examples: [
          ex("If I were you, I'd talk to her.", 'Yo que tú, hablaría con ella.'),
          ex('If he were taller, he could play basketball.', 'Si fuera más alto, podría jugar baloncesto.'),
        ],
      },
      {
        title: 'Primer vs. segundo condicional',
        table: {
          head: ['Primer condicional (real / probable)', 'Segundo condicional (imaginario)'],
          rows: [
            ["If I get the job, I'll move to Mexico City.", "If I got the job, I'd move to Mexico City. (no creo que me lo den)"],
            ["If it's sunny tomorrow, we'll go out.", "If I lived by the beach, I'd swim every day. (no vivo ahí)"],
          ],
        },
        points: ['También se puede usar **could** o **might** en la consecuencia: *If I had a car, I could drive you.*'],
      },
    ],
    vocab: vocab(`
      win the lottery | ganar la lotería
      afford | permitirse (económicamente) | I can't afford it.
      dream | sueño / soñar
      imagine | imaginar
      situation | situación
      choice | opción / elección
      desert island | isla desierta
      superpower | superpoder
      invisible | invisible
      give up | renunciar / dejar
      take a year off | tomarse un año sabático
      If I were you | yo que tú
      hypothetical | hipotético
    `),
    practice: [
      mc('If I ___ rich, I would travel around the world.', ['were', 'am', 'will be', 'would be']),
      mc("If I were you, I ___ that jacket. It's too expensive.", ["wouldn't buy", "won't buy", "don't buy", "didn't buy"]),
      mc('What would you do if you ___ a million dollars?', ['found', 'find', 'would find', 'will find']),
      mc('If she had a car, she ___ drive to work.', ['could', 'can', 'will', 'would can']),
      fill('If I ___ (know) the answer, I would tell you.', 'knew'),
      fill("I can't ___ a new car. They're too expensive. (permitirme)", 'afford'),
      fill('If you could have a ___, what would it be? Flying?', 'superpower'),
      match([
        ['If I had wings,', "I'd fly to the moon."],
        ['If I were you,', "I'd say sorry."],
        ['If we lived in Canada,', 'we would see more snow.'],
        ["If he didn't work so much,", 'he would be less tired.'],
      ]),
      order('What would you do if you were invisible?', '¿Qué harías si fueras invisible?'),
      listen("If I had more free time, I'd read more books."),
    ],
    exam: [
      mc('Elige la correcta:', ["If I had a dog, I'd walk it every day.", 'If I would have a dog, I walked it every day.', "If I have a dog, I'd walk it every day.", 'If I had a dog, I will walk it every day.']),
      mc("If I ___ you, I'd go to the doctor.", ['were', 'am', 'would be', 'been']),
      mc('Which sentence is about something imaginary?', ["If I lived in Paris, I'd eat croissants every day.", "If I see Ana, I'll tell her.", "If it rains, we'll stay home.", 'If you heat ice, it melts.']),
      mc("She ___ happier if she changed jobs.", ['would be', 'will be', 'is', 'were be']),
      mc("If they ___ so much noise, I could sleep.", ["didn't make", "don't make", "wouldn't make", "won't make"]),
      fill("If I ___ (can) speak five languages, I'd work as a translator.", 'could'),
      fill('What would you do if you ___ (lose) your phone?', 'lost'),
      fill("I would ___ my job if I won the lottery. (renunciar a)", ['quit', 'leave']),
      fill("If I were rich, I ___ (buy) a house by the sea.", ['would buy', "'d buy"]),
      match([
        ['afford', 'permitirse'],
        ['If I were you', 'yo que tú'],
        ['give up', 'dejar / renunciar'],
        ['imagine', 'imaginar'],
      ]),
      order('If I were you, I would accept the offer.', 'Yo que tú, aceptaría la oferta.'),
      listen('Where would you live if you could choose any country?'),
    ],
  },
  {
    id: 'b1-modals-deduction',
    level: 'B1',
    title: 'Modals of deduction: must, might, can\'t',
    titleEs: 'Modales de deducción: must, might, can\'t',
    category: 'grammar',
    summary: "She must be tired; It can't be true; He might be at home",
    goal: 'Hacer deducciones lógicas sobre el presente.',
    lesson: [
      {
        title: 'Grado de certeza',
        table: {
          head: ['Modal', 'Certeza', 'Ejemplo'],
          rows: [
            ['must', 'estoy casi seguro de que SÍ', "She's been working all day. She **must be** tired."],
            ['might / may / could', 'es posible', "He isn't answering. He **might be** in a meeting."],
            ["can't", 'estoy casi seguro de que NO', "That **can't be** Tom. Tom is in Japan."],
          ],
        },
        tip: "Lo contrario de *must* (deducción) es **can't**, no *mustn't*: *It can't be true* ✓ / *It mustn't be true* ✗.",
      },
      {
        title: 'Con verbos en continuo',
        body: 'Para deducciones sobre lo que ocurre ahora: **modal + be + -ing**.',
        examples: [
          ex("The lights are on. They must be watching TV.", 'Las luces están prendidas. Deben de estar viendo la tele.'),
          ex('She might be sleeping. Call her later.', 'Puede que esté dormida. Llámala más tarde.'),
        ],
      },
      {
        title: 'Expresiones útiles',
        points: ['*I bet…* (apuesto a que…), *I\'m sure…*, *Perhaps…*, *It looks like…*', '*It must be nice to…* (debe ser bonito…)'],
        examples: [
          ex("You must be joking!", '¡Debes estar bromeando!'),
          ex("That can't be right.", 'Eso no puede estar bien.'),
        ],
      },
    ],
    vocab: vocab(`
      deduce | deducir
      evidence | evidencia / pruebas
      clue | pista
      certain | seguro / cierto
      be joking | bromear
      exhausted | agotado
      starving | muerto de hambre
      lost | perdido
      broke | sin dinero (informal)
      fake | falso
      mystery | misterio
      I bet | apuesto a que
      it looks like | parece que
    `),
    practice: [
      mc("He's been running for two hours. He ___ be exhausted.", ['must', "can't", 'might not', 'mustn\'t']),
      mc("That ___ be her husband. He's only 15!", ["can't", 'must', 'might', 'should']),
      mc("I'm not sure where Ana is. She ___ be at the gym.", ['might', 'must', "can't", 'should to']),
      mc("Someone's at the door. It ___ be the pizza. We ordered 30 minutes ago.", ['must', "can't", 'mustn\'t', 'should not']),
      fill("You ___ be joking! That's impossible.", 'must'),
      fill("They're not answering. They might ___ (sleep).", 'be sleeping'),
      fill("He's just eaten a huge pizza. He ___ be hungry.", ["can't", 'cannot']),
      match([
        ['must', 'casi seguro de que sí'],
        ["can't", 'casi seguro de que no'],
        ['might', 'posible'],
        ['I bet', 'apuesto a que'],
      ]),
      order('She must be very proud of her son.', 'Debe estar muy orgullosa de su hijo.'),
      listen("That can't be right. Check it again."),
    ],
    exam: [
      mc("The restaurant is always full. The food ___ be very good.", ['must', "can't", 'mustn\'t', 'might not be']),
      mc('Elige la correcta para "no puede ser verdad":', ["It can't be true.", "It mustn't be true.", "It doesn't must be true.", "It can't to be true."]),
      mc("Where's Luis? — I don't know. He ___ be in the library.", ['could', 'must to', "can't", 'should']),
      mc("Her car isn't here. She ___ be at home.", ["can't", 'must', 'should', 'must not to']),
      mc("Listen! Someone ___ in the bathroom.", ['must be singing', 'must sing', 'can be sing', 'might sings']),
      fill("You haven't eaten all day. You must be ___. (muerto de hambre)", 'starving'),
      fill("He spends a lot. He ___ have a good salary. (debe)", 'must'),
      fill("I'm not sure, but she ___ be Canadian. (puede que)", ['might', 'may', 'could']),
      fill('The police found an important ___ at the scene. (pista)', 'clue'),
      match([
        ['clue', 'pista'],
        ['evidence', 'pruebas'],
        ['fake', 'falso'],
        ['broke', 'sin dinero'],
      ]),
      order('They must be living abroad now.', 'Deben de estar viviendo en el extranjero ahora.'),
      listen("It might be a good idea to call first."),
    ],
  },
  {
    id: 'b1-passive',
    level: 'B1',
    title: 'The passive voice (present and past)',
    titleEs: 'La voz pasiva (presente y pasado)',
    category: 'grammar',
    summary: 'is made, was built, by, active vs passive',
    goal: 'Hablar de procesos y hechos cuando lo importante es la acción, no quién la hace.',
    lesson: [
      {
        title: 'Forma: be + participio',
        table: {
          head: ['Tiempo', 'Activa', 'Pasiva'],
          rows: [
            ['Presente simple', 'They make cars here.', 'Cars **are made** here.'],
            ['Pasado simple', 'Someone stole my bike.', 'My bike **was stolen**.'],
            ['Presente perfecto', 'They have opened a new shop.', 'A new shop **has been opened**.'],
            ['will', 'They will finish it tomorrow.', 'It **will be finished** tomorrow.'],
            ['Presente continuo', 'They are building a bridge.', 'A bridge **is being built**.'],
          ],
        },
      },
      {
        title: 'Cuándo usarla',
        points: [
          'Cuando no sabemos o no importa quién hace la acción: *My wallet was stolen.*',
          'Para procesos, noticias y textos formales: *Coffee is grown in Chiapas.*',
          'Si queremos decir quién lo hizo, usamos **by**: *Don Quixote was written by Cervantes.*',
        ],
        examples: [
          ex('Spanish is spoken in 21 countries.', 'El español se habla en 21 países.'),
          ex('The Mona Lisa was painted by Leonardo da Vinci.', 'La Mona Lisa fue pintada por Leonardo da Vinci.'),
          ex('The meeting has been cancelled.', 'La reunión ha sido cancelada.'),
        ],
        tip: 'La pasiva con "se" del español (*se habla español*) se traduce muchas veces con la pasiva inglesa: *Spanish **is spoken***.',
      },
      {
        title: 'Preguntas y negativas',
        body: 'Se forman con *be*: ***Was** it made in China? — No, it **wasn\'t**.* / *Where **were** you **born**?*',
      },
    ],
    vocab: vocab(`
      invent | inventar
      discover | descubrir
      build | construir (built)
      design | diseñar
      grow | cultivar (grew, grown)
      produce | producir
      translate | traducir
      steal | robar (stole, stolen)
      arrest | arrestar
      deliver | entregar
      found | fundar (founded)
      manufacture | fabricar
      be made of | estar hecho de
    `),
    practice: [
      mc('Coffee ___ in Colombia and Brazil.', ['is grown', 'grows by', 'is grew', 'are grown']),
      mc('The telephone ___ by Alexander Graham Bell.', ['was invented', 'invented', 'is invent', 'was invent']),
      mc('My car ___ last night!', ['was stolen', 'stole', 'was stealing', 'is stolen yesterday']),
      mc('The new hospital ___ at the moment.', ['is being built', 'is built being', 'builds', 'is building by']),
      fill('This table is made ___ wood.', 'of'),
      fill('Harry Potter was written ___ J.K. Rowling.', 'by'),
      fill('Where ___ you born?', 'were'),
      match([
        ['steal', 'stolen'],
        ['build', 'built'],
        ['grow', 'grown'],
        ['write', 'written'],
        ['speak', 'spoken'],
      ]),
      order('The letters are delivered every morning.', 'Las cartas se entregan cada mañana.'),
      listen('The museum was founded in 1950.'),
    ],
    exam: [
      mc('Elige la pasiva correcta de "They cancelled the flight":', ['The flight was cancelled.', 'The flight cancelled.', 'The flight is cancel.', 'The flight was cancel.']),
      mc('English ___ all over the world.', ['is spoken', 'speaks', 'is speaking', 'spoken']),
      mc('The thief ___ by the police yesterday.', ['was arrested', 'arrested', 'has arrested', 'is arrest']),
      mc('Elige la correcta:', ['The results will be announced tomorrow.', 'The results will announced tomorrow.', 'The results will be announce tomorrow.', 'The results are announce tomorrow.']),
      mc("The room ___ yet. Don't go in.", ["hasn't been cleaned", "hasn't cleaned", "wasn't clean", "isn't cleaning"]),
      fill('Penicillin was ___ (discover) by Alexander Fleming.', 'discovered'),
      fill('These shoes ___ (make) in Italy.', ['are made', 'were made']),
      fill('The book has been ___ (translate) into 40 languages.', 'translated'),
      fill('___ the pyramids built by slaves? (pregunta en pasado)', 'Were'),
      match([
        ['invent', 'inventar'],
        ['discover', 'descubrir'],
        ['manufacture', 'fabricar'],
        ['deliver', 'entregar'],
      ]),
      order('Tequila is produced in the state of Jalisco.', 'El tequila se produce en el estado de Jalisco.'),
      listen('The meeting has been moved to Thursday.'),
    ],
  },
  {
    id: 'b1-reported-statements',
    level: 'B1',
    title: 'Reported speech: statements and commands',
    titleEs: 'Estilo indirecto: afirmaciones y órdenes',
    category: 'grammar',
    summary: 'She said (that) she was tired; He told me to wait',
    goal: 'Contar lo que otra persona dijo.',
    lesson: [
      {
        title: 'Cambio de tiempos (backshift)',
        body: 'Cuando el verbo introductorio está en pasado (*said, told*), el tiempo del mensaje "retrocede" un paso.',
        table: {
          head: ['Estilo directo', 'Estilo indirecto'],
          rows: [
            ['"I **am** tired."', 'She said (that) she **was** tired.'],
            ['"I **work** here."', 'He said he **worked** there.'],
            ['"I\'**m leaving**."', 'She said she **was leaving**.'],
            ['"I **saw** him."', 'He said he **had seen** him.'],
            ['"I\'**ve finished**."', 'She said she **had finished**.'],
            ['"I **will** call."', 'He said he **would** call.'],
            ['"I **can** swim."', 'She said she **could** swim.'],
          ],
        },
      },
      {
        title: 'say vs. tell',
        points: [
          '**say** (algo): *She said (that) she was busy.* Nunca *said me*.',
          '**tell** + persona: *She **told me** (that) she was busy.*',
        ],
        tip: 'Error muy común: *He said me…* ✗ → *He **told** me…* o *He **said to** me…* ✓.',
      },
      {
        title: 'Otros cambios',
        points: [
          'Pronombres y posesivos: *"my car" → his car*.',
          'Tiempo y lugar: *today → that day, tomorrow → the next day, yesterday → the day before, here → there, now → then, this → that*.',
          'Órdenes y peticiones: **tell / ask + persona + (not) to + infinitivo**: *"Sit down." → She told me to sit down. "Don\'t be late." → He told us not to be late.*',
        ],
      },
    ],
    vocab: vocab(`
      say | decir (said)
      tell | decir a alguien (told)
      ask | pedir / preguntar
      explain | explicar
      mention | mencionar
      reply | responder
      announce | anunciar
      admit | admitir
      promise | prometer
      warn | advertir
      gossip | chisme / chismear
      rumour | rumor
      message | mensaje
    `),
    practice: [
      mc('"I\'m hungry." → She said she ___ hungry.', ['was', 'is', 'were', 'has been']),
      mc('He ___ me that he was leaving.', ['told', 'said', 'say', 'tell to']),
      mc('"I will help you." → She said she ___ help me.', ['would', 'will', 'can', 'is going']),
      mc('"Don\'t touch it." → He told me ___ it.', ['not to touch', "don't touch", 'to not touched', 'no touch']),
      fill('"I can drive." → He said he ___ drive.', 'could'),
      fill('"I saw the film." → She said she had ___ the film.', 'seen'),
      fill('She ___ me that she was busy. (say / tell)', 'told'),
      match([
        ['today', 'that day'],
        ['tomorrow', 'the next day'],
        ['yesterday', 'the day before'],
        ['here', 'there'],
        ['now', 'then'],
      ]),
      order('She told me to wait outside.', 'Me dijo que esperara afuera.'),
      listen('He said that he would call me later.'),
    ],
    exam: [
      mc('"We live in Puebla." → They said they ___ in Puebla.', ['lived', 'live', 'are living', 'have lived']),
      mc('Elige la correcta:', ['He told me he was tired.', 'He said me he was tired.', 'He told that he was tired.', 'He said to me he is tired yesterday.']),
      mc('"I have lost my keys." → She said she ___ her keys.', ['had lost', 'has lost', 'lost', 'was lost']),
      mc('"Please close the door." → She asked me ___ the door.', ['to close', 'close', 'closing', 'that I close']),
      mc('"I\'m working now." → He said he was working ___.', ['then', 'now', 'today', 'there now']),
      fill('"I will be late." → He said he ___ be late.', 'would'),
      fill('The teacher told us ___ to talk during the exam.', 'not'),
      fill('"I am going to quit." → She said she ___ going to quit.', 'was'),
      fill('She ___ me to call her back. (pidió)', 'asked'),
      match([
        ['warn', 'advertir'],
        ['admit', 'admitir'],
        ['mention', 'mencionar'],
        ['announce', 'anunciar'],
      ]),
      order('My boss told me not to worry about it.', 'Mi jefe me dijo que no me preocupara por eso.'),
      listen('She said she had never been to Mexico before.'),
    ],
  },
  {
    id: 'b1-reported-questions',
    level: 'B1',
    title: 'Reported questions and indirect questions',
    titleEs: 'Preguntas en estilo indirecto y preguntas indirectas',
    category: 'grammar',
    summary: 'She asked me where I lived; Could you tell me where…?',
    goal: 'Reportar preguntas y hacer preguntas más educadas.',
    lesson: [
      {
        title: 'Preguntas reportadas',
        body: 'Se usa **ask** y el orden de la frase cambia a **afirmativo** (sujeto + verbo). No se usa *do/does/did* ni signo de interrogación.',
        table: {
          head: ['Directa', 'Reportada'],
          rows: [
            ['"Where **do you live**?"', 'She asked me where **I lived**.'],
            ['"What **are you doing**?"', 'He asked what **I was doing**.'],
            ['"**Did you see** it?"', 'She asked **if / whether I had seen** it.'],
            ['"**Can you** help?"', 'He asked **if I could** help.'],
          ],
        },
        tip: 'Para preguntas de sí/no se usa **if** o **whether**: *He asked **if** I was OK.*',
      },
      {
        title: 'Preguntas indirectas (más educadas)',
        body: 'Empiezan con *Could you tell me…? / Do you know…? / I wonder…* y también usan **orden afirmativo**.',
        examples: [
          ex('Could you tell me where the station is?', '¿Podría decirme dónde está la estación?'),
          ex('Do you know what time it starts?', '¿Sabes a qué hora empieza?'),
          ex('I wonder if she likes me.', 'Me pregunto si le gusto.'),
          ex('Do you know if there is a bank near here?', '¿Sabe si hay un banco cerca?'),
        ],
        points: ['*Where **is** the station?* → *Could you tell me where the station **is**?* (el verbo va al final)'],
      },
    ],
    vocab: vocab(`
      wonder | preguntarse
      whether | si (condicional / alternativa)
      enquire | informarse
      interview | entrevista
      survey | encuesta
      polite | educado / cortés
      rude | grosero
      direct | directo
      receptionist | recepcionista
      Do you happen to know…? | ¿Por casualidad sabe…?
      I was wondering if… | me preguntaba si…
    `),
    practice: [
      mc('She asked me where I ___.', ['lived', 'did live', 'do live', 'live do']),
      mc('Could you tell me what time ___?', ['it is', 'is it', 'does it', 'it does be']),
      mc('He asked me ___ I liked football.', ['if', 'that', 'what if', 'do']),
      mc('Do you know where ___?', ['the bank is', 'is the bank', 'the bank does', 'does the bank be']),
      fill('"Are you OK?" → She asked me ___ I was OK.', ['if', 'whether']),
      fill('I ___ if you could help me. (me preguntaba)', 'was wondering'),
      fill('"What are you doing?" → He asked what I ___ doing.', 'was'),
      match([
        ['polite', 'educado'],
        ['rude', 'grosero'],
        ['wonder', 'preguntarse'],
        ['survey', 'encuesta'],
      ]),
      order('Could you tell me where the toilets are?', '¿Podría decirme dónde están los baños?'),
      listen('Do you know if the shop is open on Sundays?'),
    ],
    exam: [
      mc('"Where did you go?" → She asked me where I ___.', ['had gone', 'did go', 'went did', 'have gone']),
      mc('Elige la pregunta indirecta correcta:', ['Do you know how much it costs?', 'Do you know how much does it cost?', 'Do you know how much costs it?', 'Do you know how much it does cost?']),
      mc('The interviewer asked me ___ I had any experience.', ['whether', 'that', 'what', 'did']),
      mc('Elige la correcta:', ['I asked him what his name was.', 'I asked him what was his name?', 'I asked him what is his name.', 'I said him what his name was.']),
      mc('"Can you swim?" → He asked if I ___ swim.', ['could', 'can', 'did', 'would can']),
      fill('Could you tell me how much this jacket ___? (cuesta)', 'costs'),
      fill('"Do you like sushi?" → She asked if I ___ sushi.', 'liked'),
      fill('Do you happen to ___ where Carlos is?', 'know'),
      fill('"Will you come?" → He asked whether I ___ come.', 'would'),
      match([
        ['Where is it?', 'Could you tell me where it is?'],
        ['What time is it?', 'Do you know what time it is?'],
        ['Is she coming?', 'I wonder if she is coming.'],
        ['How old are you?', 'She asked how old I was.'],
      ]),
      order('I was wondering if you could help me.', 'Me preguntaba si podrías ayudarme.'),
      listen('Could you tell me when the next train leaves?'),
    ],
  },
];
