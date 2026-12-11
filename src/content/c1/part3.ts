import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part3: Unit[] = [
  {
    id: 'c1-nominalisation',
    level: 'C1',
    title: 'Nominalisation and academic style',
    titleEs: 'Nominalización y estilo académico',
    category: 'skills',
    summary: 'They decided → The decision was made; prices increased → an increase in prices',
    goal: 'Escribir con el estilo compacto y objetivo de textos académicos y profesionales.',
    lesson: [
      {
        title: '¿Qué es la nominalización?',
        body: 'Convertir verbos y adjetivos en **sustantivos** para que el texto sea más formal, objetivo y denso en información.',
        table: {
          head: ['Estilo hablado', 'Estilo académico'],
          rows: [
            ['Prices **increased** sharply.', 'There was a sharp **increase** in prices.'],
            ['The company **failed** because it **managed** badly.', 'The **failure** of the company was due to poor **management**.'],
            ['We **analysed** the data and **discovered** that…', '**Analysis** of the data led to the **discovery** that…'],
            ['People are **aware** that…', 'There is a growing **awareness** that…'],
          ],
        },
      },
      {
        title: 'Rasgos del estilo académico',
        points: [
          'Impersonal: evita *I / you*. Usa *It is argued that…, There is evidence that…*',
          'Verbos precisos en lugar de phrasal verbs: *investigate* (no *look into*), *eliminate* (no *get rid of*), *increase* (no *go up*).',
          'Sustantivos + preposición: *an increase **in**, a decline **in**, the cause **of**, a solution **to**, an effect **on***.',
          'Grupos nominales largos: *the rapid growth of online shopping among young consumers*.',
        ],
        tip: 'No abuses: demasiada nominalización hace el texto pesado. Busca equilibrio.',
      },
    ],
    vocab: vocab(`
      increase in | aumento de
      decline in | disminución de
      growth | crecimiento
      failure | fracaso
      management | gestión / administración
      analysis | análisis
      awareness | conciencia
      evidence | evidencia
      investigate | investigar
      eliminate | eliminar
      significant | significativo
      consequence | consecuencia
      approach | enfoque
      implementation | implementación
    `),
    practice: [
      mc('Sustantivo de "decide":', ['decision', 'decidement', 'decisiveness', 'deciding']),
      mc('There has been a sharp ___ in unemployment.', ['increase', 'increasing', 'increased', 'increasement']),
      mc('Versión académica de "look into":', ['investigate', 'look at', 'search around', 'check out']),
      mc('The ___ of the new system took two years.', ['implementation', 'implement', 'implementing', 'implemented']),
      fill('There is a growing ___ of environmental problems. (aware)', 'awareness'),
      fill('The ___ of the project was caused by a lack of money. (fail)', 'failure'),
      fill('We need a solution ___ this problem.', 'to'),
      match([
        ['grow', 'growth'],
        ['analyse', 'analysis'],
        ['manage', 'management'],
        ['discover', 'discovery'],
        ['able', 'ability'],
      ]),
      order('There has been a significant decline in sales.', 'Ha habido una disminución significativa en las ventas.'),
      listen('The evidence suggests that the approach was successful.'),
    ],
    exam: [
      mc('Elige la versión nominalizada de "The population grew rapidly":', ['There was rapid growth in the population.', 'The population was growing rapidly.', 'Rapidly, the population grew.', 'The population has grown rapid.']),
      mc('Versión formal de "get rid of":', ['eliminate', 'throw', 'take out', 'put away']),
      mc('Climate change has a serious effect ___ agriculture.', ['on', 'in', 'to', 'at']),
      mc('Elige la frase más académica:', ['It is widely believed that exercise reduces stress.', 'I think exercise is good for stress.', 'You know, exercise helps a lot with stress.', 'Exercise is great for stress, right?']),
      mc('Sustantivo de "explain":', ['explanation', 'explainment', 'explaining', 'explication']),
      fill('There was a ___ in the number of tourists last year. (disminución)', 'decline'),
      fill('This ___ (approach) has been used in many countries.', 'approach'),
      fill('The results show a ___ (significant) difference.', 'significant'),
      fill('There is no ___ that the drug is dangerous. (prove → sustantivo)', ['proof', 'evidence']),
      match([
        ['go up', 'increase'],
        ['look into', 'investigate'],
        ['find out', 'discover'],
        ['set up', 'establish'],
      ]),
      order('The analysis of the data revealed several problems.', 'El análisis de los datos reveló varios problemas.'),
      listen('The main cause of the problem was poor management.'),
    ],
  },
  {
    id: 'c1-hedging',
    level: 'C1',
    title: 'Hedging and softening language',
    titleEs: 'Lenguaje atenuado (hedging)',
    category: 'skills',
    summary: 'It would seem that…, tend to, to some extent, arguably, I was wondering if…',
    goal: 'Expresar opiniones con cautela y ser diplomático.',
    lesson: [
      {
        title: '¿Por qué atenuar?',
        body: 'En contextos académicos y profesionales es mejor no sonar absoluto. Atenuar (*hedging*) muestra prudencia y cortesía.',
        table: {
          head: ['Directo', 'Atenuado'],
          rows: [
            ['This is wrong.', 'This **may not be entirely** accurate.'],
            ['Students are lazy.', 'Some students **tend to** be less motivated.'],
            ['It causes cancer.', 'It **appears to** be linked to cancer.'],
            ['Your idea is bad.', "I'm **not sure** that's **the best** approach."],
            ['Send it now.', '**Would you mind** sending it **when you get a chance**?'],
          ],
        },
      },
      {
        title: 'Recursos de atenuación',
        points: [
          'Verbos: *seem, appear, tend to, suggest, indicate*',
          'Modales: *may, might, could, would*',
          'Adverbios: *possibly, probably, arguably, apparently, relatively, somewhat, largely*',
          'Expresiones: *to some extent, in some cases, it could be argued that, there is some evidence that*',
          'Impersonal: *It would seem that…, It is thought that…*',
        ],
      },
      {
        title: 'Diplomacia en el trabajo',
        examples: [
          ex('I was wondering if you could help me.', 'Me preguntaba si podrías ayudarme.'),
          ex("I'm afraid we won't be able to meet the deadline.", 'Me temo que no podremos cumplir con la fecha límite.'),
          ex('It might be worth considering another option.', 'Valdría la pena considerar otra opción.'),
          ex("With respect, I see things slightly differently.", 'Con todo respeto, veo las cosas un poco diferente.'),
        ],
        tip: 'Los pasados (*I was wondering, I wanted to ask*) suenan más suaves que los presentes.',
      },
    ],
    vocab: vocab(`
      hedge | atenuar
      tend to | tender a
      appear to | parecer
      arguably | posiblemente / se podría decir
      apparently | aparentemente
      relatively | relativamente
      somewhat | un tanto
      largely | en gran parte
      to some extent | hasta cierto punto
      diplomatic | diplomático
      tactful | con tacto
      accurate | preciso
      worth considering | valer la pena considerar
    `),
    practice: [
      mc('Elige la frase más atenuada:', ['It would seem that the plan has some weaknesses.', 'The plan is bad.', 'The plan is terrible and will fail.', 'Everybody knows the plan is wrong.']),
      mc('Young people ___ to spend more time online.', ['tend', 'seem tend', 'are tending', 'tends']),
      mc("I'm ___ we can't accept your offer.", ['afraid', 'sorry that not', 'fear', 'scary']),
      mc('This is ___ the best film of the decade. (se podría decir)', ['arguably', 'arguing', 'argued', 'argue']),
      fill('To some ___, I agree with you.', 'extent'),
      fill('The results ___ to show a link between sleep and memory. (parecen)', ['appear', 'seem']),
      fill('I was ___ if you could send me the report.', 'wondering'),
      match([
        ['somewhat', 'un tanto'],
        ['largely', 'en gran parte'],
        ['apparently', 'aparentemente'],
        ['relatively', 'relativamente'],
      ]),
      order('It might be worth looking at other options.', 'Valdría la pena ver otras opciones.'),
      listen("I'm not entirely sure that's the right decision."),
    ],
    exam: [
      mc('Elige la versión más diplomática de "You\'re wrong":', ["I'm not sure I completely agree.", "You're totally wrong.", 'That is stupid.', 'No. Wrong.']),
      mc('There is ___ evidence that the treatment works. (some / alguna)', ['some', 'any', 'none', 'no']),
      mc('Elige la frase académica:', ['These results may indicate a problem.', 'These results prove everything.', 'This is 100% a problem.', 'Obviously, everyone sees the problem.']),
      mc('The project was ___ successful, despite a few problems. (en gran parte)', ['largely', 'large', 'larger', 'largest']),
      mc("___ you mind waiting a few minutes?", ['Would', 'Will', 'Do you', 'Are']),
      fill('It could be ___ that technology isolates people. (argumentado)', 'argued'),
      fill('The price is ___ high compared to others. (un tanto)', 'somewhat'),
      fill('Please be ___ when you speak to the client. (con tacto)', 'tactful'),
      fill("The information isn't entirely ___. (preciso)", 'accurate'),
      match([
        ['hedge', 'atenuar'],
        ['tend to', 'tender a'],
        ['arguably', 'se podría decir'],
        ['diplomatic', 'diplomático'],
      ]),
      order('I was wondering whether we could change the date.', 'Me preguntaba si podríamos cambiar la fecha.'),
      listen('There appears to be a slight problem with the order.'),
    ],
  },
  {
    id: 'c1-advanced-collocations',
    level: 'C1',
    title: 'Advanced collocations',
    titleEs: 'Colocaciones avanzadas',
    category: 'vocabulary',
    summary: 'bitterly disappointed, highly unlikely, deeply concerned, heavy traffic, strong coffee',
    goal: 'Sonar natural combinando adverbios, adjetivos, verbos y sustantivos correctos.',
    lesson: [
      {
        title: 'Adverbio + adjetivo',
        table: {
          head: ['Adverbio', 'Combina con'],
          rows: [
            ['highly', 'unlikely, recommended, successful, qualified, competitive'],
            ['deeply', 'concerned, moved, rooted, offended, religious'],
            ['bitterly', 'disappointed, cold, opposed'],
            ['fully', 'aware, booked, equipped, recovered'],
            ['painfully', 'slow, obvious, shy'],
            ['widely', 'available, used, believed, recognised'],
            ['strongly', 'recommend, believe, oppose, disagree'],
          ],
        },
      },
      {
        title: 'Adjetivo + sustantivo',
        points: [
          '*heavy* traffic / rain / smoker · *strong* coffee / wind / accent · *high* price / standards / hopes',
          '*bright* future / idea · *broad* range / smile · *close* friend / relationship · *serious* injury / doubt',
          '*fierce* competition · *vast* majority · *narrow* escape · *sharp* rise',
        ],
        tip: 'En español decimos "lluvia fuerte" pero en inglés es ***heavy** rain*, no *strong rain*. Y "café cargado" es ***strong** coffee*.',
      },
      {
        title: 'Verbo + sustantivo',
        points: ['*raise* awareness / a question / money · *meet* a deadline / demand · *reach* an agreement / a conclusion · *pose* a threat / a question · *draw* a conclusion / attention · *bear* in mind'],
      },
    ],
    vocab: vocab(`
      bitterly disappointed | profundamente decepcionado
      highly unlikely | muy poco probable
      deeply concerned | profundamente preocupado
      fully aware | plenamente consciente
      widely available | ampliamente disponible
      heavy rain | lluvia fuerte
      fierce competition | competencia feroz
      vast majority | gran mayoría
      narrow escape | salvarse por poco
      raise awareness | concientizar
      meet a deadline | cumplir un plazo
      reach an agreement | llegar a un acuerdo
      pose a threat | representar una amenaza
      bear in mind | tener en cuenta
    `),
    practice: [
      mc("It's ___ unlikely that he'll arrive on time.", ['highly', 'deeply', 'bitterly', 'heavily']),
      mc('We were ___ disappointed with the result.', ['bitterly', 'highly', 'widely', 'fully']),
      mc("Driving in ___ rain is dangerous.", ['heavy', 'strong', 'big', 'hard']),
      mc('The two sides finally ___ an agreement.', ['reached', 'arrived', 'got to an', 'made to']),
      fill("I'm fully ___ of the risks. (consciente)", 'aware'),
      fill('We must ___ the deadline. (cumplir)', 'meet'),
      fill('The vast ___ of people support the plan.', 'majority'),
      match([
        ['heavy', 'traffic'],
        ['strong', 'coffee'],
        ['fierce', 'competition'],
        ['narrow', 'escape'],
        ['broad', 'smile'],
      ]),
      order('This campaign aims to raise awareness of the problem.', 'Esta campaña busca concientizar sobre el problema.'),
      listen('The hotel was fully booked, so we went elsewhere.'),
    ],
    exam: [
      mc('Elige la colocación correcta:', ['strong coffee', 'heavy coffee', 'powerful coffee', 'thick coffee']),
      mc('She was ___ moved by the speech.', ['deeply', 'highly', 'bitterly', 'widely']),
      mc('Pollution ___ a serious threat to wildlife.', ['poses', 'makes', 'does', 'gives']),
      mc('This book is ___ recommended by teachers.', ['highly', 'deeply', 'bitterly', 'painfully']),
      mc('Please ___ in mind that the office closes at 5.', ['bear', 'keep on', 'hold', 'take']),
      fill("It was ___ cold, so we stayed inside. (muchísimo frío)", 'bitterly'),
      fill('This software is ___ used in schools. (ampliamente)', 'widely'),
      fill('We can ___ the conclusion that the plan worked. (sacar)', 'draw'),
      fill('There was a ___ rise in prices last month. (brusco)', 'sharp'),
      match([
        ['deeply concerned', 'profundamente preocupado'],
        ['highly qualified', 'altamente calificado'],
        ['painfully slow', 'desesperadamente lento'],
        ['fully recovered', 'totalmente recuperado'],
      ]),
      order('I strongly recommend that you read this report.', 'Te recomiendo encarecidamente que leas este informe.'),
      listen('The company faces fierce competition from abroad.'),
    ],
  },
];
