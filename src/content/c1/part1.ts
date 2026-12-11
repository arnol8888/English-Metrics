import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part1: Unit[] = [
  {
    id: 'c1-inversion',
    level: 'C1',
    title: 'Inversion after negative and limiting adverbials',
    titleEs: 'Inversión tras adverbios negativos y restrictivos',
    category: 'grammar',
    summary: 'Never have I seen…, Not only… but also, Hardly had… when, Only then…',
    goal: 'Dar énfasis y un tono formal invirtiendo sujeto y auxiliar.',
    lesson: [
      {
        title: 'La regla',
        body: 'Cuando una frase empieza con una expresión **negativa o restrictiva**, el orden cambia al de una pregunta: **auxiliar + sujeto + verbo**. Es típico del inglés escrito, formal o dramático.',
        examples: [
          ex('Never have I seen such a beautiful sunset.', 'Jamás he visto un atardecer tan bonito.'),
          ex('Rarely do we get the chance to travel.', 'Rara vez tenemos la oportunidad de viajar.'),
          ex('Not only did he lie, but he also stole money.', 'No solo mintió, sino que también robó dinero.'),
        ],
        tip: 'Si no hay auxiliar, se añade **do / does / did**: *Seldom **does** she complain.*',
      },
      {
        title: 'Expresiones que provocan inversión',
        table: {
          head: ['Expresión', 'Ejemplo'],
          rows: [
            ['Never / Rarely / Seldom', '**Seldom have** I felt so happy.'],
            ['Hardly / Scarcely … when', '**Hardly had** I arrived **when** the phone rang.'],
            ['No sooner … than', '**No sooner had** we left **than** it started to rain.'],
            ['Not only … but (also)', '**Not only is** it cheap, **but** it\'s also fast.'],
            ['Only then / Only when / Only after', '**Only when** I left **did I realise** my mistake.'],
            ['Not until', '**Not until** the next day **did she call**.'],
            ['Under no circumstances / On no account', '**Under no circumstances should** you open this door.'],
            ['Little', '**Little did he know** what was about to happen.'],
            ['In no way / At no time', '**At no time was** the public in danger.'],
          ],
        },
      },
      {
        title: 'Inversión condicional',
        body: 'Se omite *if* e invertimos: ***Had I known**, I would have come.* / ***Should you need** help, call me.* / ***Were it not for** you, I would have failed.*',
      },
    ],
    vocab: vocab(`
      seldom | rara vez
      scarcely | apenas
      no sooner | tan pronto como / apenas
      under no circumstances | bajo ninguna circunstancia
      on no account | de ningún modo
      little did I know | poco sabía yo
      at no time | en ningún momento
      emphasis | énfasis
      dramatic | dramático
      striking | llamativo
      astonishing | asombroso
      utterly | absolutamente
    `),
    practice: [
      mc('Never ___ such a mess!', ['have I seen', 'I have seen', 'I saw', 'saw I']),
      mc('Not only ___ late, but he also forgot the tickets.', ['was he', 'he was', 'he did', 'did he was']),
      mc('Hardly ___ sat down when the doorbell rang.', ['had I', 'I had', 'did I', 'have I']),
      mc('Under no circumstances ___ leave the building.', ['should you', 'you should', 'you must to', 'do you should']),
      fill('No sooner had we arrived ___ it started to snow.', 'than'),
      fill('Little ___ she know that he was planning a surprise.', 'did'),
      fill('Only when I got home ___ I notice the broken window.', 'did'),
      match([
        ['Hardly had I…', 'when'],
        ['No sooner had I…', 'than'],
        ['Not only…', 'but also'],
        ['Not until…', 'did + sujeto'],
      ]),
      order('Rarely do we see such talent.', 'Rara vez vemos tanto talento.'),
      listen('Had I known about the problem, I would have helped.'),
    ],
    exam: [
      mc('Elige la correcta:', ['Seldom does she complain.', 'Seldom she complains.', 'Seldom she does complain.', 'Seldom complains she.']),
      mc('___ you need any help, just let me know.', ['Should', 'Would', 'Had', 'Were']),
      mc('Not until the results came out ___ how well she had done.', ['did she realise', 'she realised', 'she did realise', 'realised she']),
      mc('___ it not for your support, I would have given up.', ['Were', 'Had', 'Should', 'Was']),
      mc('At no time ___ the passengers in danger.', ['were', 'they were', 'did be', 'had']),
      fill('Never ___ I been so embarrassed in my life.', 'have'),
      fill('___ I known you were coming, I would have cooked. (inversión)', 'Had'),
      fill('Scarcely had the film begun ___ the power went off.', 'when'),
      fill('On no ___ must you tell anyone our secret.', 'account'),
      match([
        ['seldom', 'rara vez'],
        ['scarcely', 'apenas'],
        ['at no time', 'en ningún momento'],
        ['little did I know', 'poco sabía yo'],
      ]),
      order('Only then did I understand what she meant.', 'Solo entonces entendí lo que quería decir.'),
      listen('Not only is it expensive, but it is also badly made.'),
    ],
  },
  {
    id: 'c1-cleft-sentences',
    level: 'C1',
    title: 'Cleft sentences for emphasis',
    titleEs: 'Oraciones hendidas (cleft) para dar énfasis',
    category: 'grammar',
    summary: "It was Tom who…, What I need is…, All I want is…, The reason why…",
    goal: 'Resaltar la información más importante de la frase.',
    lesson: [
      {
        title: 'It-cleft: It is / was … that / who',
        body: 'Separa la frase en dos para enfocar un elemento.',
        examples: [
          ex("It was Ana who broke the window (not me).", 'Fue Ana quien rompió la ventana (no yo).'),
          ex("It's the noise that I can't stand.", 'Lo que no soporto es el ruido.'),
          ex("It wasn't until midnight that he arrived.", 'No fue sino hasta la medianoche que llegó.'),
        ],
      },
      {
        title: 'Wh-cleft: What … is / was …',
        body: '**What** = lo que. Muy común al hablar para centrar la atención.',
        examples: [
          ex('What I need is a long holiday.', 'Lo que necesito son unas largas vacaciones.'),
          ex('What annoys me is his attitude.', 'Lo que me molesta es su actitud.'),
          ex('What happened was (that) we got lost.', 'Lo que pasó fue que nos perdimos.'),
          ex('What you should do is (to) apologise.', 'Lo que deberías hacer es disculparte.'),
        ],
      },
      {
        title: 'Otras estructuras',
        points: [
          '**All** (lo único que): *All I want is some peace and quiet.*',
          '**The thing / The reason / The place / The person**: *The reason why I called is…* / *The thing that worries me is…*',
          '**Inversión del wh-cleft**: *A long holiday is what I need.*',
        ],
        tip: 'Con *What… is / was*, el verbo *be* concuerda con lo que sigue o va en singular: *What we need **is** more volunteers.*',
      },
    ],
    vocab: vocab(`
      emphasis | énfasis
      highlight | resaltar
      focus | enfoque / enfocar
      annoy | molestar
      bother | molestar / preocupar
      peace and quiet | paz y tranquilidad
      attitude | actitud
      apologise | disculparse
      the reason why | la razón por la que
      all I want | lo único que quiero
      point out | señalar
      stress | enfatizar
    `),
    practice: [
      mc('___ I need is a cup of coffee.', ['What', 'That', 'Which', 'It']),
      mc('It was my brother ___ told me the news.', ['who', 'what', 'which', 'whom it']),
      mc('All I want ___ to sleep.', ['is', 'are', 'it is', 'what']),
      mc("It wasn't until I was 30 ___ I learned to drive.", ['that', 'when that', 'what', 'which']),
      fill('___ annoys me most is people who are late.', 'What'),
      fill('The reason ___ I came is to apologise.', ['why', 'that']),
      fill("___ was in Paris that they first met. (Fue en París…)", 'It'),
      match([
        ['What I need', 'is a holiday.'],
        ['It was Ana', 'who called you.'],
        ['All I did', 'was ask a question.'],
        ['The thing that worries me', 'is the cost.'],
      ]),
      order('What I love about this city is the food.', 'Lo que me encanta de esta ciudad es la comida.'),
      listen('It was the music that made the film so special.'),
    ],
    exam: [
      mc('Elige la correcta:', ["What we need is more time.", "That we need is more time.", "What we need it is more time.", "Which we need is more time."]),
      mc("___ happened was that the car broke down.", ['What', 'It', 'Which', 'That']),
      mc('Elige la frase que enfatiza el tiempo:', ['It was on Monday that I saw him.', 'I saw him on Monday.', 'On Monday I saw him that.', 'What I saw on Monday was him.']),
      mc('All I did ___ ask a simple question!', ['was', 'is', 'were', 'did']),
      mc("It's not the money ___ matters, it's the principle.", ['that', 'what', 'who', 'it']),
      fill("What you should do ___ talk to your manager.", 'is'),
      fill("It ___ you who made the mistake, not me. (fue)", 'was'),
      fill('The ___ that bothers me is the lack of communication. (cosa)', 'thing'),
      fill("A good night's sleep is ___ you need.", 'what'),
      match([
        ['highlight', 'resaltar'],
        ['stress', 'enfatizar'],
        ['point out', 'señalar'],
        ['peace and quiet', 'paz y tranquilidad'],
      ]),
      order('It was her smile that I noticed first.', 'Fue su sonrisa lo primero que noté.'),
      listen("What surprised me was how friendly everyone was."),
    ],
  },
  {
    id: 'c1-advanced-conditionals',
    level: 'C1',
    title: 'Advanced conditionals and alternatives to if',
    titleEs: 'Condicionales avanzados y alternativas a if',
    category: 'grammar',
    summary: 'provided that, as long as, supposing, were to, but for, otherwise, if so',
    goal: 'Expresar condiciones con precisión y variedad.',
    lesson: [
      {
        title: 'Alternativas a if',
        table: {
          head: ['Expresión', 'Significado', 'Ejemplo'],
          rows: [
            ['provided / providing (that)', 'siempre que', "You can borrow it **provided that** you bring it back."],
            ['as long as / so long as', 'mientras / siempre que', "**As long as** you're happy, I'm happy."],
            ['on condition that', 'con la condición de que', 'He agreed **on condition that** he was paid.'],
            ['unless', 'a menos que', "I won't go **unless** you come too."],
            ['supposing / suppose', 'suponiendo que', '**Supposing** you won the lottery, what would you do?'],
            ['in case', 'por si (precaución)', 'Take a coat **in case** it gets cold.'],
            ['otherwise', 'de lo contrario', 'Hurry, **otherwise** we\'ll be late.'],
            ['but for / if it weren\'t for', 'de no ser por', '**But for** his help, we would have failed.'],
          ],
        },
        tip: '*in case* ≠ *if*: *Take an umbrella **in case** it rains* (llévalo de todos modos, por precaución) vs *Take an umbrella **if** it rains* (solo si llueve).',
      },
      {
        title: 'were to y should',
        points: [
          '**If + were to + infinitivo**: hipótesis más remota o formal: *If the government **were to** raise taxes, there would be protests.*',
          '**If + should**: posibilidad poco probable (formal): *If you **should** see him, give him my regards.* → ***Should** you see him…*',
          '**If + will** (raro): solo para petición educada o insistencia: *If you **will** wait here, I\'ll get the manager.*',
        ],
      },
      {
        title: 'Elipsis con if',
        points: ['*if so* (de ser así), *if not* (si no), *if necessary* (si es necesario), *if anything* (en todo caso), *if in doubt* (en caso de duda)'],
      },
    ],
    vocab: vocab(`
      provided that | siempre que
      as long as | mientras
      on condition that | con la condición de que
      supposing | suponiendo que
      but for | de no ser por
      if so | de ser así
      if in doubt | en caso de duda
      if anything | en todo caso
      hypothesis | hipótesis
      regards | saludos
      raise taxes | subir impuestos
      assumption | suposición
    `),
    practice: [
      mc('You can go out ___ you finish your homework first.', ['provided that', 'unless', 'in case', 'otherwise']),
      mc("___ you lost your job, how would you survive?", ['Supposing', 'Provided', 'Unless', 'In case of']),
      mc("Take some cash ___ the card doesn't work.", ['in case', 'if so', 'provided', 'as long as']),
      mc("If the president ___ resign, there would be chaos.", ['were to', 'will', 'would', 'is to will']),
      fill("Are you coming? If ___, I'll book a table.", 'so'),
      fill('___ for the rain, the match would have been perfect.', 'But'),
      fill("Leave now, ___ you'll miss the train. (de lo contrario)", 'otherwise'),
      match([
        ['provided that', 'siempre que'],
        ['unless', 'a menos que'],
        ['in case', 'por si acaso'],
        ['supposing', 'suponiendo que'],
      ]),
      order('As long as you are honest, I will support you.', 'Mientras seas honesto, te apoyaré.'),
      listen('Should you have any questions, please ask.'),
    ],
    exam: [
      mc("I'll lend you the car ___ you drive carefully.", ['on condition that', 'unless', 'otherwise', 'in case']),
      mc('Elige la correcta:', ['If in doubt, ask the teacher.', 'If doubt, ask the teacher.', 'In doubt if, ask the teacher.', 'If in doubting, ask the teacher.']),
      mc("___ you see Laura, could you give her this?", ['Should', 'Would', 'Were', 'Had']),
      mc('The film wasn\'t bad. ___, it was better than I expected.', ['If anything', 'If so', 'Unless', 'Provided']),
      mc("We won't finish on time ___ we get more help.", ['unless', 'provided', 'as long as', 'if so']),
      fill('If you ___ to win the prize, what would you buy?', 'were'),
      fill("___ long as it doesn't rain, we'll have the party outside.", 'As'),
      fill('Bring your passport in ___ they ask for ID.', 'case'),
      fill("Is the shop open? If ___, could you buy some bread? (de ser así)", 'so'),
      match([
        ['but for', 'de no ser por'],
        ['if so', 'de ser así'],
        ['if anything', 'en todo caso'],
        ['otherwise', 'de lo contrario'],
      ]),
      order('Supposing it rains, what will we do?', 'Suponiendo que llueva, ¿qué haremos?'),
      listen('But for your advice, I would have made a terrible mistake.'),
    ],
  },
  {
    id: 'c1-unreal-past-subjunctive',
    level: 'C1',
    title: 'Unreal past, as if / as though and the subjunctive',
    titleEs: 'Pasado irreal, as if / as though y el subjuntivo',
    category: 'grammar',
    summary: 'He acts as if he owned the place; I insist that he be present',
    goal: 'Expresar irrealidad e instrucciones formales.',
    lesson: [
      {
        title: 'as if / as though',
        body: 'Comparan con una situación (real o imaginaria). Para algo **irreal** se usa el pasado.',
        examples: [
          ex('He talks as if he knew everything.', 'Habla como si lo supiera todo.'),
          ex('She looked as though she had seen a ghost.', 'Parecía como si hubiera visto un fantasma.'),
          ex('It looks as if it is going to rain.', 'Parece que va a llover. (real / probable)'),
        ],
        tip: 'En inglés informal se usa *like* (*He acts like he owns the place*), pero en escritura formal es mejor *as if*.',
      },
      {
        title: 'Otras estructuras de pasado irreal',
        points: [
          "**I'd rather / I'd sooner + sujeto + pasado**: *I'd rather you **didn't** call so late.*",
          "**It's (about / high) time + pasado**: *It's high time the government **acted**.*",
          '**Suppose / Imagine + pasado**: *Suppose you **had** no phone for a week.*',
          '**What if…?**: *What if we **missed** the plane?*',
        ],
      },
      {
        title: 'El subjuntivo (formal)',
        body: 'Después de verbos y expresiones de **exigencia, sugerencia o importancia** se usa la forma **base** del verbo para todas las personas (sin -s, sin pasado).',
        examples: [
          ex('The doctor recommended that she rest.', 'El médico recomendó que descansara.'),
          ex('It is essential that every student be on time.', 'Es esencial que todos los alumnos sean puntuales.'),
          ex('They insisted that he not leave.', 'Insistieron en que no se fuera.'),
        ],
        points: ['Verbos: *insist, demand, recommend, suggest, request, propose*. Adjetivos: *essential, vital, important, crucial, necessary*.', 'En inglés británico también se usa *should*: *It is vital that he **should** attend.*', 'Expresiones fijas: *God save the Queen, Be that as it may, Come what may, So be it, If need be*.'],
      },
    ],
    vocab: vocab(`
      as if | como si
      as though | como si
      ghost | fantasma
      insist | insistir
      demand | exigir
      request | solicitar
      propose | proponer
      essential | esencial
      vital | vital
      crucial | crucial
      be that as it may | sea como sea
      come what may | pase lo que pase
      if need be | si es necesario
      high time | ya es hora
    `),
    practice: [
      mc('He spends money as if he ___ a millionaire.', ['were', 'is', 'will be', 'be']),
      mc("I'd rather you ___ tell anyone about this.", ["didn't", "don't", "won't", "not"]),
      mc('The committee demanded that he ___ immediately.', ['resign', 'resigns', 'resigned', 'to resign']),
      mc("It's high time we ___ a decision.", ['made', 'make', 'will make', 'making']),
      fill('It is essential that everyone ___ (be) informed.', 'be'),
      fill('She looked as ___ she had been crying.', ['though', 'if']),
      fill('Come ___ may, I will finish this marathon.', 'what'),
      match([
        ['come what may', 'pase lo que pase'],
        ['if need be', 'si es necesario'],
        ['be that as it may', 'sea como sea'],
        ['so be it', 'que así sea'],
      ]),
      order('He behaves as if he owned the company.', 'Se comporta como si fuera el dueño de la empresa.'),
      listen('The doctor suggested that he take a few days off.'),
    ],
    exam: [
      mc('Elige la correcta (formal):', ['I recommend that he see a specialist.', 'I recommend that he sees to a specialist.', 'I recommend him to seeing a specialist.', 'I recommend that he will see a specialist.']),
      mc('She talks to me as though I ___ a child.', ['were', 'am', 'be', 'have been']),
      mc("What ___ we got lost in the forest? (y si…)", ['if', 'about', 'so', 'when']),
      mc('It is vital that the patient ___ any food before surgery.', ['not eat', "doesn't eat", 'not eats', 'not to eat']),
      mc("I'd sooner we ___ by train. Flying is expensive.", ['went', 'go', 'will go', 'going']),
      fill('They insisted that she ___ (stay) for dinner.', 'stay'),
      fill("It's about ___ you started taking your studies seriously.", 'time'),
      fill('He was acting as ___ nothing had happened.', ['if', 'though']),
      fill('We can work overtime, if ___ be.', 'need'),
      match([
        ['demand', 'exigir'],
        ['request', 'solicitar'],
        ['propose', 'proponer'],
        ['insist', 'insistir'],
      ]),
      order("I'd rather you didn't smoke in the house.", 'Preferiría que no fumaras en la casa.'),
      listen('It is crucial that every voice be heard.'),
    ],
  },
];
