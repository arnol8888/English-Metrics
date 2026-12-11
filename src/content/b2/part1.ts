import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part1: Unit[] = [
  {
    id: 'b2-third-mixed-conditionals',
    level: 'B2',
    title: 'Third and mixed conditionals',
    titleEs: 'Tercer condicional y condicionales mixtos',
    category: 'grammar',
    summary: "If I had known, I would have come; If I had studied, I'd be a doctor now",
    goal: 'Hablar de situaciones pasadas imaginarias y sus consecuencias.',
    lesson: [
      {
        title: 'Tercer condicional',
        body: '**If + past perfect, would have + participio**. Imaginamos un pasado diferente (que ya no se puede cambiar).',
        examples: [
          ex("If I had known, I would have helped you.", 'Si lo hubiera sabido, te habría ayudado.'),
          ex("If we hadn't missed the bus, we wouldn't have been late.", 'Si no hubiéramos perdido el autobús, no habríamos llegado tarde.'),
          ex('She could have won if she had trained more.', 'Podría haber ganado si hubiera entrenado más.'),
        ],
        tip: 'Contracciones: *If I**\'d** known, I**\'d have** come.* Ojo: en la condición *\'d* = *had*; en el resultado *\'d* = *would*.',
      },
      {
        title: 'Condicionales mixtos',
        table: {
          head: ['Tipo', 'Estructura', 'Ejemplo'],
          rows: [
            ['Pasado → presente', 'If + past perfect, would + infinitivo', "If I had studied medicine, I **would be** a doctor now."],
            ['Presente → pasado', 'If + past simple, would have + participio', "If I **were** braver, I **would have asked** her out."],
          ],
        },
      },
      {
        title: 'Alternativas a if',
        points: [
          '**Otherwise** (de lo contrario): *I left early. Otherwise, I would have missed the train.*',
          '**But for** + sustantivo (formal): *But for your help, I would have failed.*',
          'Inversión formal (C1): *Had I known…* = *If I had known…*',
        ],
      },
    ],
    vocab: vocab(`
      regret | arrepentirse / lamentar
      miss | perder (oportunidad, transporte)
      turn out | resultar
      by chance | por casualidad
      opportunity | oportunidad
      consequence | consecuencia
      otherwise | de lo contrario
      lucky escape | salvarse de milagro
      make a mistake | cometer un error
      take a risk | arriesgarse
      on purpose | a propósito
      hindsight | retrospectiva | With hindsight, …
    `),
    practice: [
      mc('If I ___ about the party, I would have gone.', ['had known', 'knew', 'would know', 'have known']),
      mc("If she hadn't been ill, she ___ the exam.", ['would have passed', 'would pass', 'had passed', 'will have passed']),
      mc("If I had saved money, I ___ rich now.", ['would be', 'would have been', 'will be', 'had been']),
      mc("If he ___ so shy, he would have spoken to her.", ["weren't", "hadn't", "wasn't been", "isn't"]),
      fill("If you ___ (tell) me, I would have picked you up.", ['had told', "'d told"]),
      fill('We left early. ___, we would have got stuck in traffic.', 'Otherwise'),
      fill("I wouldn't have met my wife if I ___ (not / go) to that party.", ["hadn't gone", 'had not gone']),
      match([
        ['If I had known,', "I would have called you."],
        ['If I had gone to bed earlier,', "I wouldn't be so tired now."],
        ["If she weren't so busy,", 'she would have come yesterday.'],
        ['If they had taken a map,', "they wouldn't have got lost."],
      ]),
      order('If I had seen you, I would have said hello.', 'Si te hubiera visto, te habría saludado.'),
      listen("If we had left earlier, we wouldn't have missed the flight."),
    ],
    exam: [
      mc('Elige la correcta:', ["If I'd known, I'd have told you.", "If I'd have known, I'd told you.", 'If I knew, I would have tell you.', 'If I had know, I would told you.']),
      mc("If I had accepted that job, I ___ in London now.", ['would be living', 'would have lived', 'will live', 'had lived']),
      mc('But for the firefighters, the building ___ completely.', ['would have burned down', 'would burn down', 'had burned down', 'burned down']),
      mc("She ___ the race if she hadn't fallen.", ['could have won', 'could win', 'can have won', 'could had won']),
      mc("If he spoke English, he ___ that job last year.", ['would have got', 'would get', 'had got', 'will get']),
      fill("If it ___ (not / rain), we would have gone to the beach.", ["hadn't rained", 'had not rained']),
      fill("I didn't break it on ___! It was an accident.", 'purpose'),
      fill('With ___, I should have studied harder. (retrospectiva)', 'hindsight'),
      fill('If you had ___ (take) the medicine, you would feel better now.', 'taken'),
      match([
        ['regret', 'arrepentirse'],
        ['turn out', 'resultar'],
        ['on purpose', 'a propósito'],
        ['take a risk', 'arriesgarse'],
      ]),
      order('What would you have done if you had lost your passport?', '¿Qué habrías hecho si hubieras perdido el pasaporte?'),
      listen('If I had studied medicine, I would be a doctor now.'),
    ],
  },
  {
    id: 'b2-wishes-regrets',
    level: 'B2',
    title: 'Wish, if only and should have',
    titleEs: 'Deseos y arrepentimientos: wish, if only, should have',
    category: 'grammar',
    summary: "I wish I had…, I wish I hadn't…, I wish you would…, I should have…",
    goal: 'Expresar deseos sobre el presente y arrepentimientos sobre el pasado.',
    lesson: [
      {
        title: 'Tres estructuras con wish / if only',
        table: {
          head: ['Deseo sobre…', 'Estructura', 'Ejemplo'],
          rows: [
            ['el presente', 'wish + **past simple**', 'I wish I **had** more time. (ojalá tuviera)'],
            ['el pasado (arrepentimiento)', 'wish + **past perfect**', "I wish I **hadn't eaten** so much. (ojalá no hubiera)"],
            ['comportamiento molesto de otros', 'wish + **would**', 'I wish you **would** stop talking! (ojalá dejaras)'],
          ],
        },
        points: [
          '**If only** es igual pero más intenso: *If only I were taller!*',
          'Con *be* se prefiere **were**: *I wish I were on holiday.*',
          'Para habilidad: *I wish I **could** speak Japanese.*',
        ],
        tip: 'No se usa *wish + would* con uno mismo: *I wish I would have…* ✗ → *I wish I **had**…* ✓.',
      },
      {
        title: 'should have / shouldn\'t have',
        body: 'Para criticar o lamentar algo del pasado: **should(n\'t) have + participio**.',
        examples: [
          ex('I should have studied more.', 'Debería haber estudiado más.'),
          ex("You shouldn't have said that.", 'No deberías haber dicho eso.'),
          ex("Oh, you shouldn't have! (al recibir un regalo)", '¡No te hubieras molestado!'),
        ],
      },
      {
        title: "It's time / I'd rather",
        points: [
          "**It's (high) time + past simple**: *It's time we **left**.* (ya es hora de que nos vayamos)",
          "**I'd rather + persona + past simple**: *I'd rather you **didn't** smoke here.* (preferiría que no…)",
        ],
      },
    ],
    vocab: vocab(`
      wish | desear / ojalá
      if only | si tan solo
      regret | arrepentimiento
      complain | quejarse
      annoying | molesto
      envy | envidia
      fluent | fluido
      chance | oportunidad
      I'd rather | preferiría
      high time | ya es hora
      look back | mirar atrás
      waste | desperdiciar
    `),
    practice: [
      mc('I wish I ___ taller.', ['were', 'am', 'would be', 'have been']),
      mc("I wish I ___ that cake. I feel sick now.", ["hadn't eaten", "didn't eat", "wouldn't eat", "haven't eaten"]),
      mc("I wish you ___ leaving your clothes on the floor!", ['would stop', 'stopped', 'had stopped', 'stop']),
      mc('If only I ___ speak French!', ['could', 'can', 'would', 'had can']),
      fill("You ___ have told me. I would have helped. (deberías)", 'should'),
      fill("It's high time you ___ (get) a job.", 'got'),
      fill("I'd rather you ___ (not / tell) anyone.", ["didn't tell", 'did not tell']),
      match([
        ['I wish I had a car.', 'deseo sobre el presente'],
        ["I wish I hadn't shouted.", 'arrepentimiento del pasado'],
        ['I wish he would call.', 'deseo de que otro cambie'],
        ['I should have gone.', 'crítica a uno mismo'],
      ]),
      order('I wish I had studied harder at school.', 'Ojalá hubiera estudiado más en la escuela.'),
      listen("If only I hadn't missed that opportunity."),
    ],
    exam: [
      mc('Elige la correcta:', ['I wish I knew the answer.', 'I wish I know the answer.', 'I wish I would know the answer.', 'I wish I had know the answer.']),
      mc("We got lost. We ___ a map.", ['should have taken', 'should take', 'should had taken', 'must have taken']),
      mc('I wish it ___ raining. I want to go out.', ['would stop', 'stopped yesterday', 'stops', 'had stop']),
      mc("If only I ___ to her before she left.", ['had spoken', 'spoke', 'would speak', 'have spoken']),
      mc("It's time we ___ home. It's late.", ['went', 'go', 'will go', 'gone']),
      fill('I wish I ___ (be) on a beach right now.', 'were'),
      fill("I wish I ___ (not / waste) so much time on my phone yesterday.", ["hadn't wasted", 'had not wasted']),
      fill("Don't ___ about the food! Just eat it. (quejarte)", 'complain'),
      fill("I'd ___ stay at home tonight. I'm tired. (preferiría)", 'rather'),
      match([
        ['regret', 'arrepentimiento'],
        ['envy', 'envidia'],
        ['waste', 'desperdiciar'],
        ['look back', 'mirar atrás'],
      ]),
      order("You shouldn't have spent all your money.", 'No deberías haber gastado todo tu dinero.'),
      listen('I wish you would listen to me for once.'),
    ],
  },
  {
    id: 'b2-future-continuous-perfect',
    level: 'B2',
    title: 'Future continuous and future perfect',
    titleEs: 'Futuro continuo y futuro perfecto',
    category: 'grammar',
    summary: "This time tomorrow I'll be flying; By 2030 I'll have finished",
    goal: 'Hablar de acciones en progreso o terminadas en un momento futuro.',
    lesson: [
      {
        title: 'Futuro continuo: will be + -ing',
        points: [
          'Acción **en progreso** en un momento futuro: *This time tomorrow I\'**ll be lying** on the beach.*',
          'Acciones que ocurrirán de forma normal o planeada: *I\'**ll be seeing** Ana later, so I can give her the message.*',
          'Preguntas educadas sobre planes: ***Will** you **be using** the car tonight?*',
        ],
      },
      {
        title: 'Futuro perfecto: will have + participio',
        body: 'Acción que **estará terminada antes de** un momento futuro. Va con **by** (para / antes de).',
        examples: [
          ex("By 2030, I'll have paid off my mortgage.", 'Para 2030 habré pagado mi hipoteca.'),
          ex("Call me at 8. I'll have finished dinner by then.", 'Llámame a las 8. Para entonces habré terminado de cenar.'),
          ex("Will you have finished the report by Friday?", '¿Habrás terminado el reporte para el viernes?'),
        ],
        tip: '**by** = no más tarde de. **until** = hasta (duración): *I\'ll be working until 6* vs *I\'ll have finished by 6*.',
      },
      {
        title: 'Futuro perfecto continuo',
        body: 'Duración hasta un momento futuro: *In June I\'**ll have been working** here for ten years.*',
      },
    ],
    vocab: vocab(`
      by then | para entonces
      by the end of | para finales de
      this time next year | dentro de un año a esta hora
      pay off | terminar de pagar
      mortgage | hipoteca
      retire | jubilarse
      graduate | graduarse
      achieve | lograr
      goal | meta
      milestone | hito
      in a decade | en una década
      in the near future | en un futuro cercano
    `),
    practice: [
      mc('This time tomorrow I ___ to Madrid.', ["'ll be flying", "'ll have flown", 'fly', "'m going fly"]),
      mc('By next year, I ___ my degree.', ["'ll have finished", "'ll be finishing", 'finish', "'m finishing"]),
      mc("___ you be using the printer this afternoon?", ['Will', 'Are', 'Do', 'Have']),
      mc("Don't call at 9. We ___ dinner then.", ["'ll be having", "'ll have had by", 'have', 'had']),
      fill("By the time you arrive, I'll ___ (cook) dinner.", 'have cooked'),
      fill("By 2035, she will ___ retired.", 'have'),
      fill("I'll have finished the report ___ Friday. (para)", 'by'),
      match([
        ['will be + -ing', 'acción en progreso en el futuro'],
        ['will have + participio', 'acción terminada antes de un momento futuro'],
        ['by', 'no más tarde de'],
        ['until', 'hasta (duración)'],
      ]),
      order("This time next week we'll be lying on the beach.", 'La próxima semana a esta hora estaremos tumbados en la playa.'),
      listen("By the end of the year, I'll have saved enough money."),
    ],
    exam: [
      mc("In ten years' time, robots ___ most of the driving.", ['will be doing', 'will have do', 'are doing', 'do']),
      mc("By the time we get there, the film ___.", ['will have started', 'will be starting', 'starts', 'has started']),
      mc("Next month I ___ here for 20 years.", ["'ll have been working", "'ll be work", "'m working", "'ve been working"]),
      mc('Elige la correcta:', ["I'll be working until 6.", "I'll have worked until 6.", "I'll be working by 6.", 'I work until 6 tomorrow will.']),
      mc("Will you ___ the book by Monday? I need it back.", ['have finished', 'be finish', 'finished', 'finishing']),
      fill("Don't worry, I'll ___ (see) Tom tomorrow anyway, so I'll tell him.", 'be seeing'),
      fill('By 2040, we will have paid ___ the mortgage.', 'off'),
      fill('Graduating was an important ___ in my life. (hito)', 'milestone'),
      fill('What will you be ___ (do) this time next year?', 'doing'),
      match([
        ['pay off', 'terminar de pagar'],
        ['mortgage', 'hipoteca'],
        ['achieve', 'lograr'],
        ['by then', 'para entonces'],
      ]),
      order('Will you have finished by the time I get back?', '¿Habrás terminado para cuando regrese?'),
      listen("At midnight we'll still be travelling."),
    ],
  },
  {
    id: 'b2-passive-causative',
    level: 'B2',
    title: 'Advanced passive and the causative (have / get something done)',
    titleEs: 'Pasiva avanzada y causativa (have / get something done)',
    category: 'grammar',
    summary: "It is said that…, He is believed to…, I had my hair cut",
    goal: 'Usar estructuras impersonales y hablar de servicios que otros hacen por ti.',
    lesson: [
      {
        title: 'Causativa: have / get + objeto + participio',
        body: 'Cuando **otra persona** hace algo por nosotros (normalmente un servicio).',
        examples: [
          ex('I had my hair cut yesterday.', 'Me corté el pelo ayer. (me lo cortaron)'),
          ex("We're getting the kitchen painted.", 'Nos están pintando la cocina.'),
          ex('You should have your eyes tested.', 'Deberías hacerte un examen de la vista.'),
          ex('She had her phone stolen.', 'Le robaron el teléfono.'),
        ],
        tip: '*I cut my hair* significa que tú mismo te lo cortaste. Si fue en la peluquería: *I **had** my hair **cut***.',
      },
      {
        title: 'Pasiva impersonal',
        body: 'Para opiniones o rumores generales, sin decir quién lo piensa (muy usado en noticias).',
        table: {
          head: ['Estructura', 'Ejemplo'],
          rows: [
            ['It is said / believed / thought / reported that…', '**It is said that** the house is haunted.'],
            ['Sujeto + is said / believed + **to + infinitivo**', 'The house **is said to be** haunted.'],
            ['Sujeto + is believed + **to have + participio** (pasado)', 'The thief **is thought to have escaped** to Canada.'],
          ],
        },
      },
      {
        title: 'Otros usos de la pasiva',
        points: [
          'Con modales: *It **must be done** today. It **can\'t be repaired**.*',
          'Infinitivo y gerundio pasivos: *I want **to be told** the truth. I hate **being interrupted**.*',
          'Verbos con dos objetos: *I was given a present.* (más natural que *A present was given to me*)',
        ],
      },
    ],
    vocab: vocab(`
      have your hair cut | cortarse el pelo (en la peluquería)
      service | dar mantenimiento | get the car serviced
      repair | reparar
      deliver | entregar
      decorate | decorar / pintar (una casa)
      install | instalar
      it is said | se dice
      allegedly | presuntamente
      suspect | sospechoso
      escape | escapar
      haunted | embrujado
      rumour | rumor
      interrupt | interrumpir
    `),
    practice: [
      mc("I'm going to ___ my car serviced tomorrow.", ['have', 'make', 'do', 'be']),
      mc('She had her nails ___ for the wedding.', ['done', 'do', 'doing', 'did']),
      mc('The president is believed ___ the country.', ['to have left', 'that he left', 'to leaving', 'have left']),
      mc('It ___ that the economy will improve.', ['is expected', 'expects', 'is expecting', 'expected is']),
      fill('We got our new sofa ___ (deliver) this morning.', 'delivered'),
      fill('He hates ___ interrupted when he\'s speaking.', 'being'),
      fill('This must ___ finished by tomorrow.', 'be'),
      match([
        ['have your hair cut', 'cortarse el pelo'],
        ['have your eyes tested', 'hacerse un examen de la vista'],
        ['get your car serviced', 'llevar el coche al servicio'],
        ['have your house painted', 'mandar a pintar la casa'],
      ]),
      order('We are having a new kitchen installed.', 'Nos están instalando una cocina nueva.'),
      listen('The old castle is said to be haunted.'),
    ],
    exam: [
      mc("He ___ his wallet stolen on the metro.", ['had', 'made', 'was', 'did']),
      mc('Elige la correcta:', ['I need to get my watch repaired.', 'I need to get repaired my watch.', 'I need to get my watch repair.', 'I need my watch to get repairing.']),
      mc('The suspect is thought ___ the country last night.', ['to have left', 'to leave', 'that left', 'leaving']),
      mc('It ___ that 50 people were injured.', ['has been reported', 'has reported', 'is reporting', 'reports']),
      mc('I was ___ a prize for my essay.', ['given', 'give', 'giving', 'gave']),
      fill('Where do you usually have your hair ___?', 'cut'),
      fill('He is said ___ (be) the richest man in the country.', 'to be'),
      fill("This window can't ___ opened. It's broken.", 'be'),
      fill('The singer ___ (presuntamente) didn\'t pay his taxes.', 'allegedly'),
      match([
        ['allegedly', 'presuntamente'],
        ['suspect', 'sospechoso'],
        ['rumour', 'rumor'],
        ['haunted', 'embrujado'],
      ]),
      order('It is believed that the painting was stolen.', 'Se cree que el cuadro fue robado.'),
      listen('I really should get my eyes tested.'),
    ],
  },
];
