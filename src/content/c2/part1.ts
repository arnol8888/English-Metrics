import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part1: Unit[] = [
  {
    id: 'c2-concessive-inversion',
    level: 'C2',
    title: 'Concessive clauses and complex fronting',
    titleEs: 'Oraciones concesivas y anteposición compleja',
    category: 'grammar',
    summary: 'Try as I might…, Such was…that, So great was…, Be that as it may, However hard…',
    goal: 'Dominar estructuras enfáticas propias del inglés literario y formal.',
    lesson: [
      {
        title: 'Concesión con inversión',
        table: {
          head: ['Estructura', 'Ejemplo', 'Traducción'],
          rows: [
            ['verbo + as + sujeto + might/may', '**Try as I might**, I couldn\'t open it.', 'Por más que lo intenté…'],
            ['adjetivo/adverbio + as/though', '**Hard as** it was, we kept going.', 'Por difícil que fuera…'],
            ['However + adj/adv + sujeto + verbo', '**However hard** you try, you won\'t convince him.', 'Por mucho que lo intentes…'],
            ['No matter how / what / who', '**No matter what** happens, stay calm.', 'Pase lo que pase…'],
            ['Whatever / Whoever / Wherever', '**Whatever** you decide, I\'ll support you.', 'Decidas lo que decidas…'],
            ['Be that as it may', '**Be that as it may**, we must continue.', 'Sea como fuere…'],
          ],
        },
      },
      {
        title: 'Inversión con so / such',
        body: 'Para resultados intensos en registro formal, se antepone **So + adjetivo** o **Such + be** y se invierte.',
        examples: [
          ex('So great was the demand that tickets sold out in minutes.', 'Tan grande fue la demanda que los boletos se agotaron en minutos.'),
          ex('Such was his anger that he couldn\'t speak.', 'Tal era su enojo que no podía hablar.'),
          ex('So quickly did she run that nobody could catch her.', 'Corrió tan rápido que nadie la pudo alcanzar.'),
        ],
      },
      {
        title: 'Anteposición de lugar',
        body: 'Con expresiones de lugar y verbos de movimiento o posición se invierte el verbo principal (sin auxiliar): ***Up went** the prices. **On the hill stood** an old castle. **Here comes** the bus.*',
        tip: 'Si el sujeto es pronombre no hay inversión: *Here **it comes*** (no *Here comes it*).',
      },
    ],
    vocab: vocab(`
      try as I might | por más que lo intenté
      be that as it may | sea como fuere
      no matter how | por mucho que
      however hard | por más que
      sell out | agotarse
      demand | demanda
      concession | concesión
      fronting | anteposición
      literary | literario
      relentless | implacable
      overwhelming | abrumador
      prevail | prevalecer
    `),
    practice: [
      mc('Try as I ___, I couldn\'t remember his name.', ['might', 'could', 'would', 'did']),
      mc('___ was the noise that we couldn\'t sleep.', ['Such', 'So', 'Too', 'Very']),
      mc('So beautiful ___ the view that we stayed for hours.', ['was', 'it was', 'were it', 'did be']),
      mc('___ hard you work, you never seem satisfied.', ['However', 'Whatever', 'Whenever', 'Although']),
      fill('Strange ___ it may seem, I prefer winter.', ['as', 'though']),
      fill('No ___ what they say, I believe you.', 'matter'),
      fill('Be that as it ___, the decision is final.', 'may'),
      match([
        ['Try as I might,', "I couldn't lift it."],
        ['Such was her talent', 'that she won every prize.'],
        ['No matter how tired you are,', 'finish your work.'],
        ['On the hill', 'stood an old church.'],
      ]),
      order('So great was the demand that tickets sold out.', 'Tan grande fue la demanda que los boletos se agotaron.'),
      listen('Whatever you decide, I will support you.'),
    ],
    exam: [
      mc('Elige la correcta:', ['Here comes the train.', 'Here the train comes it.', 'Here comes it.', 'Here does come the train.']),
      mc('___ was his disappointment that he left the room in tears.', ['Such', 'So', 'Such a', 'So much']),
      mc('Elige la correcta:', ['Much as I admire him, I disagree.', 'Much I admire him as, I disagree.', 'As much I admire him, I disagree.', 'Much as I do admire him as, I disagree.']),
      mc('So quickly ___ that nobody noticed.', ['did it happen', 'it happened', 'happened it did', 'it did happen']),
      mc('___ you go, you will find McDonald\'s.', ['Wherever', 'However', 'Whatever', 'No matter']),
      fill('Hard ___ they tried, they couldn\'t save the company.', ['as', 'though']),
      fill('Up ___ the balloon into the sky. (went)', 'went'),
      fill('Despite the ___ evidence, he denied everything. (abrumadora)', 'overwhelming'),
      fill('In the end, justice will ___. (prevalecer)', 'prevail'),
      match([
        ['relentless', 'implacable'],
        ['overwhelming', 'abrumador'],
        ['prevail', 'prevalecer'],
        ['sell out', 'agotarse'],
      ]),
      order('No matter how hard I try, I cannot sleep.', 'Por más que lo intento, no puedo dormir.'),
      listen('Such was the storm that all flights were cancelled.'),
    ],
  },
  {
    id: 'c2-tense-aspect-nuance',
    level: 'C2',
    title: 'Tense and aspect: subtle meanings',
    titleEs: 'Tiempo y aspecto: matices sutiles',
    category: 'grammar',
    summary: "historic present, distancing past (I was hoping…), It's the first time I've…",
    goal: 'Usar los tiempos verbales para expresar actitud, distancia y dramatismo.',
    lesson: [
      {
        title: 'Pasado de distanciamiento (cortesía)',
        body: 'El pasado y el continuo hacen una petición menos directa, aunque hablemos del presente.',
        examples: [
          ex('I was hoping you could help me.', 'Esperaba que pudieras ayudarme.'),
          ex('I was wondering whether you were free.', 'Me preguntaba si estabas libre.'),
          ex('Did you want something to drink?', '¿Querías algo de tomar? (más amable que Do you want)'),
        ],
      },
      {
        title: 'Presente histórico',
        body: 'En anécdotas, chistes, resúmenes de libros y titulares se usa el **presente** para dar viveza.',
        examples: [
          ex("So I'm walking down the street and this guy comes up to me…", 'Entonces voy caminando y se me acerca un tipo…'),
          ex("PRESIDENT RESIGNS (headline)", 'DIMITE EL PRESIDENTE'),
          ex('In the novel, the hero travels to Rome and falls in love.', 'En la novela, el héroe viaja a Roma y se enamora.'),
        ],
      },
      {
        title: 'Otros matices',
        points: [
          "*It's the first / second time + **present perfect***: *It's the first time I**'ve** eaten this.* (con *It was* → past perfect)",
          'Continuo para algo **temporal o en desarrollo**: *You\'re being very rude* (ahora, no normalmente).',
          'Continuo para **crítica**: *She\'s always complaining.*',
          '*be + always/forever + -ing* vs *always + simple*: irritación vs hecho neutro.',
          'Perfecto en futuro con *when*: *I\'ll tell you when I\'ve finished.* (después de terminar)',
        ],
        tip: '*He is stupid* (rasgo permanente) vs *He is being stupid* (ahora se comporta así). ¡Gran diferencia!',
      },
    ],
    vocab: vocab(`
      distancing | distanciamiento
      tentative | tentativo
      anecdote | anécdota
      headline | titular
      vivid | vívido
      temporary | temporal
      behaviour | comportamiento
      be being | estar comportándose
      polite | cortés
      narrative | narración
      resign | dimitir
      novel | novela
    `),
    practice: [
      mc('I ___ if you could lend me your car.', ['was wondering', 'wonder', 'have wondered', 'will wonder']),
      mc("It's the first time I ___ to Japan.", ["'ve been", 'am', 'was', 'had been']),
      mc("Stop it! You're ___ ridiculous.", ['being', 'be', 'been', 'are']),
      mc("It was the first time she ___ a horse.", ['had ridden', 'has ridden', 'rode', 'rides']),
      fill('I ___ hoping you could give me some advice. (forma tentativa)', 'was'),
      fill("I'll call you when I've ___ (finish).", 'finished'),
      fill("He's ___ complaining about something! (siempre, irritación)", 'always'),
      match([
        ['I was hoping…', 'petición cortés'],
        ["He's being rude.", 'comportamiento temporal'],
        ['So this man walks into a bar…', 'presente histórico'],
        ["She's always losing things.", 'hábito que molesta'],
      ]),
      order('I was wondering whether you were free tonight.', 'Me preguntaba si estabas libre esta noche.'),
      listen("It's the first time I've ever seen snow."),
    ],
    exam: [
      mc('Elige la frase más cortés:', ['I was hoping we could talk.', 'I hope we talk.', 'We talk now.', 'I want that we talk.']),
      mc("Normally he's nice, but today he ___ really difficult.", ['is being', 'is', 'has been being', 'be']),
      mc('In the film, the main character ___ to Paris and meets a stranger.', ['goes', 'went', 'has gone', 'was going']),
      mc("This is the third time you ___ late this week!", ["'ve been", 'are', 'were', 'had been']),
      mc('Elige el uso de presente histórico:', ['So yesterday I go into the shop and the man says…', 'I usually go to the shop on Monday.', 'The shop opens at 9.', 'I am going to the shop now.']),
      fill('It was the first time I ___ (meet) a celebrity.', 'had met'),
      fill('Did you ___ to see me? (más cortés que do you want)', 'want'),
      fill('Newspaper ___ often use the present tense. (titulares)', 'headlines'),
      fill("Let me know as soon as you've ___ (read) it.", 'read'),
      match([
        ['tentative', 'tentativo'],
        ['vivid', 'vívido'],
        ['anecdote', 'anécdota'],
        ['temporary', 'temporal'],
      ]),
      order("You're being very quiet today. What's wrong?", 'Estás muy callado hoy. ¿Qué pasa?'),
      listen('I was just calling to see how you were.'),
    ],
  },
  {
    id: 'c2-impersonal-structures',
    level: 'C2',
    title: 'Impersonal structures and complex passives',
    titleEs: 'Estructuras impersonales y pasivas complejas',
    category: 'grammar',
    summary: 'It remains to be seen, There is thought to be, It goes without saying, Needless to say',
    goal: 'Presentar información con distancia y objetividad.',
    lesson: [
      {
        title: 'Estructuras con it',
        table: {
          head: ['Estructura', 'Significado'],
          rows: [
            ['It remains to be seen whether…', 'Está por verse si…'],
            ['It goes without saying that…', 'Ni que decir tiene que…'],
            ['It is not uncommon for… to…', 'No es raro que…'],
            ['It is worth noting that…', 'Cabe señalar que…'],
            ['It comes as no surprise that…', 'No sorprende que…'],
            ['It is no coincidence that…', 'No es casualidad que…'],
            ['It stands to reason that…', 'Es lógico que…'],
          ],
        },
      },
      {
        title: 'Pasivas con there',
        examples: [
          ex('There is said to be a hidden treasure on the island.', 'Se dice que hay un tesoro escondido en la isla.'),
          ex('There are thought to have been thousands of victims.', 'Se cree que hubo miles de víctimas.'),
          ex('There is believed to be no risk.', 'Se cree que no hay riesgo.'),
        ],
      },
      {
        title: 'Otras construcciones',
        points: [
          '**Needless to say,** (no hace falta decir que)',
          '**get + participio** (pasiva informal): *He got fired. They got married.*',
          '**Pasiva con verbos preposicionales**: *The issue was dealt with. She was looked after.*',
          '**Pasiva de infinitivo perfecto**: *The work is supposed to have been finished by now.*',
        ],
        tip: 'La preposición se mantiene al final en la pasiva: *The problem **was dealt with*** (no *was dealt*).',
      },
    ],
    vocab: vocab(`
      remain to be seen | estar por verse
      go without saying | ni que decir tiene
      needless to say | no hace falta decir
      not uncommon | no es raro
      worth noting | cabe señalar
      coincidence | coincidencia
      stand to reason | ser lógico
      deal with | tratar / ocuparse de
      victim | víctima
      treasure | tesoro
      objective | objetivo
      impersonal | impersonal
    `),
    practice: [
      mc('It remains to be ___ whether the plan will work.', ['seen', 'seeing', 'see', 'saw']),
      mc('It goes without ___ that safety comes first.', ['saying', 'say', 'said', 'to say']),
      mc('There ___ to be over 7,000 languages in the world.', ['are thought', 'is thought', 'thinks', 'are thinking']),
      mc('The complaint was dealt ___ immediately.', ['with', 'by', 'for', 'on']),
      fill('___ to say, he was furious when he found out.', 'Needless'),
      fill("It is not ___ for students to feel stressed before exams.", 'uncommon'),
      fill('It is worth ___ that prices have fallen. (señalar)', 'noting'),
      match([
        ['it remains to be seen', 'está por verse'],
        ['needless to say', 'no hace falta decir'],
        ['it stands to reason', 'es lógico'],
        ['it is no coincidence', 'no es casualidad'],
      ]),
      order('There is said to be a ghost in the house.', 'Se dice que hay un fantasma en la casa.'),
      listen('It comes as no surprise that she won the award.'),
    ],
    exam: [
      mc('Elige la correcta:', ['The children were looked after by their aunt.', 'The children were looked by their aunt after.', 'The children were looked after their aunt.', 'The children looked after by their aunt.']),
      mc('There are believed ___ hundreds of survivors.', ['to have been', 'to be having', 'that were', 'having been']),
      mc("___ he got fired. He was always late.", ['No wonder', 'Needless', 'It goes', 'It remains']),
      mc('It ___ to reason that people want better pay.', ['stands', 'goes', 'comes', 'remains']),
      mc('The bridge is supposed to have ___ by now.', ['been finished', 'finished', 'been finishing', 'be finished']),
      fill("It's no ___ that the two events happened on the same day.", 'coincidence'),
      fill('It remains to be ___ how the public will react.', 'seen'),
      fill('They ___ married last year. (pasiva informal con get)', 'got'),
      fill('There ___ said to be a treasure buried here.', 'is'),
      match([
        ['deal with', 'ocuparse de'],
        ['objective', 'objetivo'],
        ['victim', 'víctima'],
        ['worth noting', 'cabe señalar'],
      ]),
      order('It goes without saying that we will help you.', 'Ni que decir tiene que te ayudaremos.'),
      listen('There are thought to have been several witnesses.'),
    ],
  },
  {
    id: 'c2-advanced-modality',
    level: 'C2',
    title: 'Advanced modality: should for surprise, may well, would have thought',
    titleEs: 'Modalidad avanzada: should de sorpresa, may well, would have thought',
    category: 'grammar',
    summary: "That he should say such a thing!; You may well be right; I can't help but…",
    goal: 'Expresar actitudes sutiles: sorpresa, concesión, suposición y resignación.',
    lesson: [
      {
        title: 'Expresiones modales sofisticadas',
        table: {
          head: ['Expresión', 'Significado', 'Ejemplo'],
          rows: [
            ['may / might well', 'es muy posible', 'You **may well** be right.'],
            ['may / might as well', 'da igual, mejor', 'We **might as well** start without him.'],
            ['could / might have + part. (reproche)', 'podrías haber…', 'You **might have** told me!'],
            ['would have thought', 'habría pensado (sorpresa)', "I **would have thought** he'd know."],
            ['should (sorpresa / emoción)', 'que + subjuntivo', "It's strange that she **should** say that."],
            ["can't help but / can't help -ing", 'no poder evitar', "I **can't help** laughing."],
            ['would (insistencia)', 'tenía que (crítica)', 'He **would** say that, wouldn\'t he?'],
            ['needs must', 'si hay que hacerlo…', "I hate driving, but **needs must**."],
          ],
        },
      },
      {
        title: 'should de sorpresa o juicio',
        body: 'Tras expresiones de sorpresa, emoción o juicio (*strange, odd, surprising, a pity, shocking, I\'m sorry that*) se usa **should** para dar un tono emocional.',
        examples: [
          ex("It's odd that you should mention her. I saw her yesterday.", 'Qué curioso que la menciones. La vi ayer.'),
          ex("Why should I apologise? I did nothing wrong!", '¿Por qué tendría yo que disculparme? ¡No hice nada malo!'),
          ex('Who should I meet but my old teacher!', '¡A quién me encontré sino a mi antiguo maestro!'),
        ],
      },
      {
        title: 'Hipótesis con would / will',
        points: [
          '**will** para suposición sobre el presente: *That**\'ll** be the postman.* (Debe ser el cartero.)',
          '**would** para suposición sobre el pasado: *She **would have been** about 20 then.*',
        ],
      },
    ],
    vocab: vocab(`
      may well | es muy posible
      can't help but | no poder evitar
      would have thought | habría pensado
      odd | curioso / raro
      needs must | si hay que hacerlo
      reproach | reproche
      resignation | resignación
      assumption | suposición
      concede | conceder / admitir
      shocking | escandaloso
      a pity | una lástima
      grudgingly | a regañadientes
    `),
    practice: [
      mc('You ___ well be right, but I still disagree.', ['may', 'might as', 'can', 'should']),
      mc("I can't help ___ when I watch this video.", ['laughing', 'to laugh', 'laugh', 'laughed']),
      mc("It's strange that you ___ ask. I was just thinking about it.", ['should', 'would', 'must', 'will']),
      mc('Someone is at the door. That ___ be the pizza.', ["'ll", "'d", 'should have', 'may as']),
      fill("You ___ have told me you were coming! (reproche, podrías)", ['might', 'could']),
      fill("I would have ___ she knew. She's so well informed.", 'thought'),
      fill("I don't want to go, but needs ___.", 'must'),
      match([
        ['may well', 'es muy posible'],
        ['might as well', 'da igual, mejor'],
        ["can't help but", 'no poder evitar'],
        ['needs must', 'si hay que hacerlo'],
      ]),
      order("I can't help thinking that we made a mistake.", 'No puedo evitar pensar que cometimos un error.'),
      listen('It seems odd that he should leave so suddenly.'),
    ],
    exam: [
      mc('"Why ___ I help him? He never helps me!"', ['should', 'would', 'must', 'may']),
      mc("I ___ have thought you'd be pleased with the news.", ['would', 'should', 'must', 'can']),
      mc('Elige el significado de "That\'ll be Tom at the door":', ['Seguramente es Tom.', 'Tom vendrá mañana.', 'Tom estará en la puerta en el futuro.', 'Tom quiere entrar.']),
      mc("He ___ say that, wouldn't he? He always defends his friends.", ['would', 'should', 'will have', 'may']),
      mc('She ___ have been about 30 when she moved here. (suposición)', ['would', 'should', 'must to', 'will']),
      fill("I couldn't help ___ (overhear) your conversation.", 'overhearing'),
      fill("It's a ___ that you can't come. (lástima)", 'pity'),
      fill('He agreed, but very ___. (a regañadientes)', 'grudgingly'),
      fill("The economy may ___ improve next year. (es muy posible)", 'well'),
      match([
        ['odd', 'curioso'],
        ['reproach', 'reproche'],
        ['concede', 'admitir'],
        ['assumption', 'suposición'],
      ]),
      order('You might at least have said thank you.', 'Por lo menos podrías haber dado las gracias.'),
      listen("I can't help but feel sorry for him."),
    ],
  },
];
