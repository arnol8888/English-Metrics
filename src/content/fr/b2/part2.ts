import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part2: Unit[] = [
  {
    id: 'fr-b2-cause-consequence',
    level: 'B2',
    title: 'La cause, la conséquence et le but',
    titleEs: 'Causa, consecuencia y finalidad: puisque, si bien que, de sorte que, afin de',
    category: 'grammar',
    summary: 'Los conectores lógicos de nivel avanzado y qué modo verbal pide cada uno',
    goal: 'Explicar por qué pasa algo, qué consecuencias tiene y con qué fin, con precisión.',
    keywords: ['causa', 'consecuencia', 'finalidad', 'porque', 'por eso', 'para que', 'puisque', 'grâce à'],
    lesson: [
      {
        title: 'La causa',
        table: {
          head: ['Conector', 'Matiz', 'Ejemplo'],
          rows: [
            ['`parce que`', 'neutro, responde a pourquoi', "Je reste parce qu'il pleut."],
            ['`puisque`', 'causa conocida por todos', 'Puisque tu es là, aide-moi.'],
            ['`comme`', 'al inicio de la frase', "Comme il était tard, je suis parti."],
            ['`étant donné que / vu que`', 'formal', "Vu que le magasin est fermé, on rentre."],
            ['`grâce à` + sust.', 'causa positiva', "Grâce à toi, j'ai réussi."],
            ['`à cause de` + sust.', 'causa negativa', 'À cause de la grève, il est en retard.'],
            ['`faute de` + sust.', 'por falta de', 'Faute de temps, on a annulé.'],
          ],
        },
      },
      {
        title: 'La consecuencia',
        points: [
          '*donc, alors, c\'est pourquoi, par conséquent, c\'est pour ça que*.',
          '*si bien que / de sorte que* + indicativo: *Il a beaucoup plu, **si bien que** la route est fermée.*',
          '*tellement / si* + adjetivo + *que*: *Il était **si** fatigué **qu\'**il s\'est endormi.*',
          '*tant de / tellement de* + sustantivo + *que*: *Il y avait **tant de** monde **qu\'**on n\'a pas pu entrer.*',
        ],
      },
      {
        title: 'La finalidad (le but)',
        points: [
          '*pour / afin de* + **infinitivo** (mismo sujeto): *J\'économise **pour** voyager.*',
          '*pour que / afin que* + **subjuntivo** (otro sujeto): *Je t\'explique **pour que** tu comprennes.*',
          '*de peur de* + infinitivo / *de peur que* + subjuntivo: *Je pars tôt **de peur de** rater le train.*',
          '*de façon à / de manière à* + infinitivo: *Parle fort **de manière à** être entendu.*',
        ],
        examples: [
          ex("Grâce à ton aide, j'ai fini à temps.", 'Gracias a tu ayuda, terminé a tiempo.'),
          ex("J'apprends le français afin de travailler à Montréal.", 'Aprendo francés para trabajar en Montreal.'),
        ],
      },
    ],
    vocab: vocab(`
      puisque | ya que (causa evidente) | Puisque tu insistes…
      vu que | dado que | Vu qu'il pleut…
      grâce à | gracias a | Grâce à toi.
      à cause de | por culpa de | À cause du bruit.
      faute de | por falta de | Faute d'argent.
      si bien que | de modo que | Il a plu, si bien que…
      par conséquent | por consiguiente | Par conséquent, on annule.
      tellement | tan / tanto | Tellement fatigué que…
      afin de | con el fin de | Afin de réussir.
      de peur de | por miedo a | De peur de tomber.
      la grève | la huelga | Il y a une grève des trains.
      annuler | cancelar | Le concert est annulé.
      économiser | ahorrar | J'économise pour partir.
      s'endormir | dormirse | Il s'est endormi.
      le but | la finalidad, el objetivo | Quel est ton but?
    `),
    practice: [
      mc('___ la grève, le train est en retard.', ['À cause de', 'Grâce à', 'Puisque', 'Parce que']),
      mc('___ toi, j\'ai réussi!', ['Grâce à', 'À cause de', 'Faute de', 'Vu que']),
      mc("Je t'explique pour que tu ___.", ['comprennes', 'comprends', 'comprendre', 'comprendras']),
      fill("Il était ___ fatigué qu'il s'est endormi. (tan)", 'si'),
      fill("___ de temps, on a annulé. (por falta)", 'Faute'),
      fill("J'économise ___ voyager. (para)", 'pour'),
      fill("Il y avait ___ de monde qu'on n'a pas pu entrer. (tanta)", 'tant'),
      match([
        ['la grève', 'la huelga'],
        ['annuler', 'cancelar'],
        ['économiser', 'ahorrar'],
        ['le but', 'el objetivo'],
      ]),
      order("Grâce à ton aide, j'ai fini à temps.", 'Gracias a tu ayuda, terminé a tiempo.'),
      listen("Puisque tu es là, aide-moi."),
    ],
    exam: [
      mc("___ il était tard, je suis rentré. (al inicio)", ['Comme', 'Car', 'Puisque que', 'Grâce à']),
      mc('*Afin de* va seguido de…', ['infinitivo', 'subjuntivo', 'indicativo', 'sustantivo']),
      mc("Il a neigé, ___ les routes sont fermées.", ['si bien que', 'afin que', 'bien que', 'pour que']),
      mc("Je pars tôt de peur ___ rater le train.", ['de', 'que', 'à', 'pour']),
      fill("___ qu'il pleut, on reste ici. (dado que)", 'Vu'),
      fill("Parle fort de ___ à être entendu.", 'manière'),
      fill("Je répète afin que tout le monde ___. (comprendre)", 'comprenne'),
      fill("Le concert a été ___ à cause de la pluie. (cancelado)", 'annulé'),
      fill("___ conséquent, la réunion est reportée.", 'Par'),
      order("J'apprends le français afin de travailler à Montréal.", 'Aprendo francés para trabajar en Montreal.'),
      match([
        ['puisque', 'ya que'],
        ['faute de', 'por falta de'],
        ['si bien que', 'de modo que'],
        ['de peur de', 'por miedo a'],
      ]),
      listen("À cause de la grève, il est en retard."),
    ],
  },
  {
    id: 'fr-b2-relatifs-composes',
    level: 'B2',
    title: 'Les pronoms relatifs composés',
    titleEs: 'Los relativos compuestos: lequel, auquel, duquel',
    category: 'grammar',
    summary: 'Preposición + lequel / laquelle / lesquels, y sus contracciones con à y de',
    goal: 'Unir ideas después de una preposición, como en "la razón por la cual".',
    keywords: ['relativos', 'lequel', 'auquel', 'duquel', 'el cual', 'por el cual', 'preposición'],
    lesson: [
      {
        title: 'Lequel y sus formas',
        body: 'Después de una **preposición** (avec, pour, sans, sur, dans, parmi…) se usa *lequel*, que concuerda con lo que sustituye.',
        table: {
          head: ['', 'Singular', 'Plural'],
          rows: [
            ['masculino', 'lequel', 'lesquels'],
            ['femenino', 'laquelle', 'lesquelles'],
          ],
        },
        examples: [
          ex("C'est le stylo avec lequel j'écris.", 'Es la pluma con la que escribo.'),
          ex('La raison pour laquelle je suis venu…', 'La razón por la cual vine…'),
          ex('Les amis sans lesquels je serais perdu.', 'Los amigos sin los cuales estaría perdido.'),
        ],
      },
      {
        title: 'Contracciones con à y de',
        table: {
          head: ['', 'à + lequel', 'de + lequel (tras locución)'],
          rows: [
            ['masc. sing.', '`auquel`', '`duquel`'],
            ['fem. sing.', '`à laquelle`', '`de laquelle`'],
            ['masc. plur.', '`auxquels`', '`desquels`'],
            ['fem. plur.', '`auxquelles`', '`desquelles`'],
          ],
        },
        points: [
          'Con *penser à, réfléchir à, participer à*: *Le projet **auquel** je participe.*',
          '*duquel* aparece tras locuciones como *à côté de, près de, au milieu de*: *Le parc **près duquel** j\'habite.* Con un simple *de*, mejor *dont*.',
          'Para **personas**, se puede usar *qui* tras preposición: *La femme **avec qui** je travaille.*',
        ],
        tip: 'Recuerda: *où* puede reemplazar a *dans lequel* para lugares: *La maison **où** / **dans laquelle** j\'ai grandi.*',
      },
    ],
    vocab: vocab(`
      lequel | el cual | Le stylo avec lequel j'écris.
      laquelle | la cual | La raison pour laquelle…
      auquel | al cual | Le film auquel je pense.
      duquel | del cual | Le parc près duquel j'habite.
      la raison | la razón | Pour quelle raison?
      participer à | participar en | Le concours auquel je participe.
      parmi | entre (varios) | Parmi lesquels…
      grâce auquel | gracias al cual | Le logiciel grâce auquel…
      le concours | el concurso | Gagner un concours.
      l'entreprise | la empresa | L'entreprise pour laquelle je travaille.
      le logiciel | el programa (software) | Un logiciel gratuit.
      la question | la pregunta | La question à laquelle tu réponds.
      grandir | crecer | La ville où j'ai grandi.
      au milieu de | en medio de | Au milieu duquel…
    `),
    practice: [
      mc("C'est le stylo avec ___ j'écris.", ['lequel', 'laquelle', 'qui', 'dont']),
      mc("La raison pour ___ je suis venu.", ['laquelle', 'lequel', 'quoi', 'que']),
      mc("Le projet ___ je pense.", ['auquel', 'duquel', 'lequel', 'dont']),
      fill("La question à ___ tu réponds. (fem.)", 'laquelle'),
      fill("Les amis sans ___ je serais perdu. (masc. pl.)", 'lesquels'),
      fill("Le parc près ___ j'habite.", 'duquel'),
      fill("La femme avec ___ je travaille. (persona)", 'qui'),
      match([
        ['la raison', 'la razón'],
        ['le concours', 'el concurso'],
        ['parmi', 'entre (varios)'],
        ['le logiciel', 'el programa'],
      ]),
      order("L'entreprise pour laquelle je travaille est grande.", 'La empresa para la cual trabajo es grande.'),
      listen("C'est le stylo avec lequel j'écris."),
    ],
    exam: [
      mc("Les conférences ___ j'ai assisté.", ['auxquelles', 'auxquels', 'desquelles', 'lesquelles']),
      mc("à + lequel =", ['auquel', 'à lequel', 'alequel', 'aulequel']),
      mc("La maison ___ j'ai grandi. (dos opciones correctas: ¿cuál?)", ['dans laquelle', 'dans lequel', 'à laquelle', 'dont']),
      mc("Le logiciel grâce ___ j'ai fini.", ['auquel', 'duquel', 'lequel', 'dont']),
      fill("Le concours ___ je participe. (à + lequel)", 'auquel'),
      fill("La table sur ___ il y a des livres.", 'laquelle'),
      fill("Les problèmes ___ nous réfléchissons. (à + lesquels)", 'auxquels'),
      fill("Pour quelle ___ es-tu parti? (razón)", 'raison'),
      fill("Le lac au milieu ___ il y a une île.", 'duquel'),
      order("C'est la raison pour laquelle je suis venu.", 'Es la razón por la cual vine.'),
      match([
        ['lequel', 'el cual'],
        ['laquelle', 'la cual'],
        ['auquel', 'al cual'],
        ['duquel', 'del cual'],
      ]),
      listen("Le projet auquel je participe est passionnant."),
    ],
  },
  {
    id: 'fr-b2-registres',
    level: 'B2',
    title: 'Les registres de langue',
    titleEs: 'Los registros: familiar, corriente y formal (y el francés de la calle)',
    category: 'skills',
    summary: 'Reconocer y elegir el registro; palabras familiares, el verlan y el francés hablado',
    goal: 'Entender a los franceses cuando hablan rápido y saber qué palabras usar en cada situación.',
    keywords: ['registro', 'formal', 'informal', 'familiar', 'argot', 'jerga', 'verlan', 'francés hablado'],
    lesson: [
      {
        title: 'Tres registros',
        table: {
          head: ['Familiar', 'Corriente', 'Formal'],
          rows: [
            ['une bagnole', 'une voiture', 'un véhicule'],
            ['le boulot', 'le travail', "l'emploi"],
            ['bouffer', 'manger', 'se restaurer'],
            ['un mec / une meuf', 'un homme / une femme', 'un monsieur / une dame'],
            ['les fringues', 'les vêtements', 'la tenue'],
            ['le fric / le pognon', "l'argent", 'les fonds'],
            ['crevé', 'fatigué', 'épuisé'],
            ['bosser', 'travailler', 'exercer'],
          ],
        },
      },
      {
        title: 'Así se habla de verdad',
        points: [
          'Se cae el *ne*: *Je sais pas* ("shepá"), *C\'est pas grave*.',
          '*On* sustituye a *nous*: *On y va?*',
          'Se acortan palabras: *le resto* (restaurant), *l\'ordi* (ordinateur), *la fac* (faculté), *le ciné*, *d\'acc*.',
          '*Tu* se contrae ante vocal: *T\'as vu?* (Tu as vu?)',
          'Preguntas por entonación: *Tu viens?* en vez de *Viens-tu?*',
        ],
      },
      {
        title: 'El verlan',
        body: 'Es un argot que **invierte las sílabas** (*verlan* = *l\'envers*, "al revés"). Algunas palabras ya son de uso común entre jóvenes.',
        table: {
          head: ['Verlan', 'Palabra original', 'Significado'],
          rows: [
            ['ouf', 'fou', 'loco, increíble'],
            ['relou', 'lourd', 'pesado, molesto'],
            ['chelou', 'louche', 'raro, sospechoso'],
            ['meuf', 'femme', 'mujer, chica'],
            ['vénère', 'énervé', 'enojado'],
          ],
        },
        tip: 'Entiéndelo, pero úsalo con cuidado: con desconocidos, en el trabajo o en un examen, quédate en el registro corriente o formal.',
      },
    ],
    vocab: vocab(`
      le boulot | la chamba | J'ai trop de boulot.
      bosser | chambear | Je bosse demain.
      la bagnole | el carro (coloquial) | Sa bagnole est vieille.
      le fric | la lana (dinero) | J'ai plus de fric.
      bouffer | tragar, comer | On va bouffer?
      crevé | muerto de cansancio | Je suis crevé.
      le mec | el tipo | Un mec sympa.
      les fringues | la ropa (coloquial) | Des fringues neuves.
      l'ordi | la compu | Mon ordi est lent.
      le resto | el restaurante | On va au resto?
      la fac | la universidad | Elle est à la fac.
      ouf | increíble | C'est ouf!
      relou | pesado, molesto | Il est trop relou.
      chelou | raro | C'est chelou.
      épuisé | agotado | Je suis épuisé.
    `),
    practice: [
      mc('*la bagnole* en registro corriente es…', ['la voiture', 'le vélo', 'la maison', 'le bateau']),
      mc('*Je sais pas* es…', ['Je ne sais pas, hablado', 'un error grave', 'formal', 'una pregunta']),
      mc('Verlan de *fou*:', ['ouf', 'fouf', 'oufou', 'uof']),
      fill("Je suis ___. (muy cansado, familiar)", 'crevé'),
      fill("On va au ___? (restaurante, corto)", 'resto'),
      fill("Mon ___ ne marche plus. (computadora, corto)", 'ordi'),
      fill("T'as ___ ce film? (vu)", 'vu'),
      match([
        ['le boulot', 'le travail'],
        ['le fric', "l'argent"],
        ['bosser', 'travailler'],
        ['les fringues', 'les vêtements'],
      ], 'Une cada palabra familiar con su equivalente corriente.'),
      order("Je sais pas, c'est chelou.", 'No sé, es raro.'),
      listen("On va bouffer au resto?"),
    ],
    exam: [
      mc('En una entrevista de trabajo dirías…', ['Je suis très motivé par ce poste.', 'Ce boulot est ouf.', 'Je veux bosser ici, quoi.', "J'ai besoin de fric."]),
      mc('*relou* viene de…', ['lourd', 'loup', 'roule', 'relire']),
      mc('Formal de *fatigué*:', ['épuisé', 'crevé', 'mort', 'naze']),
      mc('*la fac* es…', ['la universidad', 'la factura', 'la fachada', 'el facebook']),
      fill("Il est ___ parce qu'il a raté le bus. (enojado, verlan)", 'vénère'),
      fill("C'est ___ grave. (francés hablado, sin ne)", 'pas'),
      fill("Un ___ sympa. (tipo, familiar)", 'mec'),
      fill("On ___ demain? (trabajar, familiar)", 'bosse'),
      fill("Ce film est ___! (increíble, verlan)", 'ouf'),
      order("T'as vu ce mec? Il est trop relou.", '¿Viste a ese tipo? Es muy pesado.'),
      match([
        ['chelou', 'louche'],
        ['meuf', 'femme'],
        ['ouf', 'fou'],
        ['vénère', 'énervé'],
      ], 'Une cada palabra en verlan con su palabra original.'),
      listen("Je suis crevé, j'ai trop bossé."),
    ],
  },
  {
    id: 'fr-b2-expressions',
    level: 'B2',
    title: 'Les expressions idiomatiques',
    titleEs: 'Expresiones idiomáticas francesas del día a día',
    category: 'vocabulary',
    summary: 'Las expresiones que más se oyen, con su sentido real y su equivalente en español',
    goal: 'Entender y usar las expresiones más frecuentes como un nativo.',
    keywords: ['expresiones', 'modismos', 'idiomáticas', 'dichos', 'frases hechas'],
    lesson: [
      {
        title: 'Con el cuerpo',
        table: {
          head: ['Expresión', 'Literal', 'Significa'],
          rows: [
            ['avoir le cafard', 'tener la cucaracha', 'estar deprimido'],
            ["coûter les yeux de la tête", 'costar los ojos de la cara', 'costar un ojo de la cara'],
            ['avoir un poil dans la main', 'tener un pelo en la mano', 'ser muy flojo'],
            ['casser les pieds', 'romper los pies', 'fastidiar, molestar'],
            ["ne pas avoir la langue dans sa poche", 'no tener la lengua en el bolsillo', 'no tener pelos en la lengua'],
          ],
        },
      },
      {
        title: 'Con comida y animales',
        table: {
          head: ['Expresión', 'Significa'],
          rows: [
            ["c'est la fin des haricots", 'es el colmo, se acabó todo'],
            ['raconter des salades', 'contar mentiras'],
            ['avoir la pêche', 'estar lleno de energía'],
            ['poser un lapin', 'dejar plantado a alguien'],
            ['avoir un chat dans la gorge', 'tener carraspera'],
            ["quand les poules auront des dents", 'cuando las ranas críen pelo'],
          ],
        },
      },
      {
        title: 'Otras muy frecuentes',
        points: [
          '*Ça me fait une belle jambe* = me da igual, no me sirve de nada.',
          '*Il pleut des cordes* = llueve a cántaros.',
          '*Tomber dans les pommes* = desmayarse.',
          '*Mettre son grain de sel* = meter su cuchara.',
          '*C\'est du gâteau* = es pan comido.',
          '*Avoir le coup de foudre* = enamorarse a primera vista.',
        ],
        examples: [
          ex("Il m'a posé un lapin hier soir.", 'Me dejó plantado anoche.'),
          ex("Cet examen, c'est du gâteau!", '¡Este examen es pan comido!'),
        ],
        tip: 'Úsalas en conversación, no en textos formales. Una sola expresión bien colocada impresiona más que cinco forzadas.',
      },
    ],
    vocab: vocab(`
      avoir le cafard | estar deprimido | J'ai le cafard ce soir.
      coûter les yeux de la tête | costar un ojo de la cara | Ce sac coûte les yeux de la tête.
      casser les pieds | fastidiar | Tu me casses les pieds!
      poser un lapin | dejar plantado | Il m'a posé un lapin.
      avoir la pêche | tener mucha energía | J'ai la pêche aujourd'hui!
      raconter des salades | contar mentiras | Arrête de raconter des salades.
      pleuvoir des cordes | llover a cántaros | Il pleut des cordes.
      tomber dans les pommes | desmayarse | Elle est tombée dans les pommes.
      c'est du gâteau | es pan comido | Ce test, c'est du gâteau.
      le coup de foudre | el flechazo | Ça a été le coup de foudre.
      avoir un poil dans la main | ser flojo | Il a un poil dans la main.
      mettre son grain de sel | meter su cuchara | Il met toujours son grain de sel.
      avoir un chat dans la gorge | tener carraspera | Pardon, j'ai un chat dans la gorge.
      la fin des haricots | el colmo | C'est la fin des haricots!
    `),
    practice: [
      mc('*poser un lapin* significa…', ['dejar plantado a alguien', 'cocinar conejo', 'hacer una pregunta tonta', 'llegar temprano']),
      mc('Llueve a cántaros =', ['Il pleut des cordes.', 'Il pleut des chats.', 'Il pleut des seaux de cordes.', 'Il pleut des pommes.']),
      mc("*C'est du gâteau* =", ['es pan comido', 'es un pastel', 'es muy caro', 'es una fiesta']),
      fill("Ce sac coûte les ___ de la tête.", 'yeux'),
      fill("Tu me casses les ___!", 'pieds'),
      fill("J'ai la ___ aujourd'hui! (energía)", 'pêche'),
      fill("Elle est tombée dans les ___. (se desmayó)", 'pommes'),
      match([
        ['avoir le cafard', 'estar deprimido'],
        ['raconter des salades', 'contar mentiras'],
        ['le coup de foudre', 'el flechazo'],
        ['avoir un poil dans la main', 'ser flojo'],
      ]),
      order("Il m'a posé un lapin hier soir.", 'Me dejó plantado anoche.'),
      listen("Arrête de raconter des salades!"),
    ],
    exam: [
      mc('Cuando las ranas críen pelo =', ['quand les poules auront des dents', 'quand les chats auront des ailes', 'quand les poissons voleront', 'quand les lapins parleront']),
      mc("*Il met toujours son grain de sel* significa…", ['siempre mete su cuchara', 'siempre cocina con sal', 'siempre ahorra', 'siempre llega tarde']),
      mc('*J\'ai un chat dans la gorge* =', ['tengo carraspera', 'tengo un gato', 'tengo hambre', 'tengo miedo']),
      mc('¿En qué situación usarías una expresión idiomática?', ['charlando con amigos', 'en una carta al ayuntamiento', 'en un contrato', 'en un informe técnico']),
      fill("Ça a été le coup de ___. (flechazo)", 'foudre'),
      fill("J'ai le ___ ce soir. (estoy deprimido)", 'cafard'),
      fill("C'est la fin des ___! (el colmo)", 'haricots'),
      fill("Il pleut des ___.", 'cordes'),
      fill("Ce test, c'est du ___! (pan comido)", 'gâteau'),
      order("Cet examen, c'est du gâteau!", '¡Este examen es pan comido!'),
      match([
        ['casser les pieds', 'fastidiar'],
        ['poser un lapin', 'dejar plantado'],
        ['avoir la pêche', 'tener energía'],
        ['tomber dans les pommes', 'desmayarse'],
      ]),
      listen("Ce sac coûte les yeux de la tête."),
    ],
  },
];
