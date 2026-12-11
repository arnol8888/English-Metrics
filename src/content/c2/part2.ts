import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part2: Unit[] = [
  {
    id: 'c2-complex-subordination',
    level: 'C2',
    title: 'Complex subordination: lest, inasmuch as, for fear that, now that',
    titleEs: 'Subordinación compleja: lest, inasmuch as, for fear that, now that',
    category: 'grammar',
    summary: 'lest, for fear that, inasmuch as, seeing that, now that, only for, were it not',
    goal: 'Construir frases largas y precisas como en textos de alto nivel.',
    lesson: [
      {
        title: 'Propósito negativo y precaución',
        points: [
          '**lest** (formal / literario) + subjuntivo o *should*: para que no: *He spoke quietly **lest** he (should) wake the baby.*',
          '**for fear that / for fear of + -ing**: por miedo a: *She didn\'t say anything **for fear of** offending him.*',
          '**so as not to / in order not to**: *I left early **so as not to** miss the train.*',
        ],
      },
      {
        title: 'Causa y razón',
        table: {
          head: ['Conjunción', 'Significado', 'Ejemplo'],
          rows: [
            ['inasmuch as', 'en la medida en que, dado que', 'He is guilty **inasmuch as** he knew about it.'],
            ['seeing that / seeing as', 'visto que', "**Seeing that** you're here, you can help."],
            ['now that', 'ahora que', "**Now that** I've retired, I can travel."],
            ['in that', 'en el sentido de que', 'The plan is risky **in that** it relies on luck.'],
            ['on the grounds that', 'basándose en que', 'He was dismissed **on the grounds that** he lied.'],
          ],
        },
      },
      {
        title: 'Otras subordinadas',
        points: [
          '**only for** (resultado decepcionante): *He ran to the station, **only to find** the train had left.*',
          '**whereupon** (tras lo cual): *She insulted him, **whereupon** he left.*',
          '**insomuch that / to the extent that**: hasta el punto de que.',
          '**save / except that**: salvo que: *I know nothing about it **save that** it\'s expensive.*',
        ],
        tip: '*only to + infinitivo* expresa una sorpresa negativa: *We arrived **only to discover** it was closed.*',
      },
    ],
    vocab: vocab(`
      lest | para que no
      for fear of | por miedo a
      inasmuch as | en la medida en que
      seeing that | visto que
      now that | ahora que
      in that | en el sentido de que
      on the grounds that | basándose en que
      whereupon | tras lo cual
      save that | salvo que
      to the extent that | hasta el punto de que
      dismiss | despedir / desestimar
      offend | ofender
    `),
    practice: [
      mc('She whispered ___ anyone should hear.', ['lest', 'unless', 'in case of', 'despite']),
      mc("___ you're here, why don't you stay for dinner?", ['Seeing that', 'Lest', 'In that', 'Whereupon']),
      mc('We hurried to the cinema, ___ that it was closed.', ['only to find', 'only find', 'only for finding', 'only found']),
      mc("He didn't complain for fear ___ losing his job.", ['of', 'that', 'to', 'for']),
      fill('___ that the kids have grown up, we have more free time.', 'Now'),
      fill('The proposal is weak ___ that it lacks evidence. (en el sentido de que)', 'in'),
      fill('He was fired on the ___ that he had stolen money.', 'grounds'),
      match([
        ['lest', 'para que no'],
        ['whereupon', 'tras lo cual'],
        ['save that', 'salvo que'],
        ['inasmuch as', 'en la medida en que'],
      ]),
      order('Now that I have finished my exams, I can relax.', 'Ahora que terminé mis exámenes, puedo relajarme.'),
      listen('She left early so as not to miss the last bus.'),
    ],
    exam: [
      mc('Elige la correcta:', ['He took notes lest he should forget.', 'He took notes lest he forgot not.', "He took notes lest he doesn't forget.", 'He took notes lest of forgetting.']),
      mc('The judge criticised him, ___ he stormed out of the court.', ['whereupon', 'lest', 'seeing that', 'save']),
      mc('I agree with you ___ that we need change, but not on how.', ['in', 'on', 'for', 'at']),
      mc('She studied for months, ___ fail the exam by one point.', ['only to', 'only for', 'so as to', 'lest to']),
      mc("I know nothing about him ___ that he's from Chile.", ['save', 'lest', 'whereupon', 'unless']),
      fill('They kept quiet for fear ___ upsetting her.', 'of'),
      fill('___ as you\'re going to the shop, could you buy milk? (Seeing)', 'Seeing'),
      fill("The case was ___ due to lack of evidence. (desestimado)", 'dismissed'),
      fill('He spoke slowly ___ he be misunderstood. (para que no)', 'lest'),
      match([
        ['for fear of', 'por miedo a'],
        ['on the grounds that', 'basándose en que'],
        ['to the extent that', 'hasta el punto de que'],
        ['offend', 'ofender'],
      ]),
      order('He ran to the airport only to find the flight had left.', 'Corrió al aeropuerto solo para descubrir que el vuelo había salido.'),
      listen('Seeing that it is raining, we will stay inside.'),
    ],
  },
  {
    id: 'c2-idioms',
    level: 'C2',
    title: 'Advanced idiomatic language',
    titleEs: 'Lenguaje idiomático avanzado',
    category: 'vocabulary',
    summary: 'a far cry from, by the skin of your teeth, a moot point, to add insult to injury',
    goal: 'Comprender y usar modismos sofisticados como un hablante culto.',
    lesson: [
      {
        title: 'Modismos de nivel experto',
        table: {
          head: ['Modismo', 'Significado'],
          rows: [
            ['a far cry from', 'muy distinto de'],
            ['by the skin of your teeth', 'por los pelos'],
            ['a moot point', 'un punto discutible / irrelevante'],
            ['to add insult to injury', 'para colmo de males'],
            ['the elephant in the room', 'el tema que nadie quiere tocar'],
            ['a double-edged sword', 'un arma de doble filo'],
            ['to have a chip on your shoulder', 'estar resentido'],
            ['to bury the hatchet', 'hacer las paces'],
            ['a red herring', 'una pista falsa / distracción'],
            ['to take something with a pinch of salt', 'tomar algo con reservas'],
            ['to be on thin ice', 'estar en una situación delicada'],
            ['to beat around the bush', 'andarse por las ramas'],
          ],
        },
      },
      {
        title: 'Binomios fijos',
        body: 'Pares de palabras con orden fijo: *peace and quiet, by and large (en general), odds and ends (cosas sueltas), touch and go (incierto), sick and tired, first and foremost, pros and cons, safe and sound, give and take*.',
        tip: 'El orden no se cambia: *quiet and peace* ✗.',
      },
      {
        title: 'En contexto',
        examples: [
          ex("Stop beating around the bush and tell me what happened.", 'Deja de andarte por las ramas y dime qué pasó.'),
          ex('Social media is a double-edged sword.', 'Las redes sociales son un arma de doble filo.'),
          ex('By and large, the project was a success.', 'En general, el proyecto fue un éxito.'),
        ],
      },
    ],
    vocab: vocab(`
      a far cry from | muy distinto de
      by the skin of your teeth | por los pelos
      a moot point | punto discutible
      add insult to injury | para colmo
      the elephant in the room | el tema incómodo
      a double-edged sword | arma de doble filo
      bury the hatchet | hacer las paces
      a red herring | pista falsa
      a pinch of salt | con reservas
      on thin ice | en terreno delicado
      beat around the bush | andarse por las ramas
      by and large | en general
      touch and go | incierto
      safe and sound | sano y salvo
    `),
    practice: [
      mc('He passed the exam by the skin of his ___.', ['teeth', 'nose', 'hands', 'eyes']),
      mc("This hotel is a far ___ from the luxury we expected.", ['cry', 'shout', 'way', 'call']),
      mc("Stop beating around the ___. What do you want?", ['bush', 'tree', 'house', 'garden']),
      mc("Take what he says with a pinch of ___. He exaggerates.", ['salt', 'sugar', 'pepper', 'spice']),
      fill("After years of fighting, the brothers finally buried the ___.", 'hatchet'),
      fill("Nobody mentioned his drinking problem. It was the ___ in the room.", 'elephant'),
      fill("We arrived home safe and ___.", 'sound'),
      match([
        ['a red herring', 'una pista falsa'],
        ['a moot point', 'un punto discutible'],
        ['on thin ice', 'en terreno delicado'],
        ['by and large', 'en general'],
      ]),
      order('Technology can be a double-edged sword.', 'La tecnología puede ser un arma de doble filo.'),
      listen("I'm sick and tired of your excuses."),
    ],
    exam: [
      mc('I lost my job, and to add insult to ___, my car broke down.', ['injury', 'pain', 'damage', 'wound']),
      mc('The detective realised the clue was a red ___.', ['herring', 'fish', 'salmon', 'flag']),
      mc("After being late three times, you're on thin ___.", ['ice', 'water', 'ground', 'glass']),
      mc('Elige el binomio correcto:', ['pros and cons', 'cons and pros', 'pro and con things', 'pros or cons']),
      mc('It was ___ and go whether the surgery would work.', ['touch', 'hit', 'stop', 'come']),
      fill('He has a ___ on his shoulder because he never went to university.', 'chip'),
      fill('First and ___, I want to thank my family.', 'foremost'),
      fill('Whether he meant it or not is a ___ point now. It happened.', 'moot'),
      fill("I found some odds and ___ in the drawer.", 'ends'),
      match([
        ['a far cry from', 'muy distinto de'],
        ['bury the hatchet', 'hacer las paces'],
        ['touch and go', 'incierto'],
        ['give and take', 'toma y daca / concesiones mutuas'],
      ]),
      order('By and large, the reviews have been positive.', 'En general, las reseñas han sido positivas.'),
      listen('She won the race by the skin of her teeth.'),
    ],
  },
  {
    id: 'c2-phrasal-verbs',
    level: 'C2',
    title: 'Phrasal verbs in formal and abstract contexts',
    titleEs: 'Phrasal verbs en contextos formales y abstractos',
    category: 'vocabulary',
    summary: 'stem from, hinge on, gloss over, pore over, fob off, bear out, play down',
    goal: 'Entender phrasal verbs que aparecen en prensa, ensayos y debates.',
    lesson: [
      {
        title: 'Phrasal verbs de análisis y argumentación',
        table: {
          head: ['Phrasal verb', 'Significado', 'Ejemplo'],
          rows: [
            ['stem from', 'derivar de, tener su origen en', 'The problem **stems from** a lack of funding.'],
            ['hinge on', 'depender de (crucialmente)', 'Everything **hinges on** the vote.'],
            ['gloss over', 'pasar por alto (a propósito)', 'The report **glosses over** the risks.'],
            ['bear out', 'confirmar', 'The data **bears out** our theory.'],
            ['play down', 'restar importancia', 'The minister **played down** the crisis.'],
            ['play up', 'exagerar, resaltar', 'The media **played up** the scandal.'],
            ['pore over', 'examinar detenidamente', 'She **pored over** the documents.'],
            ['fob off', 'quitarse de encima con excusas', "Don't let them **fob you off** with excuses."],
            ['churn out', 'producir en masa (sin calidad)', 'They **churn out** cheap novels.'],
            ['shy away from', 'evitar (por miedo)', "Don't **shy away from** difficult questions."],
            ['factor in', 'tener en cuenta', '**Factor in** the cost of travel.'],
            ['weigh up', 'sopesar', '**Weigh up** the pros and cons.'],
          ],
        },
        tip: 'En escritura muy formal se prefieren verbos de una palabra (*originate, depend, confirm*), pero estos phrasal verbs son comunes en prensa de calidad.',
      },
      {
        title: 'Equivalentes formales de una palabra',
        table: {
          head: ['Phrasal verb', 'Verbo formal'],
          rows: [
            ['stem from', 'originate in / derive from'],
            ['hinge on', 'depend on'],
            ['bear out', 'confirm / corroborate'],
            ['play down', 'minimise / downplay'],
            ['pore over', 'scrutinise'],
            ['weigh up', 'assess / evaluate'],
          ],
        },
        points: [
          'Algunos son separables: *play the crisis down*, *fob someone off*, *weigh the options up*.',
          'Otros no se separan: *stem from*, *hinge on*, *pore over*, *shy away from*.',
        ],
      },
    ],
    vocab: vocab(`
      stem from | derivar de
      hinge on | depender de
      gloss over | pasar por alto
      bear out | confirmar
      play down | restar importancia
      play up | exagerar
      pore over | examinar detenidamente
      fob off | despachar con excusas
      churn out | producir en masa
      shy away from | rehuir
      factor in | tener en cuenta
      weigh up | sopesar
      boil down to | reducirse a
      single out | señalar / destacar
    `),
    practice: [
      mc('Many of his problems ___ from his childhood.', ['stem', 'hinge', 'bear', 'play']),
      mc('The success of the plan ___ on public support.', ['hinges', 'stems', 'bears', 'pores']),
      mc("The government tried to ___ down the seriousness of the situation.", ['play', 'gloss', 'weigh', 'bear']),
      mc('She spent hours ___ over the contract.', ['poring', 'pouring', 'playing', 'bearing']),
      fill('The results ___ out our hypothesis.', ['bear', 'bore']),
      fill("Don't ___ away from difficult decisions.", 'shy'),
      fill('Before you decide, ___ up the advantages and disadvantages.', 'weigh'),
      match([
        ['gloss over', 'pasar por alto'],
        ['churn out', 'producir en masa'],
        ['factor in', 'tener en cuenta'],
        ['single out', 'señalar'],
      ]),
      order('It all boils down to a question of money.', 'Todo se reduce a una cuestión de dinero.'),
      listen("The company tried to fob us off with a voucher."),
    ],
    exam: [
      mc('The report ___ over the most serious problems.', ['glosses', 'pores', 'hinges', 'stems']),
      mc('The newspaper ___ up the story to sell more copies.', ['played', 'bore', 'weighed', 'fobbed']),
      mc('Elige el sinónimo formal de "stem from":', ['originate from', 'depend on', 'confirm', 'ignore']),
      mc('That factory ___ out thousands of cheap products every day.', ['churns', 'bears', 'plays', 'shies']),
      mc('In the end, it ___ down to trust.', ['boils', 'stems', 'pores', 'factors']),
      fill('The teacher singled him ___ for praise.', 'out'),
      fill('You must factor ___ the cost of insurance.', 'in'),
      fill("I won't be fobbed ___ with another excuse!", 'off'),
      fill('The outcome ___ on the judge\'s decision. (depende)', 'hinges'),
      match([
        ['bear out', 'confirmar'],
        ['play down', 'restar importancia'],
        ['weigh up', 'sopesar'],
        ['pore over', 'examinar detenidamente'],
      ]),
      order('The evidence does not bear out his claims.', 'La evidencia no confirma sus afirmaciones.'),
      listen('Many conflicts stem from simple misunderstandings.'),
    ],
  },
  {
    id: 'c2-near-synonyms',
    level: 'C2',
    title: 'Near-synonyms and shades of meaning',
    titleEs: 'Casi sinónimos y matices de significado',
    category: 'vocabulary',
    summary: 'stubborn vs determined, slim vs skinny, glance vs stare, famous vs notorious',
    goal: 'Elegir la palabra exacta según la connotación.',
    lesson: [
      {
        title: 'Connotación positiva, neutra o negativa',
        table: {
          head: ['Positiva', 'Neutra', 'Negativa'],
          rows: [
            ['slim / slender', 'thin', 'skinny / scrawny'],
            ['determined', 'firm', 'stubborn / pig-headed'],
            ['thrifty / economical', 'careful with money', 'stingy / tight-fisted'],
            ['confident', 'self-assured', 'arrogant / cocky'],
            ['curious', 'inquisitive', 'nosy'],
            ['famous / renowned', 'well-known', 'notorious (por algo malo)'],
          ],
        },
      },
      {
        title: 'Verbos de mirar, hablar y moverse',
        points: [
          '**Mirar**: *glance* (ojear rápido), *stare* (mirar fijamente), *glare* (mirar con enojo), *gaze* (contemplar), *peer* (mirar con dificultad), *glimpse* (ver de reojo).',
          '**Hablar**: *mutter* (murmurar quejándose), *whisper* (susurrar), *stammer* (tartamudear), *yell* (gritar), *mumble* (balbucear).',
          '**Andar**: *stroll* (pasear), *stride* (dar zancadas), *limp* (cojear), *tiptoe* (andar de puntillas), *stagger* (tambalearse).',
        ],
        tip: '*notorious* NO significa "notorio" en el sentido de "evidente": significa **famoso por algo malo**: *a notorious criminal*.',
      },
      {
        title: 'Otros pares engañosos',
        points: ['*economic* (de la economía) vs *economical* (que ahorra)', '*historic* (histórico, importante) vs *historical* (relacionado con la historia)', '*sensible* (sensato) vs *sensitive* (sensible)', '*affect* (verbo: afectar) vs *effect* (sustantivo: efecto)'],
      },
    ],
    vocab: vocab(`
      stubborn | terco
      determined | decidido
      stingy | tacaño
      thrifty | ahorrativo
      nosy | metiche
      notorious | de mala fama
      renowned | reconocido
      glance | echar un vistazo
      stare | mirar fijamente
      glare | fulminar con la mirada
      whisper | susurrar
      mutter | murmurar
      stroll | pasear
      limp | cojear
      sensible | sensato
    `),
    practice: [
      mc('She ___ at her watch and left quickly.', ['glanced', 'stared', 'gazed', 'glared']),
      mc("Don't be so ___! It's none of your business.", ['nosy', 'curious', 'inquisitive', 'thrifty']),
      mc('He is ___ for his violent temper.', ['notorious', 'renowned', 'famous', 'celebrated']),
      mc("He never pays for anything. He's so ___.", ['stingy', 'thrifty', 'economical', 'generous']),
      fill('We ___ along the beach at sunset. (paseamos)', 'strolled'),
      fill("That's a very ___ decision. Well done. (sensata)", 'sensible'),
      fill('The new law will ___ thousands of people. (afectar)', 'affect'),
      match([
        ['whisper', 'susurrar'],
        ['mutter', 'murmurar quejándose'],
        ['stammer', 'tartamudear'],
        ['yell', 'gritar'],
      ]),
      order('She glared at him without saying a word.', 'Lo fulminó con la mirada sin decir palabra.'),
      listen('He limped off the pitch after the injury.'),
    ],
    exam: [
      mc('Elige la palabra con connotación positiva:', ['slender', 'skinny', 'scrawny', 'bony']),
      mc('She ___ out of the window, lost in thought.', ['gazed', 'glared', 'glanced quickly', 'peered angrily']),
      mc("It was a ___ moment when man landed on the moon.", ['historic', 'historical', 'history', 'historian']),
      mc('A small car is more ___ to run.', ['economical', 'economic', 'economy', 'economist']),
      mc("He's not stubborn, he's ___. He never gives up on his goals.", ['determined', 'pig-headed', 'arrogant', 'cocky']),
      fill('The professor is ___ for her research on climate. (reconocida)', 'renowned'),
      fill("She ___ into the room so she wouldn't wake anyone. (de puntillas)", 'tiptoed'),
      fill('I only caught a ___ of the singer before she left. (vistazo fugaz)', 'glimpse'),
      fill("Being ___ with money isn't the same as being stingy. (ahorrativo)", 'thrifty'),
      match([
        ['stare', 'mirar fijamente'],
        ['stroll', 'pasear'],
        ['stagger', 'tambalearse'],
        ['stubborn', 'terco'],
      ]),
      order('He muttered something under his breath and left.', 'Murmuró algo entre dientes y se fue.'),
      listen('The notorious gangster was finally arrested.'),
    ],
  },
];
