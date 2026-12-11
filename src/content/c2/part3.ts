import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part3: Unit[] = [
  {
    id: 'c2-register-style',
    level: 'C2',
    title: 'Register, tone and euphemism',
    titleEs: 'Registro, tono y eufemismos',
    category: 'skills',
    summary: 'formal vs colloquial vs slang; euphemisms: pass away, let go, between jobs',
    goal: 'Ajustar el tono con precisión y reconocer lo que se dice sin decirlo.',
    lesson: [
      {
        title: 'Escala de registro',
        table: {
          head: ['Muy formal', 'Neutro', 'Coloquial / slang'],
          rows: [
            ['commence', 'start', 'kick off'],
            ['reside', 'live', 'hang out / crash'],
            ['purchase', 'buy', 'grab / pick up'],
            ['inebriated', 'drunk', 'wasted / hammered'],
            ['remuneration', 'pay', 'dosh / cash'],
            ['depart', 'leave', 'head off / split'],
            ['I regret to inform you', "I'm sorry to tell you", 'Bad news, mate…'],
          ],
        },
        tip: 'Un error de registro puede sonar grosero o ridículo. *Commence* en una charla con amigos suena pomposo; *hammered* en un informe, impropio.',
      },
      {
        title: 'Eufemismos',
        body: 'Palabras suaves para temas delicados.',
        table: {
          head: ['Eufemismo', 'Significado directo'],
          rows: [
            ['pass away', 'die'],
            ['let go / made redundant', 'fired'],
            ['between jobs', 'unemployed'],
            ['economical with the truth', 'lying'],
            ['senior citizens', 'old people'],
            ['collateral damage', 'civilian deaths'],
            ['downsizing', 'cutting jobs'],
            ['pre-owned', 'second-hand'],
          ],
        },
      },
      {
        title: 'Tono',
        points: [
          '*Understatement* (atenuación británica): *It\'s a bit chilly* (= hace muchísimo frío). *Not bad at all* (= excelente).',
          '*Sarcasm*: *Oh great, another meeting.*',
          '*Tentative* vs *assertive*: *I\'m inclined to think…* vs *I firmly believe…*',
        ],
      },
    ],
    vocab: vocab(`
      register | registro
      tone | tono
      euphemism | eufemismo
      colloquial | coloquial
      slang | jerga
      commence | comenzar (formal)
      reside | residir
      purchase | adquirir
      pass away | fallecer
      be let go | ser despedido
      made redundant | despedido por recorte
      understatement | atenuación
      pompous | pomposo
      sarcastic | sarcástico
    `),
    practice: [
      mc('Versión formal de "start":', ['commence', 'kick off', 'get going', 'begin up']),
      mc('Eufemismo de "die":', ['pass away', 'pass out', 'pass by', 'pass over']),
      mc('"He was economical with the truth" means:', ['He lied.', 'He was cheap.', 'He saved money.', 'He told the whole truth.']),
      mc('Versión coloquial de "purchase":', ['grab', 'acquire', 'procure', 'obtain']),
      fill('After 20 years, she was made ___ when the factory closed.', 'redundant'),
      fill("I'm currently ___ jobs. (eufemismo de desempleado)", 'between'),
      fill('Saying "It\'s a bit warm" in 45°C is an ___. (atenuación)', 'understatement'),
      match([
        ['reside', 'live'],
        ['depart', 'leave'],
        ['remuneration', 'pay'],
        ['commence', 'start'],
      ]),
      order('We regret to inform you that your application was unsuccessful.', 'Lamentamos informarle que su solicitud no fue aceptada.'),
      listen('My grandfather passed away last year.'),
    ],
    exam: [
      mc('Elige el registro adecuado para una carta oficial:', ['The ceremony will commence at 10 a.m.', 'The party kicks off at 10.', "We're starting at 10-ish.", 'Things get going around 10.']),
      mc('"Downsizing" is a euphemism for:', ['cutting jobs', 'moving offices', 'selling products', 'reducing prices']),
      mc('"Oh, fantastic. My car broke down again." The tone is:', ['sarcastic', 'enthusiastic', 'formal', 'neutral']),
      mc('Elige el eufemismo para "second-hand car":', ['pre-owned car', 'old car', 'used-up car', 'broken car']),
      mc('Elige la palabra más formal:', ['inebriated', 'drunk', 'hammered', 'wasted']),
      fill('Using "commence" with friends sounds rather ___. (pomposo)', 'pompous'),
      fill("Applicants must ___ in the country for at least two years. (residir)", 'reside'),
      fill('He was ___ go after the company merged. (despedido: let)', 'let'),
      fill('Each word has its own ___: formal, neutral or informal.', 'register'),
      match([
        ['slang', 'jerga'],
        ['euphemism', 'eufemismo'],
        ['colloquial', 'coloquial'],
        ['senior citizens', 'personas mayores'],
      ]),
      order('The flight will depart from gate twelve.', 'El vuelo saldrá de la puerta doce.'),
      listen('Not bad at all. In fact, it was brilliant.'),
    ],
  },
  {
    id: 'c2-figurative-language',
    level: 'C2',
    title: 'Figurative language, metaphor and proverbs',
    titleEs: 'Lenguaje figurado, metáforas y refranes',
    category: 'vocabulary',
    summary: 'conceptual metaphors (time is money, ideas are food), similes, proverbs',
    goal: 'Interpretar y producir lenguaje figurado y refranes.',
    lesson: [
      {
        title: 'Metáforas conceptuales',
        body: 'El inglés organiza ideas abstractas mediante metáforas sistemáticas.',
        table: {
          head: ['Metáfora', 'Ejemplos'],
          rows: [
            ['TIME IS MONEY', 'spend / waste / save / invest time; running out of time'],
            ['IDEAS ARE FOOD', 'food for thought, half-baked idea, digest information, swallow a story'],
            ['ARGUMENT IS WAR', 'attack a position, defend a claim, shoot down an idea, win an argument'],
            ['LIFE IS A JOURNEY', 'at a crossroads, a dead end, on the right track, go off the rails'],
            ['EMOTIONS ARE TEMPERATURE', 'a warm welcome, a cold reception, heated debate, cool down'],
          ],
        },
      },
      {
        title: 'Símiles (as… as / like)',
        points: ['*as cool as a cucumber* (muy tranquilo)', '*as fit as a fiddle* (en plena forma)', '*as stubborn as a mule*', '*sleep like a log* (dormir como un tronco)', '*like a fish out of water* (como pez fuera del agua)'],
      },
      {
        title: 'Refranes',
        examples: [
          ex("Don't count your chickens before they hatch.", 'No vendas la piel del oso antes de cazarlo.'),
          ex('The early bird catches the worm.', 'Al que madruga, Dios lo ayuda.'),
          ex('When in Rome, do as the Romans do.', 'Donde fueres, haz lo que vieres.'),
          ex("Every cloud has a silver lining.", 'No hay mal que por bien no venga.'),
          ex('Too many cooks spoil the broth.', 'Muchas manos en un plato hacen mucho garabato.'),
          ex("Don't put all your eggs in one basket.", 'No lo apuestes todo a una carta.'),
        ],
      },
    ],
    vocab: vocab(`
      metaphor | metáfora
      simile | símil
      proverb | refrán
      food for thought | algo en qué pensar
      half-baked | a medio cocinar (mal pensado)
      at a crossroads | en una encrucijada
      dead end | callejón sin salida
      heated debate | debate acalorado
      shoot down | echar por tierra
      as cool as a cucumber | muy tranquilo
      sleep like a log | dormir como un tronco
      a fish out of water | pez fuera del agua
      silver lining | lado positivo
    `),
    practice: [
      mc('That documentary gave me food for ___.', ['thought', 'mind', 'brain', 'idea']),
      mc("I was exhausted and slept like a ___.", ['log', 'stone', 'baby log', 'rock']),
      mc('At the party I felt like a fish out of ___.', ['water', 'sea', 'river', 'pond']),
      mc('The early bird catches the ___.', ['worm', 'fish', 'seed', 'fly']),
      fill('Every cloud has a silver ___.', 'lining'),
      fill("Don't put all your eggs in one ___.", 'basket'),
      fill('My career is at a ___. I must decide which way to go.', 'crossroads'),
      match([
        ['half-baked idea', 'idea mal pensada'],
        ['dead end', 'callejón sin salida'],
        ['heated debate', 'debate acalorado'],
        ['shoot down an idea', 'echar por tierra una idea'],
      ]),
      order("Don't count your chickens before they hatch.", 'No vendas la piel del oso antes de cazarlo.'),
      listen('She remained as cool as a cucumber during the interview.'),
    ],
    exam: [
      mc('Which metaphor treats time as money?', ["Don't waste my time.", 'Time flies.', 'Time heals.', 'Time will tell.']),
      mc('"When in Rome, do as the Romans ___."', ['do', 'say', 'eat', 'go']),
      mc('"Too many cooks spoil the broth" means:', ['Too many people involved ruin a project.', 'Cooking is difficult.', 'Restaurants need fewer staff.', 'Soup is hard to make.']),
      mc('He defended his position, but his opponent shot it ___.', ['down', 'up', 'off', 'out']),
      mc('My grandmother is 90 but as fit as a ___.', ['fiddle', 'horse', 'guitar', 'drum']),
      fill("I need time to ___ all this information. (digerir)", 'digest'),
      fill('We received a ___ welcome. Everyone was so kind. (cálida)', 'warm'),
      fill('This line of research is a dead ___. Let\'s try another.', 'end'),
      fill('He is as stubborn as a ___.', 'mule'),
      match([
        ['metaphor', 'metáfora'],
        ['simile', 'símil'],
        ['proverb', 'refrán'],
        ['silver lining', 'lado positivo'],
      ]),
      order('We are running out of time.', 'Se nos está acabando el tiempo.'),
      listen('That idea is a bit half-baked, to be honest.'),
    ],
  },
  {
    id: 'c2-critical-reading',
    level: 'C2',
    title: 'Critical reading: stance, implication and irony',
    titleEs: 'Lectura crítica: postura, implicación e ironía',
    category: 'skills',
    summary: 'imply vs infer, the writer suggests, bias, irony, reading between the lines',
    goal: 'Detectar la postura del autor, lo implícito y los sesgos de un texto.',
    lesson: [
      {
        title: 'Vocabulario del análisis',
        points: [
          '**imply** (insinuar: lo hace el autor) vs **infer** (deducir: lo hace el lector).',
          '**stance / standpoint**: postura · **bias**: sesgo · **tone**: tono · **assumption**: supuesto',
          '**claim** (afirmar sin pruebas) vs **demonstrate / show** (con pruebas)',
          '**read between the lines**: leer entre líneas',
        ],
      },
      {
        title: 'Señales de la postura del autor',
        table: {
          head: ['Señal', 'Ejemplo', 'Lo que revela'],
          rows: [
            ['Adverbios de actitud', '*Surprisingly, Regrettably, Admittedly*', 'emoción o concesión'],
            ['Verbos de reporte', '*X claims / insists / admits / alleges*', 'grado de acuerdo'],
            ['Comillas irónicas', 'the so-called "experts"', 'desconfianza o burla'],
            ['Palabras cargadas', '*regime* vs *government*; *freedom fighter* vs *rebel*', 'sesgo'],
            ['Preguntas retóricas', '*Is this really progress?*', 'crítica implícita'],
          ],
        },
        tip: '*so-called* indica que el autor no cree que el término sea apropiado: *the so-called "miracle cure"*.',
      },
      {
        title: 'Ironía y understatement',
        examples: [
          ex('The new policy has been a resounding success: unemployment has doubled.', 'La nueva política ha sido un éxito rotundo: el desempleo se ha duplicado. (ironía)'),
          ex('Admittedly, the plan has some merits.', 'Hay que admitir que el plan tiene algunos méritos. (concesión)'),
        ],
      },
    ],
    vocab: vocab(`
      imply | insinuar
      infer | inferir / deducir
      stance | postura
      bias | sesgo
      biased | sesgado
      assumption | supuesto
      allege | alegar / afirmar sin pruebas
      so-called | supuesto / mal llamado
      admittedly | hay que admitir que
      irony | ironía
      rhetorical question | pregunta retórica
      read between the lines | leer entre líneas
      loaded word | palabra cargada
      undermine | socavar
    `),
    practice: [
      mc('What can we ___ from the last paragraph?', ['infer', 'imply', 'insinuate', 'allege']),
      mc('The writer ___ that the government is hiding something.', ['implies', 'infers', 'deduces', 'reads']),
      mc('The article is ___. It only presents one side.', ['biased', 'objective', 'balanced', 'neutral']),
      mc('The ___ "experts" were wrong again. (irónico)', ['so-called', 'well-known', 'renowned', 'real']),
      fill('___, the plan has some advantages. (hay que admitir que)', 'Admittedly'),
      fill("You have to read between the ___ to understand what he means.", 'lines'),
      fill("The author's ___ is clearly against the new law. (postura)", 'stance'),
      match([
        ['claim', 'afirmar (sin pruebas)'],
        ['demonstrate', 'demostrar (con pruebas)'],
        ['undermine', 'socavar'],
        ['assumption', 'supuesto'],
      ]),
      order('The writer suggests that the policy has failed.', 'El autor sugiere que la política ha fracasado.'),
      listen('Is this really what we call progress?'),
    ],
    exam: [
      mc('Elige la diferencia correcta:', ['The writer implies; the reader infers.', 'The reader implies; the writer infers.', 'Both mean the same.', 'Infer is only used in maths.']),
      mc('"The minister alleges that…" suggests the writer:', ['does not necessarily accept the claim', 'fully agrees', 'has proof', 'is the minister']),
      mc('"A resounding success: sales fell by 80%." This is an example of:', ['irony', 'hedging', 'nominalisation', 'ellipsis']),
      mc('Using "regime" instead of "government" shows:', ['a negative bias', 'a neutral tone', 'a formal register only', 'a positive opinion']),
      mc('A question asked for effect, not for an answer, is a ___ question.', ['rhetorical', 'tag', 'indirect', 'reported']),
      fill('The study was criticised for its ___ that all users are adults. (supuesto)', 'assumption'),
      fill('These results ___ his argument. (socavan)', 'undermine'),
      fill("The headline uses ___ words to provoke the reader. (cargadas)", 'loaded'),
      fill('A balanced text avoids ___. (sesgo)', 'bias'),
      match([
        ['stance', 'postura'],
        ['irony', 'ironía'],
        ['so-called', 'mal llamado'],
        ['allege', 'alegar'],
      ]),
      order('What can be inferred from the final paragraph?', '¿Qué se puede inferir del último párrafo?'),
      listen('Admittedly, the evidence is not entirely conclusive.'),
    ],
  },
  {
    id: 'c2-rhetoric',
    level: 'C2',
    title: 'Rhetoric and persuasive speaking',
    titleEs: 'Retórica y discurso persuasivo',
    category: 'skills',
    summary: 'rule of three, contrast, repetition, rhetorical questions, signposting a talk',
    goal: 'Hablar en público y persuadir con recursos retóricos.',
    lesson: [
      {
        title: 'Recursos retóricos',
        table: {
          head: ['Recurso', 'Ejemplo'],
          rows: [
            ['Regla de tres (tricolon)', 'We need to be **faster, smarter and stronger**.'],
            ['Contraste (antithesis)', '**Ask not** what your country can do for you; **ask** what you can do for your country.'],
            ['Repetición (anaphora)', '**We will** fight… **we will** never surrender.'],
            ['Pregunta retórica', '**Can we really afford** to do nothing?'],
            ['Inclusión', '**We all** know… **Together, we** can…'],
            ['Anécdota personal', '**When I was twenty, I…**'],
          ],
        },
      },
      {
        title: 'Organizar una presentación (signposting)',
        points: [
          'Inicio: *I\'d like to start by… / Today I\'m going to talk about… / I\'ve divided my talk into three parts.*',
          'Transiciones: *Moving on to… / Let\'s turn now to… / This brings me to my next point.*',
          'Énfasis: *What I want to stress is… / The key point here is…*',
          'Cierre: *To wrap up… / Let me leave you with this thought… / Thank you. I\'m happy to take any questions.*',
        ],
        tip: 'Los oyentes no pueden "volver a leer". Anuncia la estructura, repite las ideas clave y resume al final.',
      },
      {
        title: 'Persuadir con matices',
        examples: [
          ex('There is overwhelming evidence that…', 'Hay pruebas abrumadoras de que…'),
          ex('Let us not forget that…', 'No olvidemos que…'),
          ex('Imagine, for a moment, a world where…', 'Imaginen, por un momento, un mundo donde…'),
        ],
      },
    ],
    vocab: vocab(`
      rhetoric | retórica
      persuade | persuadir
      audience | público
      speech | discurso
      signposting | señalización (del discurso)
      wrap up | concluir
      stress | enfatizar
      anecdote | anécdota
      compelling | convincente
      call to action | llamado a la acción
      deliver a speech | pronunciar un discurso
      engage | captar (la atención)
      convey | transmitir
    `),
    practice: [
      mc("I've divided my talk ___ three parts.", ['into', 'in', 'on', 'by']),
      mc('"___ on to the next point, let\'s look at the costs."', ['Moving', 'Going', 'Turning to', 'Passing']),
      mc('"Faster, cheaper and safer" is an example of:', ['the rule of three', 'irony', 'a euphemism', 'hedging']),
      mc('To ___ up, I want to thank you all.', ['wrap', 'close', 'finish', 'end']),
      fill('Can we really ___ to ignore this problem? (permitirnos)', 'afford'),
      fill("What I want to ___ is the importance of education. (enfatizar)", 'stress'),
      fill('A good speaker knows how to ___ the audience. (captar)', 'engage'),
      match([
        ['rhetoric', 'retórica'],
        ['audience', 'público'],
        ['compelling', 'convincente'],
        ['convey', 'transmitir'],
      ]),
      order('This brings me to my final point.', 'Esto me lleva a mi último punto.'),
      listen("Let me leave you with one final thought."),
    ],
    exam: [
      mc('Elige una pregunta retórica:', ['How much longer can we ignore climate change?', 'What time is it?', 'Where is the toilet?', 'Do you have a pen?']),
      mc("Let's ___ now to the results of the survey.", ['turn', 'move to', 'go on', 'pass']),
      mc('"We will not give up. We will not back down. We will not fail." uses:', ['repetition', 'euphemism', 'understatement', 'ellipsis']),
      mc('At the end of a talk you might say:', ["I'm happy to take any questions.", 'I would like to start by…', 'First of all…', 'My talk has three parts.']),
      mc('A speech that ends by asking people to act includes a call ___ action.', ['to', 'for', 'of', 'at']),
      fill('She ___ a powerful speech at the conference. (pronunció)', 'delivered'),
      fill('Today I\'m going to ___ about renewable energy.', 'talk'),
      fill('His argument was very ___. Everyone agreed. (convincente)', 'compelling'),
      fill('Imagine, for a ___, a world without poverty.', 'moment'),
      match([
        ['signposting', 'señalización del discurso'],
        ['wrap up', 'concluir'],
        ['anecdote', 'anécdota'],
        ['persuade', 'persuadir'],
      ]),
      order('I would like to start by telling you a story.', 'Me gustaría empezar contándoles una historia.'),
      listen('Together, we can build a better future.'),
    ],
  },
];
