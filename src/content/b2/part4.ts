import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part4: Unit[] = [
  {
    id: 'b2-phrasal-verbs',
    level: 'B2',
    title: 'Phrasal verbs for work, relationships and problems',
    titleEs: 'Phrasal verbs: trabajo, relaciones y problemas',
    category: 'vocabulary',
    summary: 'come up with, put up with, look into, fall out, bring up, turn out',
    goal: 'Usar phrasal verbs de nivel intermedio-alto en contexto.',
    lesson: [
      {
        title: 'Phrasal verbs de tres palabras',
        body: 'Son siempre **inseparables**: el objeto va al final.',
        table: {
          head: ['Phrasal verb', 'Significado', 'Ejemplo'],
          rows: [
            ['come up with', 'idear, ocurrírsele', 'She **came up with** a great idea.'],
            ['put up with', 'aguantar, tolerar', "I can't **put up with** this noise."],
            ['look forward to', 'esperar con ganas', "I'm **looking forward to** the holidays."],
            ['get away with', 'salirse con la suya', "He cheated and **got away with** it."],
            ['run out of', 'quedarse sin', "We've **run out of** coffee."],
            ['catch up with', 'ponerse al día / alcanzar', "Let's meet and **catch up**."],
            ['cut down on', 'reducir el consumo', "I'm **cutting down on** sugar."],
          ],
        },
      },
      {
        title: 'Relaciones y trabajo',
        points: [
          '*fall out (with)*: pelearse · *make up*: reconciliarse · *break up*: terminar una relación',
          '*bring up*: criar / sacar un tema · *take after*: parecerse (a un familiar) · *count on*: contar con',
          '*look into*: investigar · *set up*: fundar · *take over*: tomar el control · *lay off*: despedir (por recorte)',
          '*turn out*: resultar · *work out*: resolver / hacer ejercicio · *sort out*: arreglar, solucionar',
        ],
        examples: [
          ex('She takes after her mother.', 'Se parece a su mamá.'),
          ex("They fell out last year but they've made up now.", 'Se pelearon el año pasado, pero ya se reconciliaron.'),
          ex("The company laid off 200 workers.", 'La empresa despidió a 200 trabajadores.'),
        ],
      },
    ],
    vocab: vocab(`
      come up with | idear
      put up with | aguantar
      get away with | salirse con la suya
      catch up | ponerse al día
      cut down on | reducir
      fall out | pelearse
      make up | reconciliarse
      break up | terminar (una relación)
      bring up | criar / sacar un tema
      take after | parecerse a
      count on | contar con
      look into | investigar
      lay off | despedir (por recorte)
      take over | tomar el control
      sort out | solucionar
      turn out | resultar
    `),
    practice: [
      mc("I can't ___ with his rudeness any longer.", ['put up', 'put down', 'get on', 'come up']),
      mc('Who ___ up with the idea for the project?', ['came', 'brought', 'put', 'caught']),
      mc('She really ___ after her father. They have the same eyes.', ['takes', 'looks', 'gets', 'comes']),
      mc('The police are ___ into the robbery.', ['looking', 'taking', 'putting', 'getting']),
      fill("Jenny and her boyfriend broke ___ last week.", 'up'),
      fill("I'm trying to cut ___ on coffee.", 'down'),
      fill("Don't worry, we'll sort it ___.", 'out'),
      match([
        ['fall out', 'pelearse'],
        ['make up', 'reconciliarse'],
        ['bring up', 'criar'],
        ['count on', 'contar con'],
        ['lay off', 'despedir por recorte'],
      ]),
      order("I'm really looking forward to meeting your family.", 'Tengo muchas ganas de conocer a tu familia.'),
      listen('The party turned out to be really fun.'),
    ],
    exam: [
      mc("He never does his homework, but he always ___ with it!", ['gets away', 'gets on', 'puts up', 'comes up']),
      mc("A big company ___ the small business last year.", ['took over', 'took after', 'took up', 'looked into']),
      mc('I was ___ in a small village in Oaxaca.', ['brought up', 'brought out', 'grown on', 'taken after']),
      mc("We haven't seen each other for ages. Let's meet and ___.", ['catch up', 'make up', 'break up', 'set up']),
      mc("You can always ___ me. I'll help you.", ['count on', 'count with', 'take after', 'put up']),
      fill('The weather turned ___ to be lovely.', 'out'),
      fill('She set ___ her own company when she was 25.', 'up'),
      fill("We've run out ___ milk.", 'of'),
      fill("They had a big argument but they've made ___ now.", 'up'),
      match([
        ['look into', 'investigar'],
        ['sort out', 'solucionar'],
        ['take over', 'tomar el control'],
        ['come up with', 'idear'],
      ]),
      order("Please don't bring up that topic at dinner.", 'Por favor, no saques ese tema en la cena.'),
      listen("I can't put up with this noise anymore."),
    ],
  },
  {
    id: 'b2-discourse-markers',
    level: 'B2',
    title: 'Discourse markers and opinion essays',
    titleEs: 'Marcadores del discurso y ensayos de opinión',
    category: 'skills',
    summary: 'On the one hand…, Furthermore, Nevertheless, To sum up; essay structure',
    goal: 'Organizar argumentos al hablar y al escribir un ensayo.',
    lesson: [
      {
        title: 'Marcadores por función',
        table: {
          head: ['Función', 'Marcadores'],
          rows: [
            ['Añadir', 'Furthermore, Moreover, In addition, What is more'],
            ['Contrastar', 'However, Nevertheless, On the other hand, Whereas, While'],
            ['Dar ejemplos', 'For instance, For example, such as'],
            ['Causa / resultado', 'Consequently, As a result, Therefore, Due to'],
            ['Opinión', 'In my opinion, Personally, I strongly believe that, As far as I\'m concerned'],
            ['Concluir', 'To sum up, In conclusion, All things considered, Overall'],
          ],
        },
        tip: '*whereas* une dos frases que contrastan: *Ana loves sport, **whereas** her sister hates it.*',
      },
      {
        title: 'Estructura de un ensayo de opinión',
        points: [
          '**Introducción**: presenta el tema y tu postura. *Nowadays, many people believe that…*',
          '**Párrafo 1**: primer argumento + ejemplo.',
          '**Párrafo 2**: segundo argumento + ejemplo.',
          '**Párrafo 3**: argumento contrario y por qué no te convence. *Some people argue that… However, …*',
          '**Conclusión**: resume y repite tu opinión con otras palabras.',
        ],
      },
      {
        title: 'Marcadores en conversación',
        points: [
          '*Actually* (en realidad), *Anyway* (en fin), *By the way* (por cierto), *As I was saying* (como te decía)',
          '*To be honest*, *Basically*, *I mean* (o sea), *Mind you* (aunque, eso sí)',
        ],
        examples: [ex('Actually, I think you\'re wrong.', 'En realidad, creo que te equivocas.')],
      },
    ],
    vocab: vocab(`
      furthermore | además
      nevertheless | no obstante
      whereas | mientras que
      consequently | en consecuencia
      for instance | por ejemplo
      to sum up | en resumen
      all things considered | considerándolo todo
      as far as I'm concerned | en lo que a mí respecta
      argue | argumentar
      advantage | ventaja
      drawback | desventaja
      issue | asunto / problema
      actually | en realidad
      to be honest | para ser honesto
    `),
    practice: [
      mc("The flat is small. ___, it's in a great location.", ['Nevertheless', 'Furthermore', 'For instance', 'Consequently']),
      mc("Public transport is cheap. ___, it's good for the environment.", ['Moreover', 'However', 'Whereas', 'Nevertheless']),
      mc('Some animals, ___ dolphins, are very intelligent.', ['such as', 'for instance as', 'whereas', 'moreover']),
      mc('___, I think the advantages outweigh the drawbacks.', ['All things considered', 'For instance', 'Whereas', 'Furthermore of']),
      fill('I like the city, ___ my wife prefers the countryside. (mientras que)', 'whereas'),
      fill('He didn\'t study. ___, he failed. (en consecuencia)', ['Consequently', 'As a result', 'Therefore']),
      fill("___ far as I'm concerned, it's a waste of money.", 'As'),
      match([
        ['furthermore', 'añadir'],
        ['nevertheless', 'contrastar'],
        ['for instance', 'dar un ejemplo'],
        ['to sum up', 'concluir'],
      ]),
      order('On the one hand, technology makes life easier.', 'Por un lado, la tecnología facilita la vida.'),
      listen('To be honest, I completely disagree with that idea.'),
    ],
    exam: [
      mc('Elige el mejor marcador para concluir:', ['In conclusion,', 'For example,', 'Moreover,', 'Whereas,']),
      mc('Working from home saves time. On the other ___, it can be lonely.', ['hand', 'side', 'way', 'part']),
      mc('Elige la correcta:', ['Many people, for instance my parents, prefer cash.', 'Many people, for instance of my parents, prefer cash.', 'Many people, whereas my parents, prefer cash.', 'Many people, moreover my parents, prefer cash.']),
      mc("___, I've never been there. I just read about it. (en realidad)", ['Actually', 'Eventually', 'Currently', 'Consequently']),
      mc('One major ___ of living in a city is the pollution.', ['drawback', 'advantage', 'issue of good', 'benefit']),
      fill('Some people ___ that social media is harmful. (argumentan)', 'argue'),
      fill('___ addition, it is much cheaper.', 'In'),
      fill('___, I believe that education should be free. (Personalmente)', 'Personally'),
      fill('To ___ up, there are pros and cons.', 'sum'),
      match([
        ['advantage', 'ventaja'],
        ['drawback', 'desventaja'],
        ['issue', 'asunto'],
        ['consequently', 'en consecuencia'],
      ]),
      order('In my opinion, the benefits are greater than the risks.', 'En mi opinión, los beneficios son mayores que los riesgos.'),
      listen('Furthermore, it helps people save money.'),
    ],
  },
  {
    id: 'b2-idioms',
    level: 'B2',
    title: 'Common idioms and expressions',
    titleEs: 'Modismos y expresiones comunes',
    category: 'vocabulary',
    summary: "a piece of cake, break the ice, under the weather, cost an arm and a leg",
    goal: 'Entender y usar los modismos que más escucharás.',
    lesson: [
      {
        title: '¿Qué es un modismo (idiom)?',
        body: 'Una expresión cuyo significado no se deduce de las palabras: *It\'s raining cats and dogs* = está lloviendo a cántaros. Úsalos en contextos informales y sin exagerar.',
      },
      {
        title: 'Modismos frecuentes',
        table: {
          head: ['Modismo', 'Significado'],
          rows: [
            ['a piece of cake', 'pan comido, muy fácil'],
            ['break the ice', 'romper el hielo'],
            ['under the weather', 'un poco enfermo'],
            ['cost an arm and a leg', 'costar un ojo de la cara'],
            ['hit the nail on the head', 'dar en el clavo'],
            ['once in a blue moon', 'muy de vez en cuando'],
            ['the last straw', 'la gota que derramó el vaso'],
            ['let the cat out of the bag', 'revelar un secreto'],
            ['call it a day', 'dar por terminado (el trabajo del día)'],
            ['get cold feet', 'echarse para atrás (por nervios)'],
            ['on the same page', 'de acuerdo, en sintonía'],
            ['in hot water', 'en problemas'],
          ],
        },
      },
      {
        title: 'Equivalentes en español',
        examples: [
          ex('Kill two birds with one stone.', 'Matar dos pájaros de un tiro.'),
          ex("Don't judge a book by its cover.", 'Las apariencias engañan.'),
          ex('Better late than never.', 'Más vale tarde que nunca.'),
          ex('Actions speak louder than words.', 'Hechos son amores y no buenas razones.'),
        ],
      },
    ],
    vocab: vocab(`
      a piece of cake | pan comido
      break the ice | romper el hielo
      under the weather | algo enfermo
      cost an arm and a leg | costar un ojo de la cara
      hit the nail on the head | dar en el clavo
      once in a blue moon | muy de vez en cuando
      the last straw | la gota que derramó el vaso
      let the cat out of the bag | revelar un secreto
      call it a day | terminar por hoy
      get cold feet | echarse para atrás
      in hot water | en problemas
      on the same page | en sintonía
      raining cats and dogs | lloviendo a cántaros
    `),
    practice: [
      mc('The exam was ___. I finished in 20 minutes.', ['a piece of cake', 'the last straw', 'under the weather', 'in hot water']),
      mc("I'm feeling a bit ___ today. I think I've got a cold.", ['under the weather', 'on the same page', 'a piece of cake', 'cold feet']),
      mc('That new car must have cost ___!', ['an arm and a leg', 'a piece of cake', 'cats and dogs', 'a blue moon']),
      mc('I only see my cousins once in a ___ moon.', ['blue', 'full', 'new', 'red']),
      fill("It's late and we're tired. Let's call it a ___.", 'day'),
      fill('She told a joke to break the ___.', 'ice'),
      fill("You've hit the nail on the ___!", 'head'),
      match([
        ['let the cat out of the bag', 'revelar un secreto'],
        ['get cold feet', 'echarse para atrás'],
        ['in hot water', 'en problemas'],
        ['the last straw', 'la gota que derramó el vaso'],
      ]),
      order("It's raining cats and dogs outside.", 'Está lloviendo a cántaros afuera.'),
      listen('Better late than never!'),
    ],
    exam: [
      mc('He was going to propose, but he got ___ and didn\'t do it.', ['cold feet', 'hot water', 'a blue moon', 'the ice']),
      mc("Being late again was ___. I've fired him.", ['the last straw', 'a piece of cake', 'under the weather', 'the same page']),
      mc('"Kill two birds with one stone" means:', ['hacer dos cosas con una sola acción', 'ser cruel con los animales', 'tener mala suerte', 'perder el tiempo']),
      mc("If your boss finds out, you'll be in ___ water.", ['hot', 'cold', 'deep', 'blue']),
      mc('Before we start, let\'s make sure we\'re all on the same ___.', ['page', 'book', 'side', 'line']),
      fill("Don't judge a book by its ___.", 'cover'),
      fill('Who let the cat out of the ___? It was supposed to be a surprise!', 'bag'),
      fill('Actions speak ___ than words.', 'louder'),
      fill("It's a ___ of cake. Anyone can do it.", 'piece'),
      match([
        ['under the weather', 'algo enfermo'],
        ['once in a blue moon', 'muy de vez en cuando'],
        ['hit the nail on the head', 'dar en el clavo'],
        ['call it a day', 'terminar por hoy'],
      ]),
      order('Learning a language is not a piece of cake.', 'Aprender un idioma no es pan comido.'),
      listen("He's in hot water with his boss again."),
    ],
  },
  {
    id: 'b2-formal-register',
    level: 'B2',
    title: 'Formal and informal register: emails and letters',
    titleEs: 'Registro formal e informal: correos y cartas',
    category: 'skills',
    summary: "Dear Sir or Madam, I am writing to…, I look forward to hearing from you",
    goal: 'Adaptar tu inglés a situaciones formales: quejas, solicitudes y correos de trabajo.',
    lesson: [
      {
        title: 'Formal vs. informal',
        table: {
          head: ['Informal', 'Formal'],
          rows: [
            ['Hi Tom,', 'Dear Mr Smith, / Dear Sir or Madam,'],
            ["I'm writing because…", 'I am writing to enquire about / complain about / apply for…'],
            ['Can you…?', 'I would be grateful if you could… / Could you possibly…?'],
            ['I want…', 'I would like… / I would appreciate…'],
            ['Sorry about…', 'I apologise for… / Please accept my apologies for…'],
            ['get', 'receive / obtain'],
            ['ask', 'enquire'],
            ['tell', 'inform'],
            ['Write soon!', 'I look forward to hearing from you.'],
            ['Love, / See you,', 'Yours faithfully, (sin nombre) / Yours sincerely, (con nombre) / Kind regards,'],
          ],
        },
        tip: 'En formal, evita contracciones (*I am*, no *I\'m*) y phrasal verbs muy coloquiales.',
      },
      {
        title: 'Frases útiles',
        examples: [
          ex('I am writing with regard to your advertisement.', 'Le escribo en relación con su anuncio.'),
          ex('Please find attached my CV.', 'Adjunto mi currículum.'),
          ex('I would be grateful if you could send me more information.', 'Le agradecería que me enviara más información.'),
          ex('Should you have any questions, please do not hesitate to contact me.', 'Si tiene alguna pregunta, no dude en contactarme.'),
        ],
      },
    ],
    vocab: vocab(`
      enquire | informarse / preguntar (formal)
      regarding | en relación con
      attached | adjunto
      apologise | disculparse
      grateful | agradecido
      appreciate | agradecer / apreciar
      inconvenience | molestia / inconveniente
      refund | reembolso
      apply for | solicitar
      position | puesto
      hesitate | dudar
      Yours faithfully | Atentamente (sin nombre)
      Yours sincerely | Atentamente (con nombre)
      Kind regards | Saludos cordiales
    `),
    practice: [
      mc('Elige el saludo formal cuando no sabes el nombre:', ['Dear Sir or Madam,', 'Hi there,', 'Hello friend,', 'Dear Mr,']),
      mc('I am writing to ___ about the price of the course.', ['enquire', 'ask you', 'know', 'questioning']),
      mc('I would be ___ if you could reply soon.', ['grateful', 'thankful you', 'happy of', 'thanks']),
      mc('Please find ___ my CV.', ['attached', 'attaching', 'attach', 'in attach']),
      fill('I look forward to ___ from you.', 'hearing'),
      fill('Please do not ___ to contact me. (dude)', 'hesitate'),
      fill('We apologise for any ___ caused. (molestia)', 'inconvenience'),
      match([
        ['ask', 'enquire'],
        ['get', 'receive'],
        ['tell', 'inform'],
        ['want', 'would like'],
      ]),
      order('I am writing to apply for the position of manager.', 'Le escribo para solicitar el puesto de gerente.'),
      listen('I would appreciate it if you could call me back.'),
    ],
    exam: [
      mc('If you start with "Dear Sir or Madam", you finish with:', ['Yours faithfully,', 'Yours sincerely,', 'Love,', 'See you soon,']),
      mc('Elige la frase más formal:', ['I would like to request a refund.', 'I want my money back.', 'Give me my money back, please.', "I'd love my money back."]),
      mc('I am writing ___ regard to your letter of 5 May.', ['with', 'in', 'on', 'for']),
      mc('Elige la frase INFORMAL:', ['Thanks a lot for your email!', 'Thank you for your letter.', 'I am grateful for your prompt reply.', 'I appreciate your assistance.']),
      mc('___ you require further information, please contact me.', ['Should', 'Would', 'If you', 'Could']),
      fill('I would like to apply ___ the position of sales assistant.', 'for'),
      fill('I am writing to ___ about the poor service. (quejarme)', 'complain'),
      fill('Please accept my ___ for the delay. (disculpas)', 'apologies'),
      fill('I would ___ it if you could send me a brochure. (agradecería)', 'appreciate'),
      match([
        ['Dear Ms López,', 'Yours sincerely,'],
        ['Dear Sir or Madam,', 'Yours faithfully,'],
        ['Hi Ana,', 'Love,'],
        ['Dear team,', 'Kind regards,'],
      ]),
      order('I look forward to hearing from you soon.', 'Quedo a la espera de su respuesta.'),
      listen('Please find attached the documents you requested.'),
    ],
  },
];
