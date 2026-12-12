import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

/** Topics added in the second round, each placed after the topic named first. */
export const part5: [string, Unit][] = [
  [
    'b2-wishes-regrets',
    {
      id: 'b2-would-rather-had-better',
      level: 'B2',
      title: "Would rather, had better and it's time",
      titleEs: "Would rather, had better e it's time",
      category: 'grammar',
      summary: "I'd rather stay in. I'd rather you didn't. You'd better hurry. It's time we left.",
      goal: 'Expresar preferencias, dar consejos firmes y decir que ya es hora de hacer algo.',
      lesson: [
        {
          title: 'Would rather (preferiría)',
          table: {
            head: ['Estructura', 'Ejemplo'],
            rows: [
              ["I'd rather + verbo base", "I'd rather walk than take the bus."],
              ["I'd rather not + verbo", "I'd rather not talk about it."],
              ["I'd rather + persona + pasado", "I'd rather you didn't tell anyone."],
              ["I'd rather + persona + past perfect", "I'd rather you had asked me first."],
            ],
          },
          tip: 'Cuando el sujeto cambia, el verbo va en **pasado** aunque hable del presente o futuro: *I\'d rather you came tomorrow.*',
        },
        {
          title: "Had better (más vale que)",
          body: 'Es un consejo fuerte o una advertencia: algo malo puede pasar si no lo haces. Va con verbo base, sin *to*.',
          examples: [
            ex("You'd better take an umbrella. It's going to rain.", 'Más vale que lleves paraguas. Va a llover.'),
            ex("We'd better not be late again.", 'Más vale que no lleguemos tarde otra vez.'),
          ],
          tip: 'Aunque use *had*, se refiere al presente o futuro. Negativo: **had better not** (no *hadn\'t better*).',
        },
        {
          title: "It's time…",
          points: [
            "**It's time to** + verbo: *It's time to go.* (neutral)",
            "**It's (about / high) time** + sujeto + pasado: crítica, ya debería haber pasado: *It's high time you got a job.*",
          ],
          examples: [ex("It's about time they fixed this road.", 'Ya era hora de que arreglaran esta calle.')],
        },
      ],
      vocab: vocab(`
        would rather | preferiría | I'd rather have tea.
        had better | más vale que | You'd better go now.
        it's high time | ya es hora (crítica) | It's high time we left.
        prefer | preferir
        warning | advertencia
        advice | consejo
        stay in | quedarse en casa | I'd rather stay in tonight.
        go out | salir
        tidy up | ordenar
        apologise | disculparse
        settle down | sentar cabeza / establecerse
        make up your mind | decidirte | It's time you made up your mind.
      `),
      practice: [
        mc("I'd rather ___ at home tonight.", ['stay', 'to stay', 'staying', 'stayed']),
        mc("I'd rather you ___ smoke in the house.", ["didn't", "don't", "won't", "not"]),
        mc("You'd better ___ now or you'll miss the bus.", ['leave', 'to leave', 'leaving', 'left']),
        mc("It's high time you ___ your room.", ['tidied', 'tidy', 'will tidy', 'tidying']),
        fill("We'd better ___ tell Mum about the broken vase. (mejor no)", 'not'),
        fill("I'd ___ walk than wait for a taxi.", 'rather'),
        fill("It's about time he ___ down and got a proper job.", 'settled'),
        match([
          ["I'd rather", 'preferencia'],
          ["You'd better", 'advertencia'],
          ["It's high time", 'crítica: ya debería'],
          ["I'd rather not", 'preferencia negativa'],
        ]),
        order("I'd rather not talk about it.", 'Preferiría no hablar de eso.'),
        listen("You'd better hurry up. The film starts in ten minutes."),
      ],
      exam: [
        mc('Elige la correcta:', ["I'd rather you came on Friday.", "I'd rather you come on Friday.", "I'd rather you will come on Friday.", "I'd rather you to come on Friday."]),
        mc('Negativo de "had better":', ["You'd better not forget.", "You hadn't better forget.", "You'd not better forget.", "You'd better don't forget."]),
        mc("It's time ___ home. (neutral)", ['to go', 'we go', 'going', 'go']),
        mc("I'd rather you ___ me the truth yesterday. (pasado)", ['had told', 'told', 'tell', 'have told']),
        mc('"You\'d better" expresa…', ['un consejo fuerte con advertencia', 'una preferencia personal', 'una pregunta', 'un deseo imposible']),
        fill("It's high time you ___ your mind. (decidieras: make)", 'made'),
        fill("I'd rather ___ go out tonight. I'm exhausted.", 'not'),
        fill("We'd ___ book a table. The restaurant gets busy.", 'better'),
        fill("Would you ___ have pizza or pasta?", 'rather'),
        match([
          ['stay in', 'quedarse en casa'],
          ['settle down', 'sentar cabeza'],
          ['tidy up', 'ordenar'],
          ['warning', 'advertencia'],
        ]),
        order("It's about time we went home.", 'Ya es hora de que nos vayamos a casa.'),
        listen("I'd rather you didn't use my laptop without asking."),
      ],
    },
  ],
  [
    'b2-past-modals',
    {
      id: 'b2-describing-photos',
      level: 'B2',
      title: 'Describing photos and speculating',
      titleEs: 'Describir fotos y especular',
      category: 'skills',
      summary: 'In the foreground… They seem to be… It looks as if… They might have just… Whereas…',
      goal: 'Describir y comparar fotos y hacer suposiciones, como en los exámenes orales.',
      lesson: [
        {
          title: 'Ubicar lo que ves',
          points: [
            '**In the foreground / background** — en primer plano / al fondo.',
            '**In the middle / centre**, **on the left / right**, **in the top corner**.',
            '**There\'s a man who seems to be…** — Hay un hombre que parece estar…',
          ],
        },
        {
          title: 'Especular',
          table: {
            head: ['Estructura', 'Ejemplo'],
            rows: [
              ['seem / appear to be + -ing', 'They seem to be having fun.'],
              ['look + adjetivo', 'She looks exhausted.'],
              ['look like + sustantivo', 'It looks like a wedding.'],
              ['look as if / as though + frase', 'It looks as if it\'s about to rain.'],
              ['might / could / must + be + -ing', 'They must be waiting for someone.'],
              ['might / must + have + participio', "He might have just finished a race."],
            ],
          },
          tip: '**look like** + sustantivo, **look** + adjetivo. No se dice *She looks like tired.*',
        },
        {
          title: 'Comparar dos fotos',
          examples: [
            ex('Both photos show people working outdoors.', 'Las dos fotos muestran gente trabajando al aire libre.'),
            ex('In the first photo the people look relaxed, whereas in the second they seem stressed.', 'En la primera foto la gente se ve relajada, mientras que en la segunda parece estresada.'),
            ex("Unlike the first picture, the second one was taken at night.", 'A diferencia de la primera, la segunda se tomó de noche.'),
            ex("I'd say the second one is more challenging because…", 'Yo diría que la segunda es más difícil porque…'),
          ],
        },
      ],
      vocab: vocab(`
        foreground | primer plano | In the foreground there's a dog.
        background | fondo
        seem | parecer
        appear | parecer / aparecer
        whereas | mientras que
        unlike | a diferencia de
        both | ambos
        crowded | lleno de gente | The beach looks crowded.
        exhausted | agotado
        outdoors | al aire libre
        probably | probablemente
        I'd say | yo diría
        it looks as if | parece que
      `),
      practice: [
        mc('She looks ___.', ['worried', 'like worried', 'as worried', 'like as worried']),
        mc('It looks ___ a birthday party.', ['like', 'as', 'as if', 'that']),
        mc('They ___ be on holiday. They\'re wearing swimsuits. (seguro)', ['must', "can't", 'should', 'would']),
        mc('"In the background" es…', ['al fondo', 'en primer plano', 'abajo', 'atrás de la cámara']),
        fill('It looks as ___ they have just won a match.', 'if'),
        fill('In the first photo people are working, ___ in the second they are relaxing. (mientras que)', 'whereas'),
        fill('They seem to ___ arguing about something.', 'be'),
        match([
          ['foreground', 'primer plano'],
          ['background', 'fondo'],
          ['crowded', 'lleno de gente'],
          ['outdoors', 'al aire libre'],
        ]),
        order('They seem to be enjoying themselves.', 'Parece que se la están pasando bien.'),
        listen('In the foreground there is a woman who looks rather tired.'),
      ],
      exam: [
        mc('Elige la correcta:', ['It looks as if it is going to snow.', 'It looks like as it is going to snow.', 'It looks as it is going to snow.', 'It looks if it is going to snow.']),
        mc('Especulación sobre el pasado:', ['He might have just finished work.', 'He might just finish work yesterday.', 'He might has finished work.', 'He might finished work.']),
        mc('"Unlike the first photo, …" introduce…', ['una diferencia', 'una semejanza', 'una conclusión', 'un ejemplo']),
        mc('Elige la correcta:', ['They look exhausted.', 'They look like exhausted.', 'They look as exhausted.', 'They are looking like exhaust.']),
        mc('"I\'d say" se usa para…', ['dar una opinión con prudencia', 'citar a alguien', 'dar una orden', 'repetir algo']),
        fill('___ photos show families eating together. (las dos)', 'Both'),
        fill("The people in the picture ___ to be very happy. (parecen)", ['seem', 'appear']),
        fill("He ___ be a doctor. He's wearing a white coat. (debe de)", 'must'),
        fill('The station looks very ___. There are people everywhere.', 'crowded'),
        match([
          ['whereas', 'mientras que'],
          ['unlike', 'a diferencia de'],
          ['probably', 'probablemente'],
          ['exhausted', 'agotado'],
        ]),
        order('It looks like a family celebration.', 'Parece una celebración familiar.'),
        listen("Unlike the first picture, the second one seems to have been taken in winter."),
      ],
    },
  ],
  [
    'b2-participle-clauses',
    {
      id: 'b2-relative-clauses-advanced',
      level: 'B2',
      title: 'Relative clauses: whom, whose, prepositions and which',
      titleEs: 'Oraciones de relativo avanzadas',
      category: 'grammar',
      summary: 'the person to whom I spoke, most of whom, the reason why, …, which surprised everyone',
      goal: 'Usar oraciones de relativo más elaboradas, típicas del inglés escrito y formal.',
      lesson: [
        {
          title: 'Definitorias y explicativas (repaso)',
          points: [
            '**Definitoria** (sin comas): identifica: *The man who lives next door is a pilot.*',
            '**Explicativa** (con comas): añade información extra: *My neighbour, who is a pilot, travels a lot.*',
            'En las explicativas **no** se usa *that* y no se puede omitir el pronombre.',
          ],
        },
        {
          title: 'Preposición + whom / which',
          table: {
            head: ['Informal', 'Formal'],
            rows: [
              ['the person I spoke to', 'the person to whom I spoke'],
              ['the house we lived in', 'the house in which we lived'],
              ['the company she works for', 'the company for which she works'],
            ],
          },
          tip: 'Después de preposición solo **whom** (personas) o **which** (cosas): nunca *to who* ni *in that*.',
        },
        {
          title: 'Cantidad + of whom / of which',
          examples: [
            ex('I have three brothers, all of whom live abroad.', 'Tengo tres hermanos, todos los cuales viven en el extranjero.'),
            ex('She wrote ten books, two of which became films.', 'Escribió diez libros, dos de los cuales se hicieron películas.'),
            ex('The students, most of whom were tired, went home.', 'Los alumnos, la mayoría de los cuales estaban cansados, se fueron a casa.'),
          ],
        },
        {
          title: 'Which para toda una frase, y where / when / why / whose',
          examples: [
            ex('He passed all his exams, which surprised everyone.', 'Aprobó todos sus exámenes, lo cual sorprendió a todos.'),
            ex("That's the reason why I left.", 'Esa es la razón por la que me fui.'),
            ex("I remember the day when we met.", 'Recuerdo el día en que nos conocimos.'),
            ex('The writer whose novel won the prize is only 25.', 'La escritora cuya novela ganó el premio tiene solo 25 años.'),
          ],
          tip: '"Lo cual / lo que" referido a toda una frase es **which**, nunca *what*: *…, which was great* (no *what was great*).',
        },
      ],
      vocab: vocab(`
        whom | a quien / quienes
        whose | cuyo
        all of whom | todos los cuales
        most of which | la mayoría de los cuales
        none of whom | ninguno de los cuales
        the reason why | la razón por la que
        the extent to which | el grado en que | the extent to which this is true
        neighbour | vecino
        abroad | en el extranjero
        award | premio
        colleague | colega | a colleague whose advice I trust
        landlord | casero / arrendador
      `),
      practice: [
        mc('The woman ___ I spoke was very helpful. (formal)', ['to whom', 'to who', 'whom to', 'that to']),
        mc('He arrived two hours late, ___ annoyed everyone.', ['which', 'what', 'that', 'who']),
        mc('I have many friends, most of ___ live in Mexico.', ['whom', 'who', 'them', 'which']),
        mc('The town ___ I grew up has changed a lot.', ['where', 'which', 'when', 'whose']),
        fill('That is the man ___ car was stolen. (cuyo)', 'whose'),
        fill('She bought five dresses, none of ___ fitted her.', 'which'),
        fill("I don't understand the reason ___ he left.", 'why'),
        match([
          ['whom', 'personas tras preposición'],
          ['whose', 'posesión'],
          ['which', 'cosas o toda la frase'],
          ['where', 'lugar'],
        ]),
        order('The company for which she works is based in London.', 'La empresa para la que trabaja tiene su sede en Londres.'),
        listen('My grandparents, both of whom are over ninety, still go dancing.'),
      ],
      exam: [
        mc('Elige la correcta:', ['The house in which they lived was very old.', 'The house in that they lived was very old.', 'The house in where they lived was very old.', 'The house which in they lived was very old.']),
        mc('Elige la correcta (explicativa):', ['My boss, who is Canadian, speaks French.', 'My boss, that is Canadian, speaks French.', 'My boss who, is Canadian speaks French.', 'My boss, is Canadian, speaks French.']),
        mc('She failed the test, ___ was a surprise.', ['which', 'what', 'that', 'it']),
        mc('There were 30 people, ten of ___ were children.', ['whom', 'who', 'them', 'which ones']),
        mc('"The extent to which" significa…', ['el grado en que', 'el tiempo en que', 'el lugar donde', 'la razón por la que']),
        fill("I'll never forget the day ___ my daughter was born.", 'when'),
        fill('The person to ___ this letter is addressed has moved.', 'whom'),
        fill('He has two cars, both of ___ are electric.', 'which'),
        fill('I met an artist ___ paintings are in the museum.', 'whose'),
        match([
          ['all of whom', 'todos los cuales'],
          ['none of whom', 'ninguno de los cuales'],
          ['the reason why', 'la razón por la que'],
          ['award', 'premio'],
        ]),
        order('That is the colleague whose advice I always trust.', 'Ese es el colega cuyo consejo siempre sigo.'),
        listen('She gave me a book, which was very kind of her.'),
      ],
    },
  ],
  [
    'b2-both-either-neither',
    {
      id: 'b2-extreme-adjectives',
      level: 'B2',
      title: 'Gradable and extreme adjectives',
      titleEs: 'Adjetivos graduables y extremos',
      category: 'vocabulary',
      summary: 'very cold / absolutely freezing, really good / absolutely amazing, fairly, quite, totally',
      goal: 'Usar adjetivos fuertes y los adverbios correctos para sonar más natural.',
      lesson: [
        {
          title: 'Normal vs. extremo',
          table: {
            head: ['Graduable', 'Extremo'],
            rows: [
              ['cold', 'freezing'],
              ['hot', 'boiling'],
              ['tired', 'exhausted'],
              ['big', 'huge / enormous'],
              ['small', 'tiny'],
              ['good', 'amazing / fantastic'],
              ['bad', 'awful / terrible'],
              ['funny', 'hilarious'],
              ['surprised', 'astonished'],
              ['hungry', 'starving'],
              ['scared', 'terrified'],
            ],
          },
        },
        {
          title: '¿Qué adverbio va con cada uno?',
          points: [
            'Graduables: **very, extremely, really, a bit, fairly, rather**: *very tired, a bit cold*.',
            'Extremos: **absolutely, completely, totally, really**: *absolutely exhausted*.',
            '**Really** funciona con los dos.',
            'No se dice *very exhausted* ni *absolutely tired*.',
          ],
          examples: [
            ex("I'm absolutely starving. Let's eat!", 'Me muero de hambre. ¡Vamos a comer!'),
            ex('The film was really hilarious.', 'La película fue graciosísima.'),
          ],
        },
        {
          title: 'Quite: cuidado',
          points: [
            'Con graduables, **quite** = bastante (un poco menos que *very*): *It\'s quite good.*',
            'Con extremos, **quite** = totalmente: *You\'re quite right.* / *It\'s quite impossible.*',
          ],
        },
      ],
      vocab: vocab(`
        freezing | helado | It's freezing outside.
        boiling | hirviendo / muy caluroso
        exhausted | agotado
        huge | enorme
        tiny | diminuto
        awful | horrible
        hilarious | graciosísimo
        astonished | asombrado
        starving | muerto de hambre
        terrified | aterrado
        delighted | encantado
        furious | furioso
        fascinating | fascinante
      `),
      practice: [
        mc("I'm ___ exhausted.", ['absolutely', 'very', 'a bit', 'fairly']),
        mc('It was ___ cold this morning.', ['very', 'absolutely', 'totally', 'completely']),
        mc('Extremo de "angry":', ['furious', 'annoyed', 'upset', 'cross']),
        mc('Extremo de "small":', ['tiny', 'little', 'short', 'narrow']),
        fill("Can we eat now? I'm ___! (muerto de hambre)", 'starving'),
        fill("The comedy was absolutely ___. I couldn't stop laughing.", 'hilarious'),
        fill("Their new house is ___. It has eight bedrooms. (enorme)", ['huge', 'enormous']),
        match([
          ['hot', 'boiling'],
          ['scared', 'terrified'],
          ['surprised', 'astonished'],
          ['bad', 'awful'],
        ]),
        order("It's absolutely freezing in here.", 'Aquí hace un frío tremendo.'),
        listen('I was absolutely delighted with the result.'),
      ],
      exam: [
        mc('Elige la correcta:', ['The view was absolutely amazing.', 'The view was very amazing.', 'The view was a bit amazing.', 'The view was fairly amazing.']),
        mc('Elige la correcta:', ["I'm really tired.", "I'm absolutely tired.", "I'm completely tired.", "I'm totally tired."]),
        mc('"You\'re quite right" significa…', ['tienes toda la razón', 'tienes un poco de razón', 'no tienes razón', 'estás bastante bien']),
        mc('Extremo de "interesting":', ['fascinating', 'boring', 'nice', 'curious']),
        mc('Extremo de "happy":', ['delighted', 'glad', 'pleased', 'fine']),
        fill("Take a coat. It's ___ outside! (helado)", 'freezing'),
        fill("My boss was ___ when I lost the files. (furioso)", 'furious'),
        fill('We were ___ astonished by the news.', ['absolutely', 'totally', 'completely', 'really']),
        fill('The kitchen is ___. There\'s only room for one person. (diminuta)', 'tiny'),
        match([
          ['tired', 'exhausted'],
          ['funny', 'hilarious'],
          ['hungry', 'starving'],
          ['good', 'fantastic'],
        ]),
        order('The weather was absolutely awful.', 'El clima estuvo horrible.'),
        listen("It's boiling in here. Can you open the window?"),
      ],
    },
  ],
  [
    'b2-collocations',
    {
      id: 'b2-crime-law',
      level: 'B2',
      title: 'Crime and the law',
      titleEs: 'El delito y la ley',
      category: 'vocabulary',
      summary: 'burglar, shoplifting, arrest, charge, court, guilty, sentence, fine, commit a crime',
      goal: 'Hablar de delitos, del sistema judicial y comentar noticias.',
      lesson: [
        {
          title: 'Delitos y delincuentes',
          table: {
            head: ['Delito', 'Delincuente', 'Verbo'],
            rows: [
              ['theft', 'thief', 'steal (something)'],
              ['robbery', 'robber', 'rob (a person / bank)'],
              ['burglary', 'burglar', 'burgle / break into (a house)'],
              ['shoplifting', 'shoplifter', 'shoplift'],
              ['fraud', 'fraudster', 'commit fraud'],
              ['vandalism', 'vandal', 'vandalise'],
              ['murder', 'murderer', 'murder'],
            ],
          },
          tip: '**steal** una cosa, **rob** a una persona o lugar: *They stole my phone.* / *They robbed me.* (no *They robbed my phone.*)',
        },
        {
          title: 'Del arresto a la sentencia',
          points: [
            'The police **arrest** a suspect and **charge** him **with** theft (lo acusan formalmente de).',
            'He goes **on trial** in **court**. The **jury** decides if he is **guilty** or **innocent**.',
            'The **judge** **sentences** him **to** two years **in prison** / gives him a **fine** (multa).',
            'Someone who sees the crime is a **witness**. Proof is **evidence** (incontable).',
          ],
        },
        {
          title: 'Colocaciones',
          examples: [
            ex('He committed a serious crime.', 'Cometió un delito grave.'),
            ex('She was found guilty of fraud.', 'La declararon culpable de fraude.'),
            ex('They were fined five hundred dollars.', 'Los multaron con quinientos dólares.'),
            ex('The case was dropped due to lack of evidence.', 'El caso se cerró por falta de pruebas.'),
          ],
        },
      ],
      vocab: vocab(`
        commit a crime | cometer un delito
        thief | ladrón
        burglar | ladrón de casas
        steal | robar (algo)
        rob | robar (a alguien / un lugar)
        arrest | arrestar
        charge with | acusar de | He was charged with theft.
        court | tribunal / juzgado
        trial | juicio
        judge | juez
        jury | jurado
        guilty | culpable
        innocent | inocente
        evidence | pruebas
        witness | testigo
        fine | multa / multar
        sentence | condenar / condena
      `),
      practice: [
        mc('Someone ___ my bike last night.', ['stole', 'robbed', 'burgled', 'thiefed']),
        mc('Persona que entra a robar a una casa:', ['burglar', 'shoplifter', 'robber of shops', 'fraudster']),
        mc('He was charged ___ robbery.', ['with', 'of', 'for', 'by']),
        mc('"Evidence" es…', ['pruebas', 'evidente', 'testigo', 'veredicto']),
        fill('The jury found her ___ and she went to prison. (culpable)', 'guilty'),
        fill('He was ___ to five years in prison. (condenado)', 'sentenced'),
        fill('I got a parking ___ of 80 dollars. (multa)', 'fine'),
        match([
          ['judge', 'juez'],
          ['witness', 'testigo'],
          ['trial', 'juicio'],
          ['court', 'tribunal'],
        ]),
        order('The police arrested two men last night.', 'La policía arrestó a dos hombres anoche.'),
        listen('She was found innocent because there was no evidence.'),
      ],
      exam: [
        mc('Elige la correcta:', ['Two men robbed the bank.', 'Two men stole the bank.', 'Two men burgled the bank of money.', 'Two men thieved the bank.']),
        mc('Robar en una tienda:', ['shoplifting', 'burglary', 'fraud', 'vandalism']),
        mc('Colocación correcta:', ['commit a crime', 'do a crime', 'make a crime', 'take a crime']),
        mc('Elige la correcta:', ['There is not enough evidence.', 'There are not enough evidences.', 'There is not enough an evidence.', 'There are not enough evidence.']),
        mc('"Jury" es…', ['jurado', 'juez', 'juramento', 'jurisdicción']),
        fill('Someone broke ___ our house while we were on holiday.', 'into'),
        fill('She was found guilty ___ fraud.', 'of'),
        fill('A ___ saw the accident and called the police. (testigo)', 'witness'),
        fill('The case went to ___ last month. (juicio)', 'trial'),
        match([
          ['thief', 'ladrón'],
          ['innocent', 'inocente'],
          ['arrest', 'arrestar'],
          ['sentence', 'condena'],
        ]),
        order('He was fined for driving too fast.', 'Lo multaron por manejar demasiado rápido.'),
        listen('The judge sentenced him to three years in prison.'),
      ],
    },
  ],
  [
    'b2-discourse-markers',
    {
      id: 'b2-presentations',
      level: 'B2',
      title: 'Giving a presentation',
      titleEs: 'Dar una presentación',
      category: 'skills',
      summary: "Today I'm going to talk about… Let's move on to… As you can see from this chart… To sum up…",
      goal: 'Estructurar y dar una presentación clara, y manejar preguntas del público.',
      lesson: [
        {
          title: 'Abrir',
          examples: [
            ex("Good morning, everyone. Thanks for coming.", 'Buenos días a todos. Gracias por venir.'),
            ex("Today I'm going to talk about our sales results.", 'Hoy voy a hablar de nuestros resultados de ventas.'),
            ex("I've divided my talk into three parts.", 'He dividido mi charla en tres partes.'),
            ex("Please feel free to ask questions at the end.", 'Siéntanse libres de hacer preguntas al final.'),
          ],
        },
        {
          title: 'Guiar al público',
          points: [
            "Pasar de tema: **Let's move on to… / Turning now to…**",
            "Volver atrás: **As I mentioned earlier…**",
            "Gráficas: **As you can see from this chart… / This graph shows…**",
            "Detallar: **Let me give you an example. / To put it another way…**",
            "Tendencias: sales **rose / increased / went up** (subieron), **fell / dropped / went down** (bajaron), **remained stable** (se mantuvieron).",
            "Matices: **sharply / dramatically** (fuerte), **slightly / gradually** (poco a poco).",
          ],
        },
        {
          title: 'Cerrar y responder preguntas',
          examples: [
            ex("To sum up, we need to invest more in online sales.", 'En resumen, necesitamos invertir más en ventas en línea.'),
            ex("That brings me to the end of my presentation.", 'Con esto llego al final de mi presentación.'),
            ex("That's a good question.", 'Buena pregunta.'),
            ex("I'm not sure, but I'll find out and get back to you.", 'No estoy seguro, pero lo averiguo y te respondo.'),
          ],
        },
      ],
      vocab: vocab(`
        presentation | presentación
        audience | público
        slide | diapositiva | On the next slide you can see the results.
        chart | gráfica
        move on | pasar a otro tema
        sum up | resumir
        point out | señalar | I'd like to point out one thing.
        rise | subir / aumento
        fall | bajar / caída
        sharply | bruscamente
        slightly | ligeramente
        get back to | responder más tarde | I'll get back to you on that.
        handout | material impreso
      `),
      practice: [
        mc("Let's move ___ to the next point.", ['on', 'up', 'out', 'over']),
        mc('Para cerrar la presentación:', ['To sum up,', 'First of all,', "Let's move on to", 'As you can see,']),
        mc('"Sales rose sharply" significa…', ['las ventas subieron mucho', 'las ventas bajaron poco', 'las ventas se mantuvieron', 'las ventas subieron un poco']),
        mc('No sabes la respuesta a una pregunta. Dices:', ["I'm not sure, but I'll get back to you.", "I don't know. Next.", 'Bad question.', 'Ask somebody else.']),
        fill('As you can ___ from this chart, profits doubled.', 'see'),
        fill("I'd like to ___ out an important detail.", 'point'),
        fill('Prices increased ___ last year, by only 1%. (ligeramente)', 'slightly'),
        match([
          ['audience', 'público'],
          ['slide', 'diapositiva'],
          ['chart', 'gráfica'],
          ['handout', 'material impreso'],
        ]),
        order("Today I'm going to talk about our new project.", 'Hoy voy a hablar de nuestro nuevo proyecto.'),
        listen("That brings me to the end of my presentation. Are there any questions?"),
      ],
      exam: [
        mc('Para pasar a otra sección:', ['Turning now to the budget…', 'To sum up the budget…', 'Thanks for coming to the budget…', 'That is the end of the budget…']),
        mc('"Remained stable" significa…', ['se mantuvo estable', 'subió de golpe', 'bajó un poco', 'desapareció']),
        mc('Elige la correcta:', ["I've divided my talk into three parts.", "I've divided my talk in three parts of.", "I've divide my talk into three parts.", "I divided my talk on three parts."]),
        mc('"As I mentioned earlier" sirve para…', ['referirte a algo que ya dijiste', 'cerrar la presentación', 'pedir preguntas', 'presentar una gráfica']),
        mc('Sinónimo de "went down":', ['fell', 'rose', 'increased', 'grew']),
        fill('Please feel ___ to interrupt me if you have questions.', 'free'),
        fill('Let me give you an ___. (ejemplo)', 'example'),
        fill("I'll find out and get ___ to you tomorrow.", 'back'),
        fill('Our profits fell ___ in March, by almost 40%. (bruscamente)', ['sharply', 'dramatically']),
        match([
          ['sum up', 'resumir'],
          ['rise', 'subir'],
          ['fall', 'bajar'],
          ['move on', 'pasar a otro tema'],
        ]),
        order("Let's move on to the next slide.", 'Pasemos a la siguiente diapositiva.'),
        listen('As you can see from this graph, sales rose gradually over the year.'),
      ],
    },
  ],
  [
    'b2-formal-register',
    {
      id: 'b2-cv-cover-letter',
      level: 'B2',
      title: 'CVs and cover letters',
      titleEs: 'Currículum y carta de presentación',
      category: 'skills',
      summary: "I am writing to apply for… I have extensive experience in… I would welcome the opportunity to…",
      goal: 'Escribir una carta de presentación formal y describir tu experiencia en un currículum.',
      lesson: [
        {
          title: 'La estructura de una carta de presentación',
          points: [
            '**Saludo**: *Dear Ms Smith,* (si sabes el nombre) o *Dear Hiring Manager,*',
            '**Párrafo 1, motivo**: qué puesto solicitas y dónde lo viste.',
            '**Párrafo 2, experiencia**: lo más relevante para el puesto, con logros.',
            '**Párrafo 3, por qué tú y por qué ellos**: qué aportas y qué te atrae de la empresa.',
            '**Cierre**: disponibilidad y agradecimiento. *Yours sincerely,* (con nombre) / *Yours faithfully,* (sin nombre, británico). En EE. UU.: *Sincerely,*',
          ],
        },
        {
          title: 'Frases útiles',
          examples: [
            ex('I am writing to apply for the position of Marketing Assistant, as advertised on your website.', 'Le escribo para solicitar el puesto de asistente de marketing anunciado en su página web.'),
            ex('I have extensive experience in project management.', 'Tengo amplia experiencia en gestión de proyectos.'),
            ex('In my current role, I am responsible for a team of eight.', 'En mi puesto actual soy responsable de un equipo de ocho personas.'),
            ex('I would welcome the opportunity to discuss my application further.', 'Agradecería la oportunidad de hablar más sobre mi solicitud.'),
            ex('Please find my CV attached.', 'Adjunto mi currículum.'),
          ],
          tip: 'En una carta formal evita contracciones (*I am*, no *I\'m*) y palabras como *stuff*, *get*, *a lot of*.',
        },
        {
          title: 'El currículum: verbos de acción',
          body: 'En la sección de experiencia, empieza cada punto con un verbo fuerte en pasado y, si puedes, con un número.',
          examples: [
            ex('Managed a budget of 200,000 dollars.', 'Administré un presupuesto de 200 000 dólares.'),
            ex('Increased online sales by 30% in one year.', 'Aumenté las ventas en línea un 30% en un año.'),
            ex('Trained and supervised new staff.', 'Capacité y supervisé al personal nuevo.'),
          ],
          tip: 'En inglés británico se dice **CV**; en EE. UU., **résumé** (o *resume*).',
        },
      ],
      vocab: vocab(`
        CV | currículum
        cover letter | carta de presentación
        position | puesto
        apply for | solicitar
        advertised | anunciado
        extensive | amplio | extensive knowledge of Excel
        current role | puesto actual
        achievement | logro
        references | referencias
        attached | adjunto
        fluent | con fluidez | fluent in Spanish and English
        available | disponible
        supervise | supervisar
        degree | título universitario
      `),
      practice: [
        mc('I am writing to apply ___ the position of receptionist.', ['for', 'to', 'at', 'on']),
        mc('Cierre formal si NO sabes el nombre (británico):', ['Yours faithfully,', 'Yours sincerely,', 'Love,', 'Cheers,']),
        mc('"Résumé" en inglés americano es…', ['currículum', 'resumen', 'reanudar', 'carta']),
        mc('Frase formal adecuada:', ['I have extensive experience in sales.', "I've got loads of experience in sales.", 'I did sales stuff a lot.', 'Sales is my thing, you know.']),
        fill('Please find my CV ___. (adjunto)', 'attached'),
        fill("I am ___ in English, Spanish and French. (con fluidez)", 'fluent'),
        fill('I would ___ the opportunity to meet you in person. (agradecería)', 'welcome'),
        match([
          ['position', 'puesto'],
          ['achievement', 'logro'],
          ['degree', 'título universitario'],
          ['references', 'referencias'],
        ]),
        order('I am available for an interview at any time.', 'Estoy disponible para una entrevista en cualquier momento.'),
        listen('In my current role, I am responsible for customer accounts.'),
      ],
      exam: [
        mc('Saludo formal si NO sabes el nombre:', ['Dear Hiring Manager,', 'Hi there,', 'Hello friend,', 'Dear Mister,']),
        mc('Verbo de acción para un currículum:', ['Managed', 'Was doing', 'Used to be', 'Got']),
        mc('Elige la frase más formal:', ['I am writing to enquire about the vacancy.', "I'm just writing to ask about the job.", 'Hey, is the job still free?', "I wanna know about the job."]),
        mc('"As advertised on your website" significa…', ['como se anunció en su página web', 'como recomendaron en su página', 'como dice la publicidad', 'como aparece en mi página']),
        mc('Cierre formal si sabes el nombre (británico):', ['Yours sincerely,', 'Yours faithfully,', 'Best wishes, mate,', 'See you,']),
        fill('I am writing to apply for the ___ of Sales Manager. (puesto)', 'position'),
        fill('I have a ___ in Business Administration. (título)', 'degree'),
        fill('___ online sales by 25% in 2023. (Aumenté)', 'Increased'),
        fill('I look forward to ___ from you.', 'hearing'),
        match([
          ['supervise', 'supervisar'],
          ['extensive', 'amplio'],
          ['available', 'disponible'],
          ['cover letter', 'carta de presentación'],
        ]),
        order('I would welcome the opportunity to discuss my application.', 'Agradecería la oportunidad de hablar sobre mi solicitud.'),
        listen('I am writing to apply for the position of graphic designer.'),
      ],
    },
  ],
];
