/**
 * Grammar formulas shown as colored blocks in the lessons.
 * Each entry belongs to one lesson section, found by the start of its title.
 * Row syntax: `Label: words [role] | words [role:custom label] | …` (see formulaRoles.ts).
 */
import { parseFormula, type Formula } from './formulaRoles';

export interface FormulaGroup {
  /** The start of the lesson section's title. */
  section: string;
  rows: string[];
}

export const FORMULAS: Record<string, FormulaGroup[]> = {
  // ───────────── A1 ─────────────
  'a1-alphabet': [
    {
      section: 'Deletrear',
      rows: [
        'Interrogativa: How [wh] | do [aux] | you [suj] | spell [verbo] | your name? [obj]',
        "Respuesta: It's [suj:It is] | K, E, V, I, N. [comp:letra por letra]",
        'Letra doble: B, E, [comp] | double L. [extra:double + letra]',
      ],
    },
  ],
  'a1-to-be': [
    {
      section: 'To be = ser y estar',
      rows: [
        'Afirmativa: I [suj] | am [be] | a student. [comp]',
        'Afirmativa: She [suj] | is [be] | happy. [comp]',
        'Afirmativa: They [suj] | are [be] | at home. [comp]',
      ],
    },
  ],
  'a1-to-be-questions': [
    { section: 'La negación', rows: ['Negativa: He [suj] | is [be] | not [neg] | tired. [comp]'] },
    {
      section: 'Preguntas: el verbo va primero',
      rows: ['Interrogativa: Are [be] | you [suj] | from Mexico? [comp]'],
    },
    {
      section: 'Preguntas con palabras interrogativas',
      rows: ['Interrogativa: Where [wh] | is [be] | your phone? [suj]'],
    },
  ],
  'a1-have-got': [
    {
      section: 'Have got',
      rows: [
        'Afirmativa: She [suj] | has got [verbo:have / has got] | two brothers. [obj]',
        "Negativa: I [suj] | haven't got [neg:haven't / hasn't got] | a car. [obj]",
        'Interrogativa: Have [aux:have / has] | you [suj] | got [verbo] | a pen? [obj]',
      ],
    },
  ],
  'a1-present-simple': [
    {
      section: 'La forma',
      rows: [
        'Afirmativa: I [suj] | play [verbo] | football. [comp]',
        'Afirmativa: She [suj] | plays [verbo:verbo + -s] | football. [comp]',
      ],
    },
  ],
  'a1-present-simple-questions': [
    {
      section: 'La negación',
      rows: [
        "Negativa: I [suj] | don't [neg] | play [verbo] | football. [comp]",
        "Negativa: He [suj] | doesn't [neg] | like [verbo] | coffee. [comp]",
      ],
    },
    {
      section: 'Preguntas con Do',
      rows: [
        'Interrogativa: Do [aux] | I [suj] | play [verbo] | football? [comp]',
        'Interrogativa: Does [aux] | she [suj] | work [verbo] | here? [comp]',
        'Interrogativa: Where [wh] | do [aux] | you [suj] | live? [verbo]',
      ],
    },
  ],
  'a1-routine': [
    {
      section: 'La posición del adverbio',
      rows: [
        'Afirmativa: I [suj] | always [adv:frecuencia] | get up [verbo] | early. [comp]',
        'Con to be: She [suj] | is [be] | never [adv:frecuencia] | late. [comp]',
      ],
    },
  ],
  'a1-there-is': [
    {
      section: 'There is / There are',
      rows: [
        'Afirmativa: There is [verbo:there is / are] | a bed [obj:cosa] | in my room. [comp]',
        "Negativa: There aren't [neg:there isn't / aren't] | any chairs. [obj:cosa]",
        'Interrogativa: Is there [aux:is / are there] | a bank [obj:cosa] | near here? [comp]',
      ],
    },
  ],
  'a1-can': [
    {
      section: 'Can = poder',
      rows: [
        'Afirmativa: She [suj] | can [modal] | swim. [verbo]',
        "Negativa: I [suj] | can't [neg] | drive [verbo] | a car. [obj]",
        'Interrogativa: Can [modal] | you [suj] | help [verbo] | me? [obj]',
      ],
    },
  ],
  'a1-imperatives': [
    {
      section: 'El imperativo',
      rows: [
        'Afirmativa: Open [verbo] | the door, [obj] | please. [extra:cortesía]',
        "Negativa: Don't [neg] | touch [verbo] | that! [obj]",
      ],
    },
  ],
  'a1-present-continuous': [
    {
      section: 'Forma: be + verbo-ing',
      rows: [
        'Afirmativa: I [suj] | am [be] | reading [ing] | a book. [obj]',
        "Negativa: They [suj] | aren't [neg:be + not] | watching [ing] | TV. [obj]",
        'Interrogativa: Is [be] | she [suj] | sleeping? [ing]',
      ],
    },
  ],
  'a1-likes': [
    {
      section: 'Verbos de gusto + -ing',
      rows: ['Afirmativa: I [suj] | like [verbo] | swimming. [ing]'],
    },
    {
      section: 'Would like',
      rows: [
        "Afirmativa: I'd like [modal:would like] | a coffee. [obj]",
        'Afirmativa: I [suj] | would like [modal] | to travel. [inf:to + verbo]',
        'Interrogativa: Would [modal] | you [suj] | like [verbo] | some tea? [obj]',
      ],
    },
  ],
  'a1-was-were': [
    {
      section: 'Was y were',
      rows: [
        'Afirmativa: I [suj] | was [be:was / were] | at home. [comp]',
        "Negativa: They [suj] | weren't [neg:wasn't / weren't] | late. [comp]",
      ],
    },
    { section: 'Preguntas y respuestas cortas', rows: ['Interrogativa: Were [be] | you [suj] | tired? [comp]'] },
  ],
  'a1-past-simple': [
    {
      section: 'Verbos regulares',
      rows: [
        'Afirmativa: I [suj] | played [verbo:verbo + -ed] | tennis [obj] | yesterday. [time]',
        'Afirmativa: She [suj] | went [verbo:verbo irregular] | to Paris [comp] | last year. [time]',
      ],
    },
  ],
  'a1-time-questions': [
    {
      section: 'Palabras interrogativas',
      rows: ['Interrogativa: What time [wh] | does [aux] | the film [suj] | start? [verbo]'],
    },
  ],

  // ───────────── A2 ─────────────
  'a2-past-simple-questions': [
    {
      section: 'Negación',
      rows: ["Negativa: I [suj] | didn't [neg] | see [verbo:infinitivo] | the film. [obj]"],
    },
    {
      section: 'Preguntas con did',
      rows: [
        'Interrogativa: Did [aux] | you [suj] | call [verbo:infinitivo] | her? [obj]',
        'Interrogativa: Where [wh] | did [aux] | you [suj] | go? [verbo]',
      ],
    },
    {
      section: 'Preguntas sobre el sujeto',
      rows: ['Pregunta de sujeto: Who [wh:who = sujeto] | broke [verbo:pasado] | the window? [obj]'],
    },
  ],
  'a2-past-continuous': [
    {
      section: 'Forma',
      rows: [
        'Afirmativa: I [suj] | was [be:was / were] | cooking [ing] | dinner. [obj]',
        "Negativa: They [suj] | weren't [neg] | listening. [ing]",
        'Interrogativa: Were [be] | you [suj] | sleeping? [ing]',
      ],
    },
    {
      section: 'When y while',
      rows: [
        'Interrumpida: I was reading [comp:acción larga] | when [conj] | the phone rang. [comp:acción corta]',
      ],
    },
  ],
  'a2-could-able-to': [
    {
      section: 'Could / couldn',
      rows: [
        'Afirmativa: She [suj] | could [modal] | read [verbo] | at four. [time]',
        "Negativa: I [suj] | couldn't [neg] | swim. [verbo]",
      ],
    },
    {
      section: 'Be able to',
      rows: ["Futuro: I [suj] | will be able to [modal:will be able to] | come [verbo] | tomorrow. [time]"],
    },
  ],
  'a2-comparatives': [
    {
      section: 'Cómo se forma el comparativo',
      rows: [
        'Corto: My car [suj] | is [be] | faster [adj:adjetivo + -er] | than [conj] | yours. [comp]',
        'Largo: This book [suj] | is [be] | more interesting [adj:more + adjetivo] | than [conj] | the film. [comp]',
      ],
    },
  ],
  'a2-superlatives': [
    {
      section: 'Cómo se forma el superlativo',
      rows: [
        'Corto: It [suj] | is [be] | the tallest [adj:the + adjetivo + -est] | building [comp] | in the city. [comp:lugar]',
        'Largo: She [suj] | is [be] | the most famous [adj:the most + adjetivo] | singer. [comp]',
      ],
    },
  ],
  'a2-going-to': [
    {
      section: 'Forma: be + going to',
      rows: [
        "Afirmativa: I [suj] | am [be] | going to [aux:going to] | visit [verbo] | my aunt. [obj]",
        "Negativa: We [suj] | aren't [neg:be + not] | going to [aux:going to] | buy [verbo] | it. [obj]",
        'Interrogativa: Are [be] | you [suj] | going to [aux:going to] | study? [verbo]',
      ],
    },
  ],
  'a2-will': [
    {
      section: 'Forma',
      rows: [
        'Afirmativa: I [suj] | will [modal] | call [verbo] | you. [obj]',
        "Negativa: It [suj] | won't [neg:won't = will not] | rain. [verbo]",
        'Interrogativa: Will [modal] | you [suj] | help [verbo] | me? [obj]',
      ],
    },
  ],
  'a2-present-perfect-experiences': [
    {
      section: 'Forma: have / has',
      rows: [
        'Afirmativa: I [suj] | have [aux:have / has] | visited [part] | Rome. [comp]',
        "Negativa: She [suj] | hasn't [neg:haven't / hasn't] | seen [part] | the film. [obj]",
        'Interrogativa: Have [aux] | you [suj] | ever [adv] | eaten [part] | sushi? [obj]',
      ],
    },
  ],
  'a2-present-perfect-just-yet': [
    {
      section: 'just, already, yet',
      rows: [
        'Afirmativa: I [suj] | have [aux] | just [adv] | finished. [part]',
        "Negativa: She [suj] | hasn't [neg] | called [part] | yet. [adv]",
        'Interrogativa: Have [aux] | you [suj] | eaten [part] | yet? [adv]',
      ],
    },
  ],
  'a2-quantifiers': [
    {
      section: 'too much / too many',
      rows: [
        "Demasiado: There's [verbo:there is / are] | too much [adv:too much / many] | noise. [obj:incontable]",
        "Suficiente: We [suj] | don't have [neg:verbo negativo] | enough [adv] | chairs. [obj]",
      ],
    },
  ],
  'a2-have-to-must': [
    {
      section: 'Obligación',
      rows: [
        'Afirmativa: I [suj] | have to [modal:have / has to] | work [verbo] | today. [time]',
        'Afirmativa: You [suj] | must [modal] | wear [verbo] | a helmet. [obj]',
      ],
    },
    {
      section: 'La gran diferencia',
      rows: [
        "Prohibido: You [suj] | mustn't [neg] | smoke [verbo] | here. [comp]",
        "No es necesario: You [suj] | don't have to [neg:don't have to] | come. [verbo]",
      ],
    },
    { section: 'Preguntas', rows: ['Interrogativa: Do [aux] | I [suj] | have to [modal] | pay? [verbo]'] },
  ],
  'a2-adverbs': [
    {
      section: 'Posición',
      rows: ['Afirmativa: She [suj] | speaks [verbo] | English [obj] | fluently. [adv:adverbio de modo]'],
    },
  ],
  'a2-reflexive-pronouns': [
    {
      section: 'Los pronombres reflexivos',
      rows: ['Afirmativa: He [suj] | cut [verbo] | himself. [obj:reflexivo]'],
    },
  ],
  'a2-verb-patterns': [
    {
      section: 'Verbo + to',
      rows: ['Afirmativa: I [suj] | want [verbo] | to learn [inf:to + infinitivo] | French. [obj]'],
    },
    { section: 'Verbo + -ing', rows: ['Afirmativa: She [suj] | enjoys [verbo] | dancing. [ing]'] },
  ],
  'a2-first-conditional': [
    {
      section: 'Forma',
      rows: [
        'Condición: If [conj] | it rains, [comp:if + presente] | I [suj] | will stay [modal:will + verbo] | at home. [comp]',
        "Al revés: I'll stay at home [comp:will + verbo] | if [conj] | it rains. [comp:if + presente]",
      ],
    },
  ],
  'a2-relative-clauses': [
    {
      section: 'Pronombres relativos',
      rows: [
        'Persona: The man [suj] | who [rel] | lives next door [comp:oración relativa] | is a doctor. [comp]',
        'Cosa: The book [suj] | that [rel] | I bought [comp:oración relativa] | is great. [comp]',
      ],
    },
  ],

  // ───────────── B1 ─────────────
  'b1-narrative-tenses': [
    {
      section: 'Pasado perfecto',
      rows: [
        'Afirmativa: She [suj] | had [aux] | left [part] | when I arrived. [comp:pasado simple]',
        "Negativa: I [suj] | hadn't [neg] | seen [part] | it before. [comp]",
        'Interrogativa: Had [aux] | you [suj] | eaten [part] | before? [adv]',
      ],
    },
  ],
  'b1-used-to': [
    {
      section: 'used to + infinitivo',
      rows: [
        'Afirmativa: I [suj] | used to [aux:used to] | play [verbo] | the piano. [obj]',
        "Negativa: She [suj] | didn't use to [neg:didn't use to] | like [verbo] | fish. [obj]",
        'Interrogativa: Did [aux] | you [suj] | use to [aux:use to] | live [verbo] | here? [comp]',
      ],
    },
  ],
  'b1-present-perfect-continuous': [
    {
      section: 'Presente perfecto continuo',
      rows: [
        'Afirmativa: I [suj] | have been [aux:have / has been] | waiting [ing] | for an hour. [time]',
        "Negativa: She [suj] | hasn't been [neg] | sleeping [ing] | well. [adv]",
        'Interrogativa: How long [wh] | have [aux] | you [suj] | been [aux] | studying? [ing]',
      ],
    },
  ],
  'b1-second-conditional': [
    {
      section: 'Forma',
      rows: [
        'Condición: If [conj] | I had more money, [comp:if + pasado] | I [suj] | would travel [modal:would + verbo] | more. [comp]',
      ],
    },
    {
      section: 'If I were you',
      rows: ["Consejo: If I were you, [comp:if I were you] | I'd [modal:would] | call [verbo] | her. [obj]"],
    },
  ],
  'b1-modals-deduction': [
    {
      section: 'Grado de certeza',
      rows: [
        'Seguro: She [suj] | must [modal:must (seguro que sí)] | be [verbo] | tired. [comp]',
        "Imposible: He [suj] | can't [neg:can't (seguro que no)] | be [verbo] | at home. [comp]",
        'Posible: It [suj] | might [modal:might / may / could] | rain. [verbo]',
      ],
    },
  ],
  'b1-past-obligation-permission': [
    {
      section: 'Permiso: be allowed to',
      rows: ["Permiso: We [suj] | weren't allowed to [neg:be (not) allowed to] | use [verbo] | phones. [obj]"],
    },
    {
      section: 'Let y make',
      rows: [
        'Let: My parents [suj] | let [verbo] | me [obj] | go out. [verbo:infinitivo sin to]',
        'Make: She [suj] | made [verbo] | him [obj] | apologise. [verbo:infinitivo sin to]',
      ],
    },
  ],
  'b1-passive': [
    {
      section: 'Forma: be + participio',
      rows: [
        'Activa: Shakespeare [suj] | wrote [verbo] | Hamlet. [obj]',
        'Pasiva: Hamlet [suj] | was [be] | written [part] | by Shakespeare. [comp:by + agente]',
      ],
    },
    {
      section: 'Preguntas y negativas',
      rows: [
        "Negativa: The room [suj] | wasn't [neg] | cleaned. [part]",
        'Interrogativa: Is [be] | English [suj] | spoken [part] | here? [comp]',
      ],
    },
  ],
  'b1-reported-statements': [
    {
      section: 'Cambio de tiempos',
      rows: [
        'Directo: "I am tired." [comp:palabras exactas]',
        'Reportado: She [suj] | said [verbo:say / tell] | that [conj] | she was tired. [comp:un tiempo atrás]',
      ],
    },
  ],
  'b1-reported-questions': [
    {
      section: 'Preguntas reportadas',
      rows: [
        'Wh: He [suj] | asked [verbo] | where [wh] | I lived. [comp:sujeto + verbo]',
        'Sí / no: She [suj] | asked [verbo] | if [conj] | I was hungry. [comp:sujeto + verbo]',
      ],
    },
    {
      section: 'Preguntas indirectas',
      rows: ['Educada: Could you tell me [extra:frase de cortesía] | where [wh] | the station is? [comp:sujeto + verbo]'],
    },
  ],
  'b1-gerunds-infinitives': [
    {
      section: 'Usamos -ing',
      rows: ['Como sujeto: Swimming [ing:-ing = sujeto] | is [be] | good for you. [comp]'],
    },
    {
      section: 'Usamos to + infinitivo',
      rows: ['Propósito: I [suj] | went out [verbo] | to buy [inf:to + infinitivo] | bread. [obj]'],
    },
  ],
  'b1-relative-clauses': [
    {
      section: 'Especificativas',
      rows: ['Especificativa: The woman [suj] | who [rel] | called you [comp:oración relativa] | is my boss. [comp]'],
    },
    {
      section: 'Explicativas',
      rows: ['Explicativa: My brother, [suj] | who [rel] | lives in Madrid, [comp:entre comas] | is a chef. [comp]'],
    },
  ],
  'b1-question-tags': [
    {
      section: 'Cómo se forman',
      rows: [
        "Positiva: You're tired, [comp:frase positiva] | aren't [neg:tag negativo] | you? [suj]",
        "Negativa: She doesn't smoke, [comp:frase negativa] | does [aux:tag positivo] | she? [suj]",
      ],
    },
  ],
  'b1-so-such-too-enough': [
    {
      section: 'so y such',
      rows: [
        'So: It [suj] | was [be] | so [adv] | cold. [adj]',
        'Such: It [suj] | was [be] | such [adv] | a cold day. [comp:a + adjetivo + nombre]',
      ],
    },
    {
      section: 'too y enough',
      rows: [
        'Too: It [suj] | is [be] | too [adv] | expensive. [adj]',
        "Enough: I'm not [be:be + not] | old [adj] | enough [adv] | to drive. [inf]",
      ],
    },
  ],
  'b1-comparisons': [
    {
      section: 'As… as',
      rows: ['Igualdad: Tom [suj] | is [be] | as tall as [adj:as + adjetivo + as] | his dad. [comp]'],
    },
    {
      section: 'The more… the more',
      rows: ['Correlativa: The more you practise, [comp:the + comparativo…] | the better you get. [comp:the + comparativo…]'],
    },
  ],

  // ───────────── B2 ─────────────
  'b2-third-mixed-conditionals': [
    {
      section: 'Tercer condicional',
      rows: [
        'Condición: If [conj] | I had studied, [comp:if + had + participio] | I [suj] | would have passed. [modal:would have + participio]',
      ],
    },
    {
      section: 'Condicionales mixtos',
      rows: [
        "Mixto: If I had taken the job, [comp:if + had + participio] | I [suj] | would be [modal:would + verbo] | rich now. [comp]",
      ],
    },
  ],
  'b2-wishes-regrets': [
    {
      section: 'Tres estructuras',
      rows: [
        'Presente: I [suj] | wish [verbo] | I had [comp:pasado simple] | more time. [obj]',
        'Pasado: I [suj] | wish [verbo] | I had listened. [comp:had + participio]',
        'Queja: I [suj] | wish [verbo] | you would [modal:would] | stop. [verbo]',
      ],
    },
    {
      section: 'should have',
      rows: ['Reproche: You [suj] | should have [modal:should have] | told [part] | me. [obj]'],
    },
  ],
  'b2-would-rather-had-better': [
    {
      section: 'Would rather',
      rows: ["Preferencia: I'd rather [modal:would rather] | stay [verbo] | at home. [comp]"],
    },
    {
      section: 'Had better',
      rows: ["Advertencia: You'd better [modal:had better] | hurry. [verbo]"],
    },
  ],
  'b2-future-continuous-perfect': [
    {
      section: 'Futuro continuo',
      rows: ['Afirmativa: This time tomorrow [time] | I [suj] | will be [modal:will be] | flying. [ing]'],
    },
    {
      section: 'Futuro perfecto:',
      rows: ['Afirmativa: By June [time] | I [suj] | will have [modal:will have] | finished. [part]'],
    },
  ],
  'b2-passive-causative': [
    {
      section: 'Causativa',
      rows: [
        'Causativa: I [suj] | had [verbo:have / get] | my hair [obj] | cut. [part]',
        'Causativa: We [suj] | are getting [verbo:have / get] | the car [obj] | repaired. [part]',
      ],
    },
    {
      section: 'Pasiva impersonal',
      rows: ['Impersonal: It [suj] | is said [comp:is said / believed] | that [conj] | he is rich. [comp]'],
    },
  ],
  'b2-past-modals': [
    {
      section: 'Deducción sobre el pasado',
      rows: [
        'Seguro: She [suj] | must have [modal:must have] | forgotten. [part]',
        "Imposible: He [suj] | can't have [neg:can't have] | seen [part] | it. [obj]",
        'Posible: They [suj] | might have [modal:might / may / could have] | left. [part]',
      ],
    },
  ],
  'b2-be-used-to': [
    {
      section: 'Tres estructuras',
      rows: [
        'Hábito pasado: I [suj] | used to [aux] | live [verbo] | here. [comp]',
        "Costumbre: I'm [be] | used to [prep:used to] | working [ing] | late. [adv]",
        "Proceso: I'm [be] | getting used to [prep:getting used to] | driving [ing] | on the left. [comp]",
      ],
    },
  ],
  'b2-reporting-verbs': [
    {
      section: 'Patrones',
      rows: [
        'Verbo + to: He [suj] | promised [verbo] | to call. [inf]',
        'Verbo + objeto + to: She [suj] | advised [verbo] | me [obj] | to rest. [inf]',
        'Verbo + -ing: They [suj] | denied [verbo] | stealing [ing] | the money. [obj]',
      ],
    },
  ],
  'b2-participle-clauses': [
    {
      section: 'Oraciones de participio',
      rows: [
        'Activa: Feeling tired, [ing:participio en -ing] | I [suj] | went [verbo] | to bed. [comp]',
        'Pasiva: Written in 1900, [part:participio pasado] | the book [suj] | is [be] | still popular. [comp]',
      ],
    },
  ],
  'b2-relative-clauses-advanced': [
    {
      section: 'Preposición + whom',
      rows: ['Formal: The man [suj] | to whom [rel:preposición + whom] | I spoke [comp:oración relativa] | was kind. [comp]'],
    },
  ],
  'b2-verb-patterns-meaning': [
    {
      section: 'Los pares clave',
      rows: [
        'Recuerdo: I [suj] | remember [verbo] | locking [ing:-ing = lo hice antes] | the door. [obj]',
        'Tarea: Remember [verbo] | to lock [inf:to = hazlo después] | the door. [obj]',
      ],
    },
  ],
  'b2-past-perfect-continuous': [
    {
      section: 'Forma: had been',
      rows: [
        'Afirmativa: She [suj] | had been [aux:had been] | crying [ing] | for hours. [time]',
        'Interrogativa: How long [wh] | had [aux] | you [suj] | been [aux] | waiting? [ing]',
      ],
    },
  ],
  'b2-both-either-neither': [
    {
      section: 'Para dos elementos',
      rows: [
        'Both: Both [conj] | Ana [suj] | and [conj] | Luis [suj] | speak English. [comp]',
        'Neither: Neither [conj] | Ana [suj] | nor [conj] | Luis [suj] | came. [verbo]',
      ],
    },
  ],

  // ───────────── C1 ─────────────
  'c1-inversion': [
    {
      section: 'La regla',
      rows: [
        'Normal: I [suj] | have [aux] | never [adv] | seen [part] | such a view. [obj]',
        'Inversión: Never [adv:expresión negativa] | have [aux] | I [suj] | seen [part] | such a view. [obj]',
      ],
    },
    {
      section: 'Inversión condicional',
      rows: ['Formal: Had [aux:had = if I had] | I [suj] | known, [part] | I would have come. [comp]'],
    },
  ],
  'c1-cleft-sentences': [
    {
      section: 'It-cleft',
      rows: ['It-cleft: It was [be:it is / was] | Maria [comp:lo que destacamos] | who [rel:that / who] | called. [comp:el resto]'],
    },
    {
      section: 'Wh-cleft',
      rows: ['Wh-cleft: What I need [wh:what + suj + verbo] | is [be] | a holiday. [comp:lo que destacamos]'],
    },
  ],
  'c1-advanced-conditionals': [
    {
      section: 'were to y should',
      rows: [
        'Were to: If [conj] | he [suj] | were to [modal:were to] | resign, [verbo] | we would struggle. [comp]',
        'Should: Should [modal:should = if] | you [suj] | need [verbo] | help, call me. [comp]',
      ],
    },
  ],
  'c1-unreal-past-subjunctive': [
    {
      section: 'as if / as though',
      rows: ['Irreal: He [suj] | talks [verbo] | as if [conj] | he were the boss. [comp:pasado irreal]'],
    },
    {
      section: 'El subjuntivo',
      rows: ['Subjuntivo: They [suj] | insisted [verbo] | that [conj] | she [suj] | be [verbo:verbo base] | present. [comp]'],
    },
  ],
  'c1-future-in-the-past': [
    {
      section: 'Formas',
      rows: [
        'Was going to: I [suj] | was going to [aux:was / were going to] | call [verbo] | you. [obj]',
        'Would: She [suj] | knew [verbo] | he [suj] | would [modal] | win. [verbo]',
      ],
    },
  ],
  'c1-emphasis': [
    {
      section: 'Auxiliar enfático',
      rows: ['Énfasis: I [suj] | do [aux:do / does / did enfático] | like [verbo] | your idea. [obj]'],
    },
  ],
  'c1-whatever-however': [
    {
      section: 'No matter',
      rows: ['Concesión: No matter [conj:no matter] | how hard [wh] | I try, [comp] | I fail. [comp]'],
    },
  ],
  'c1-distancing': [
    {
      section: 'It is said that',
      rows: ['Impersonal: It [suj] | is said [comp:is said / thought] | that [conj] | prices will rise. [comp]'],
    },
    {
      section: 'He is said to',
      rows: ['Personal: He [suj] | is said [comp:is said / thought] | to be [inf:to + infinitivo] | very rich. [comp]'],
    },
  ],

  // ───────────── C2 ─────────────
  'c2-concessive-inversion': [
    {
      section: 'Concesión con inversión',
      rows: ['Concesión: Tired [adj] | as [conj:as / though] | she [suj] | was, [be] | she kept working. [comp]'],
    },
    {
      section: 'Inversión con so / such',
      rows: ['So: So loud [adj:so + adjetivo] | was [be] | the music [suj] | that we left. [comp]'],
    },
  ],
  'c2-advanced-modality': [
    {
      section: 'should de sorpresa',
      rows: ["Sorpresa: It's odd [comp] | that [conj] | she [suj] | should [modal] | say that. [verbo]"],
    },
  ],
  'c2-complex-subordination': [
    {
      section: 'Propósito negativo',
      rows: ['Precaución: Take a map [comp] | in case [conj:in case] | you [suj] | get lost. [verbo]'],
    },
  ],
  // ───────────── Francés A1 ─────────────
  'fr-a1-alphabet': [
    {
      section: 'Deletrear',
      rows: [
        "Interrogativa: Comment [wh] | ça [suj] | s'écrit? [verbo]",
        'Letra doble: A, [comp] | deux N, [extra:deux + letra] | E. [comp]',
      ],
    },
  ],
  'fr-a1-etre-avoir': [
    {
      section: 'Être',
      rows: ['Afirmativa: Je [suj] | suis [verbo:être] | étudiant. [comp]', 'Afirmativa: Elles [suj] | sont [verbo:être] | à Paris. [comp]'],
    },
  ],
  'fr-a1-verbes-er': [
    {
      section: 'La conjugación',
      rows: [
        'Afirmativa: Nous [suj] | parlons [verbo:raíz + -ons] | français. [comp]',
        'Afirmativa: Ils [suj] | habitent [verbo:raíz + -ent] | à Lyon. [comp]',
      ],
    },
  ],
  'fr-a1-negation-questions': [
    {
      section: 'La negación',
      rows: ['Negativa: Je [suj] | ne [neg:ne] | parle [verbo] | pas [neg:pas] | allemand. [comp]'],
    },
    {
      section: 'Tres formas de preguntar',
      rows: [
        "Pregunta: Est-ce que [wh:est-ce que] | tu [suj] | parles [verbo] | français? [comp]",
        'Inversión: Parles [verbo] | -tu [suj] | français? [comp]',
      ],
    },
  ],
  'fr-a1-routine': [
    {
      section: 'Los verbos pronominales',
      rows: ['Afirmativa: Je [suj] | me [obj:pronombre reflexivo] | lève [verbo] | à sept heures. [time]'],
    },
  ],
  'fr-a1-futur-proche': [
    {
      section: 'Aller + infinitivo',
      rows: [
        'Afirmativa: Je [suj] | vais [aux:aller] | manger [inf] | au restaurant. [comp]',
        'Negativa: Je [suj] | ne [neg:ne] | vais [aux:aller] | pas [neg:pas] | sortir. [inf]',
      ],
    },
    {
      section: 'Vouloir, pouvoir, devoir',
      rows: ['Afirmativa: Nous [suj] | devons [modal:devoir] | travailler. [inf]'],
    },
  ],
  // ───────────── Francés A2 ─────────────
  'fr-a2-passe-compose-avoir': [
    {
      section: 'Cómo se forma',
      rows: ["Afirmativa: J' [suj] | ai [aux:avoir] | mangé [part] | au restaurant. [comp]"],
    },
    {
      section: 'Negación y preguntas',
      rows: ["Negativa: Je [suj] | n' [neg:ne] | ai [aux:avoir] | pas [neg:pas] | vu [part] | le film. [obj]"],
    },
  ],
  'fr-a2-passe-compose-etre': [
    {
      section: 'La concordancia',
      rows: ['Afirmativa: Elle [suj] | est [aux:être] | allée [part:participio + e] | au cinéma. [comp]'],
    },
  ],
  'fr-a2-futur-simple': [
    {
      section: 'Cómo se forma',
      rows: ['Afirmativa: Nous [suj] | parlerons [verbo:infinitivo + -ons] | demain. [time]'],
    },
  ],
  'fr-a2-comparaison': [
    {
      section: 'El comparativo',
      rows: ['Comparativo: Paul [suj] | est [verbo:être] | plus [adv:plus / moins / aussi] | grand [adj] | que moi. [comp]'],
    },
  ],
  'fr-a1-heure': [
    {
      section: 'Preguntar la hora',
      rows: ['Afirmativa: Il [suj] | est [verbo:être] | trois [extra:número] | heures. [comp:heure / heures]'],
    },
    {
      section: 'Leer el reloj',
      rows: [
        'Afirmativa: Il est [verbo:il est] | sept heures [time:hora] | et demie. [extra:et quart / et demie]',
        'Afirmativa: Il est [verbo:il est] | huit heures [time:hora siguiente] | moins le quart. [neg:moins + minutos]',
      ],
    },
  ],
  // ───────────── French B1–C2 ─────────────
  'fr-b1-conditionnel': [
    {
      section: 'Cómo se forma',
      rows: ["Afirmativa: Je [suj] | voudrais [verbo:raíz del futuro + -ais] | un café. [obj]"],
    },
  ],
  'fr-b1-si': [
    {
      section: 'Dos tipos de condición',
      rows: [
        "Condición: Si [conj] | tu [suj] | finis [verbo:presente] | tôt, [time] | on ira [modal:futuro] | au cinéma. [comp]",
        "Condición: Si [conj] | j' [suj] | avais [verbo:imperfecto] | de l'argent, [obj] | je voyagerais. [modal:condicional]",
      ],
    },
  ],
  'fr-b1-subjonctif': [
    {
      section: 'Cuándo se usa',
      rows: ["Afirmativa: Il faut [verbo:expresión] | que [conj] | tu [suj] | viennes [verbo:subjuntivo] | demain. [time]"],
    },
  ],
  'fr-b1-plus-que-parfait': [
    {
      section: 'Cómo se forma',
      rows: ["Afirmativa: J' [suj] | avais [aux:avoir / être en imperfecto] | déjà [adv] | mangé. [part]"],
    },
  ],
  'fr-b1-passif': [
    {
      section: 'Cómo se forma',
      rows: ['Pasiva: La lettre [suj] | a été [be:être conjugado] | écrite [part:participio + concordancia] | par Paul. [comp:par + agente]'],
    },
  ],
  'fr-b2-futur-anterieur': [
    {
      section: 'Cómo se forma',
      rows: ["Afirmativa: Quand [conj] | tu [suj] | auras [aux:avoir / être en futuro] | fini, [part] | on partira. [comp]"],
    },
  ],
  'fr-b2-faire-causatif': [
    {
      section: 'Faire + infinitivo',
      rows: ['Afirmativa: Je [suj] | fais [verbo:faire] | réparer [inf] | ma voiture. [obj]'],
    },
    {
      section: 'Se faire + infinitivo',
      rows: ['Afirmativa: Je [suj] | me suis fait [verbo:se faire] | couper [inf] | les cheveux. [obj]'],
    },
  ],
  'fr-c1-subjonctif-passe': [
    {
      section: 'Cómo se forma',
      rows: ["Afirmativa: Je suis content [verbo:sentimiento] | que [conj] | tu [suj] | sois [aux:subjuntivo de être / avoir] | venu. [part]"],
    },
  ],
  'fr-c1-mise-en-relief': [
    {
      section: "C'est… qui",
      rows: [
        "Afirmativa: C'est [verbo:c'est] | Marie [suj] | qui [rel] | a gagné. [comp]",
        "Afirmativa: Ce qui [rel] | me plaît, [verbo] | c'est [extra] | la musique. [comp]",
      ],
    },
  ],
};


/** The formulas to show in one lesson section, already split into blocks. */
export function formulasFor(unitId: string, sectionTitle: string): Formula[] {
  const groups = FORMULAS[unitId];
  if (!groups) return [];
  return groups.filter((g) => sectionTitle.startsWith(g.section)).flatMap((g) => g.rows.map(parseFormula));
}

/** Every formula sentence of one course, for recording the voice. French units' ids start with "fr-". */
export function allFormulaSentences(lang: 'en' | 'fr' = 'en'): string[] {
  return Object.entries(FORMULAS)
    .filter(([id]) => id.startsWith('fr-') === (lang === 'fr'))
    .flatMap(([, gs]) => gs.flatMap((g) => g.rows.map((r) => parseFormula(r).sentence)));
}
