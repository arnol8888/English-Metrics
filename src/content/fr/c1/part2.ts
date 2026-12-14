import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part2: Unit[] = [
  {
    id: 'fr-c1-nuancer',
    level: 'C1',
    title: 'Nuancer et exprimer la certitude',
    titleEs: 'Matizar: grados de certeza, probabilidad y prudencia',
    category: 'skills',
    summary: 'Decir lo que piensas con el grado exacto de seguridad, sin sonar tajante',
    goal: 'Expresar duda, probabilidad y certeza con precisión, y escoger el modo correcto.',
    keywords: ['matizar', 'certeza', 'probabilidad', 'duda', 'nuance', 'il semble', 'sans doute'],
    lesson: [
      {
        title: 'La escala de certeza',
        table: {
          head: ['Grado', 'Expresiones', 'Modo'],
          rows: [
            ['seguro', 'Il est certain que… / Je suis convaincu que…', 'indicativo'],
            ['muy probable', 'Il est probable que… / Sans doute…', 'indicativo'],
            ['posible', 'Il est possible que… / Il se peut que…', 'subjuntivo'],
            ['dudoso', 'Il est peu probable que… / Je doute que…', 'subjuntivo'],
            ['imposible', 'Il est exclu que… / Il est impossible que…', 'subjuntivo'],
          ],
        },
        tip: 'Ojo con el falso amigo: *sans doute* = probablemente. Para "sin duda" se dice *sans aucun doute*.',
      },
      {
        title: 'Matizar con adverbios',
        points: [
          '*plutôt* (más bien), *assez* (bastante), *relativement*, *quelque peu* (un tanto).',
          '*en quelque sorte* (en cierto modo), *dans une certaine mesure* (hasta cierto punto).',
          '*a priori* (en principio), *apparemment*, *vraisemblablement* (probablemente).',
        ],
      },
      {
        title: 'Hablar con prudencia',
        points: [
          'El **condicional** marca información no confirmada: *Le ministre **serait** malade.* (Al parecer el ministro está enfermo.)',
          '*Il semble que* + subjuntivo / *Il me semble que* + indicativo.',
          '*Selon / D\'après* + fuente: *D\'après la presse, …*',
        ],
        examples: [
          ex("Il me semble que tu as raison, dans une certaine mesure.", 'Me parece que tienes razón, hasta cierto punto.'),
          ex("L'accident aurait fait trois blessés.", 'El accidente habría dejado tres heridos.'),
        ],
      },
    ],
    vocab: vocab(`
      sans doute | probablemente | Il viendra sans doute.
      sans aucun doute | sin duda | C'est sans aucun doute le meilleur.
      il se peut que | puede que | Il se peut qu'il pleuve.
      il est exclu que | está descartado que | Il est exclu que je parte.
      vraisemblablement | probablemente | Il est vraisemblablement parti.
      plutôt | más bien | C'est plutôt cher.
      dans une certaine mesure | hasta cierto punto | Dans une certaine mesure, oui.
      en quelque sorte | en cierto modo | C'est en quelque sorte un échec.
      a priori | en principio | A priori, c'est possible.
      d'après | según | D'après les experts…
      apparemment | al parecer | Apparemment, il est malade.
      convaincu | convencido | Je suis convaincu que c'est vrai.
      le blessé | el herido | Il y a deux blessés.
    `),
    practice: [
      mc('*sans doute* significa…', ['probablemente', 'sin duda alguna', 'sin dudar', 'dudoso']),
      mc("Il se peut qu'il ___. (pleuvoir)", ['pleuve', 'pleut', 'pleuvra', 'pleuvait']),
      mc("Il est probable qu'il ___. (venir)", ['viendra', 'vienne', 'venir', 'vint']),
      fill("Je suis ___ que c'est vrai. (convencido)", 'convaincu'),
      fill("C'est ___ cher. (más bien)", 'plutôt'),
      fill("___ les experts, la crise va durer. (según)", "D'après"),
      fill("Dans une certaine ___, tu as raison.", 'mesure'),
      match([
        ['il est exclu que', 'está descartado que'],
        ['a priori', 'en principio'],
        ['apparemment', 'al parecer'],
        ['en quelque sorte', 'en cierto modo'],
      ]),
      order("Il me semble que tu as raison.", 'Me parece que tienes razón.'),
      listen("C'est sans aucun doute le meilleur."),
    ],
    exam: [
      mc('*Le ministre serait malade* significa…', ['Al parecer el ministro está enfermo.', 'El ministro estará enfermo.', 'El ministro era enfermo.', 'El ministro quiere estar enfermo.']),
      mc("Il semble qu'il ___ raison.", ['ait', 'a', 'aura', 'avait eu']),
      mc("Il me semble qu'il ___ raison.", ['a', 'ait', 'avoir', 'eût']),
      mc('Ordena de más a menos seguro: ¿cuál es el más seguro?', ['Il est certain que', 'Il se peut que', 'Je doute que', 'Il est exclu que']),
      fill("Il est peu probable qu'elle ___. (venir)", 'vienne'),
      fill("Il est ___ parti, je ne vois plus sa voiture. (probablemente, adverbio largo)", 'vraisemblablement'),
      fill("L'accident ___ fait trois blessés. (habría)", 'aurait'),
      fill("Il viendra sans ___. (probablemente)", 'doute'),
      fill("___, c'est possible. (en principio)", 'A priori'),
      order("D'après la presse, le ministre serait malade.", 'Según la prensa, el ministro estaría enfermo.'),
      match([
        ['sans doute', 'probablemente'],
        ['sans aucun doute', 'sin duda'],
        ['plutôt', 'más bien'],
        ['le blessé', 'el herido'],
      ]),
      listen("Il se peut qu'il pleuve demain."),
    ],
  },
  {
    id: 'fr-c1-style-soutenu',
    level: 'C1',
    title: 'Le style soutenu',
    titleEs: 'El estilo formal: inversiones, ne explétif y fórmulas cultas',
    category: 'grammar',
    summary: 'Los rasgos del francés escrito formal que encontrarás en prensa, cartas y discursos',
    goal: 'Reconocer y usar el registro culto en textos formales.',
    keywords: ['formal', 'soutenu', 'inversión', 'ne explétif', 'culto', 'escrito', 'registro alto'],
    lesson: [
      {
        title: 'La inversión del sujeto',
        points: [
          'En preguntas: *Pourriez-**vous** m\'aider?* / *Votre mère **vient-elle**?*',
          'Tras *peut-être, sans doute, aussi* al inicio: ***Peut-être viendra-t-il** demain.*',
          'Tras una cita: *« C\'est faux », **répondit-il**.*',
          'Se añade *-t-* entre dos vocales: *A-**t**-il compris?*',
        ],
      },
      {
        title: 'El ne explétif',
        body: 'Un *ne* sin valor negativo que aparece en registro culto tras ciertas expresiones. **No niega nada.**',
        examples: [
          ex('Je crains qu\'il ne soit trop tard.', 'Temo que sea demasiado tarde.'),
          ex('Partez avant qu\'il ne pleuve.', 'Váyase antes de que llueva.'),
          ex('Il est plus intelligent qu\'on ne le pense.', 'Es más inteligente de lo que se piensa.'),
        ],
        points: [
          'Aparece tras *craindre que, avoir peur que, avant que, à moins que* y en comparaciones.',
        ],
      },
      {
        title: 'Equivalencias cultas',
        table: {
          head: ['Corriente', 'Formal'],
          rows: [
            ['après', 'à l\'issue de'],
            ['pendant', 'lors de / au cours de'],
            ['parce que', 'dans la mesure où / étant donné que'],
            ['demander', 'solliciter'],
            ['donner', 'remettre / fournir'],
            ['commencer', 'entamer'],
            ['finir', 'achever'],
          ],
        },
        tip: 'Omitir *pas* tras *pouvoir, savoir, oser, cesser* es muy elegante: *Je ne saurais vous dire.* (No sabría decirle.)',
      },
    ],
    vocab: vocab(`
      à l'issue de | al término de | À l'issue de la réunion.
      lors de | durante, con motivo de | Lors de son discours.
      solliciter | solicitar | Je sollicite un entretien.
      entamer | iniciar | Entamer des négociations.
      achever | terminar | Achever un projet.
      fournir | proporcionar | Fournir des documents.
      je ne saurais | no sabría | Je ne saurais vous répondre.
      à moins que | a menos que | À moins qu'il ne refuse.
      peut-être | tal vez | Peut-être viendra-t-il.
      répondre | responder | « Non », répondit-elle.
      la démarche | el trámite, el paso | Une démarche administrative.
      le discours | el discurso | Un discours remarquable.
      remettre | entregar | Remettre un rapport.
    `),
    practice: [
      mc('Pregunta formal:', ['Pourriez-vous m\'aider?', 'Tu peux m\'aider?', 'Vous pouvez m\'aider ou quoi?', 'Aide-moi!']),
      mc("En *Je crains qu'il ne soit trop tard*, el *ne*…", ['no niega nada', 'niega la frase', 'es un error', 'significa nunca']),
      mc('Formal de *commencer*:', ['entamer', 'achever', 'fournir', 'remettre']),
      fill("Peut-être viendra-___-il demain.", 't'),
      fill("« C'est faux », ___-il. (respondió, passé simple)", 'répondit'),
      fill("À l'___ de la réunion, on a voté. (al término)", 'issue'),
      fill("Je ne ___ vous dire. (no sabría)", 'saurais'),
      match([
        ['pendant', 'lors de'],
        ['demander', 'solliciter'],
        ['finir', 'achever'],
        ['donner', 'fournir'],
      ], 'Une cada palabra corriente con su equivalente formal.'),
      order("Partez avant qu'il ne pleuve.", 'Váyase antes de que llueva.'),
      listen('Pourriez-vous m\'aider, s\'il vous plaît?'),
    ],
    exam: [
      mc('Il est plus intelligent qu\'on ___ le pense.', ['ne', 'pas', 'ne pas', 'le']),
      mc('¿Cuál es correcta?', ['A-t-il compris?', 'A-il compris?', 'Il a-t-il compris?', 'At il compris?']),
      mc('*Je ne saurais vous répondre* significa…', ['No sabría responderle.', 'No sé nada.', 'No quiero responderle.', 'Nunca supe responder.']),
      mc('¿Dónde usarías *à l\'issue de*?', ['en un informe oficial', 'con tus amigos', 'en un mensaje de WhatsApp', 'en una canción infantil']),
      fill("Je ___ un entretien avec le directeur. (solicito)", 'sollicite'),
      fill("Les deux pays vont ___ des négociations. (iniciar)", 'entamer'),
      fill("À moins qu'il ___ refuse, tout ira bien. (ne explétif)", 'ne'),
      fill("Votre mère vient-___? (inversión)", 'elle'),
      fill("___ de son discours, il a remercié tout le monde. (durante, formal)", 'Lors'),
      order('Peut-être viendra-t-il demain.', 'Tal vez venga mañana.'),
      match([
        ['remettre', 'entregar'],
        ['achever', 'terminar'],
        ['la démarche', 'el trámite'],
        ['le discours', 'el discurso'],
      ]),
      listen("Je crains qu'il ne soit trop tard."),
    ],
  },
  {
    id: 'fr-c1-synthese',
    level: 'C1',
    title: 'Résumer et faire une synthèse',
    titleEs: 'Resumir, reformular y hacer una síntesis de documentos',
    category: 'skills',
    summary: 'Las técnicas y el vocabulario para condensar y reformular ideas ajenas',
    goal: 'Resumir un texto con tus propias palabras, como se pide en el DALF C1.',
    keywords: ['resumen', 'síntesis', 'reformular', 'DALF', 'nominalización', 'parafrasear'],
    lesson: [
      {
        title: 'Los pasos',
        points: [
          '**1. Leer y localizar**: tema, tesis, argumentos principales.',
          '**2. Eliminar**: ejemplos, repeticiones, detalles.',
          '**3. Reformular**: nunca copiar frases enteras del texto.',
          '**4. Enlazar**: con conectores lógicos, en un texto continuo.',
        ],
      },
      {
        title: 'La nominalización',
        body: 'Transformar verbos en sustantivos hace el texto más denso y formal, perfecto para una síntesis.',
        table: {
          head: ['Verbo', 'Sustantivo', 'Ejemplo'],
          rows: [
            ['augmenter', "l'augmentation", "L'augmentation des prix inquiète."],
            ['réduire', 'la réduction', 'La réduction des déchets.'],
            ['développer', 'le développement', 'Le développement du numérique.'],
            ['disparaître', 'la disparition', 'La disparition des abeilles.'],
            ['choisir', 'le choix', 'Le choix des citoyens.'],
          ],
        },
      },
      {
        title: 'Verbos para presentar ideas ajenas',
        table: {
          head: ['Verbo', 'Matiz'],
          rows: [
            ["L'auteur affirme que…", 'neutro, seguro'],
            ['Il souligne que…', 'pone el acento'],
            ['Il déplore que… (+ subj.)', 'lamenta'],
            ['Il met en garde contre…', 'advierte'],
            ['Il préconise de…', 'recomienda'],
            ['Il remet en question…', 'cuestiona'],
          ],
        },
        tip: 'En una síntesis no se da la opinión propia ni se usa *je*. Habla siempre de *l\'auteur, le document, l\'article*.',
      },
    ],
    vocab: vocab(`
      résumer | resumir | Résumez le texte en 100 mots.
      la synthèse | la síntesis | Une synthèse de documents.
      reformuler | reformular | Reformulez avec vos mots.
      l'augmentation | el aumento | L'augmentation des loyers.
      la réduction | la reducción | La réduction du chômage.
      la disparition | la desaparición | La disparition d'une espèce.
      affirmer | afirmar | L'auteur affirme que…
      souligner | destacar | Il souligne l'importance de…
      déplorer | lamentar | Elle déplore le manque de moyens.
      mettre en garde | advertir | Il met en garde contre les excès.
      préconiser | recomendar | Il préconise de réduire les dépenses.
      remettre en question | cuestionar | Il remet en question le système.
      la thèse | la tesis | La thèse principale.
      le numérique | lo digital | Le développement du numérique.
    `),
    practice: [
      mc('En una síntesis…', ['no das tu opinión', 'das tu opinión al principio', 'copias las mejores frases', 'usas muchos ejemplos']),
      mc('Sustantivo de *disparaître*:', ['la disparition', 'le disparu', 'la disparaissance', 'le disparement']),
      mc('*Il préconise de…* significa…', ['recomienda', 'prohíbe', 'predice', 'pregunta']),
      fill("L'___ des prix inquiète les familles. (aumento)", 'augmentation'),
      fill("L'auteur ___ que la situation est grave. (afirma)", 'affirme'),
      fill("Il met en ___ contre les excès. (advierte)", 'garde'),
      fill("___ le texte en cent mots. (resuma)", 'Résumez'),
      match([
        ['réduire', 'la réduction'],
        ['développer', 'le développement'],
        ['choisir', 'le choix'],
        ['augmenter', "l'augmentation"],
      ], 'Une cada verbo con su sustantivo.'),
      order("L'auteur souligne l'importance de l'éducation.", 'El autor destaca la importancia de la educación.'),
      listen('Il remet en question le système actuel.'),
    ],
    exam: [
      mc("Elle déplore que l'État ne ___ rien. (faire)", ['fasse', 'fait', 'fera', 'faisait']),
      mc('¿Qué se elimina en un resumen?', ['los ejemplos y repeticiones', 'la tesis', 'los argumentos principales', 'los conectores']),
      mc('Nominaliza *Les abeilles disparaissent*:', ['La disparition des abeilles', 'Les abeilles disparues', 'Le disparu des abeilles', 'La disparaissance des abeilles']),
      mc('*remettre en question* =', ['cuestionar', 'volver a preguntar', 'devolver una pregunta', 'responder']),
      fill("La ___ du chômage est une priorité. (reducción)", 'réduction'),
      fill("Il ___ le manque de moyens. (lamenta)", 'déplore'),
      fill("___ avec vos propres mots. (reformule)", 'Reformulez'),
      fill("La ___ principale du texte est claire. (tesis)", 'thèse'),
      fill("Le développement du ___ change tout. (lo digital)", 'numérique'),
      order('Il préconise de réduire les dépenses.', 'Recomienda reducir los gastos.'),
      match([
        ['affirmer', 'afirmar'],
        ['souligner', 'destacar'],
        ['mettre en garde', 'advertir'],
        ['la synthèse', 'la síntesis'],
      ]),
      listen("L'auteur affirme que la situation est grave."),
    ],
  },
  {
    id: 'fr-c1-debattre',
    level: 'C1',
    title: 'Débattre et convaincre',
    titleEs: 'Debatir: tomar la palabra, refutar, conceder y convencer',
    category: 'skills',
    summary: 'Las estrategias orales para defender una postura frente a otra persona',
    goal: 'Participar en un debate en francés con soltura y cortesía.',
    keywords: ['debate', 'convencer', 'refutar', 'conceder', 'interrumpir', 'persuadir', 'DALF oral'],
    lesson: [
      {
        title: 'Tomar y mantener la palabra',
        table: {
          head: ['Para…', 'Dices…'],
          rows: [
            ['interrumpir', 'Permettez-moi de vous interrompre…'],
            ['recuperar el turno', 'Laissez-moi finir, s\'il vous plaît.'],
            ['volver al tema', 'Pour en revenir à notre sujet…'],
            ['ganar tiempo', "C'est une question intéressante…"],
          ],
        },
      },
      {
        title: 'Refutar y conceder',
        points: [
          'Refutar: *Je ne partage pas du tout votre point de vue.* / *Ce raisonnement ne tient pas.*',
          'Conceder antes de refutar: *Vous n\'avez pas tort, **mais**…* / *Je vous accorde que…, **toutefois**…*',
          'Pedir precisión: *Qu\'entendez-vous par là?* (¿Qué quiere decir con eso?)',
          'Contraejemplo: *Prenons le cas de…*',
        ],
      },
      {
        title: 'Convencer',
        points: [
          'Pregunta retórica: *Qui pourrait nier que…?*',
          'Apelar a la experiencia: *Nous avons tous constaté que…*',
          'Cifras y fuentes: *Selon une étude récente, …*',
          'Cerrar con fuerza: *C\'est pourquoi je reste convaincu que…*',
        ],
        examples: [
          ex("Je vous accorde que c'est cher, toutefois c'est un investissement.", 'Le concedo que es caro, sin embargo es una inversión.'),
          ex("Qu'entendez-vous par là?", '¿Qué quiere decir con eso?'),
        ],
        tip: 'En el DALF oral no gana quien habla más fuerte, sino quien reconoce el argumento contrario y lo matiza. Conceder primero da credibilidad.',
      },
    ],
    vocab: vocab(`
      interrompre | interrumpir | Permettez-moi de vous interrompre.
      le point de vue | el punto de vista | Je partage votre point de vue.
      réfuter | refutar | Réfuter un argument.
      accorder | conceder | Je vous accorde que…
      toutefois | sin embargo | Toutefois, il reste un problème.
      le raisonnement | el razonamiento | Ce raisonnement ne tient pas.
      nier | negar | On ne peut pas nier que…
      constater | comprobar, notar | Nous avons constaté que…
      une étude | un estudio | Selon une étude récente.
      persuader | persuadir | Il a réussi à me persuader.
      le débat | el debate | Un débat animé.
      en revenir à | volver a | Pour en revenir au sujet…
      l'investissement | la inversión | C'est un investissement.
    `),
    practice: [
      mc('Para interrumpir con cortesía:', ['Permettez-moi de vous interrompre…', 'Tais-toi!', 'Arrête de parler.', "Moi, d'abord!"]),
      mc('*Qu\'entendez-vous par là?* significa…', ['¿Qué quiere decir con eso?', '¿Qué escucha usted ahí?', '¿Dónde está usted?', '¿Me oye?']),
      mc('Para conceder:', ['Je vous accorde que…', 'Ce raisonnement ne tient pas.', 'Prenons le cas de…', 'Laissez-moi finir.']),
      fill("Laissez-moi ___, s'il vous plaît. (terminar)", 'finir'),
      fill("Ce ___ ne tient pas. (razonamiento)", 'raisonnement'),
      fill("Pour en ___ à notre sujet…", 'revenir'),
      fill("Qui pourrait ___ que c'est important? (negar)", 'nier'),
      match([
        ['réfuter', 'refutar'],
        ['accorder', 'conceder'],
        ['persuader', 'persuadir'],
        ['constater', 'comprobar'],
      ]),
      order('Je ne partage pas du tout votre point de vue.', 'No comparto en absoluto su punto de vista.'),
      listen("Qu'entendez-vous par là?"),
    ],
    exam: [
      mc('¿Qué da más credibilidad en un debate?', ['reconocer el argumento contrario y matizarlo', 'hablar más fuerte', 'no dejar hablar al otro', 'repetir tu idea']),
      mc('*toutefois* =', ['sin embargo', 'todas las veces', 'por fin', 'además']),
      mc('Pregunta retórica:', ['Qui pourrait nier que…?', 'Quelle heure est-il?', 'Vous venez?', 'Où est la gare?']),
      mc('Para dar un contraejemplo:', ['Prenons le cas de…', 'Je vous accorde que…', 'Laissez-moi finir.', 'En somme…']),
      fill("Je vous ___ que c'est cher. (concedo)", 'accorde'),
      fill("Selon une ___ récente, les jeunes lisent moins. (estudio)", 'étude'),
      fill("Nous avons tous ___ que les prix augmentent. (comprobado)", 'constaté'),
      fill("Permettez-moi de vous ___.", 'interrompre'),
      fill("C'est pourquoi je reste ___ que j'ai raison. (convencido)", 'convaincu'),
      order("Je vous accorde que c'est cher, toutefois c'est un investissement.", 'Le concedo que es caro, sin embargo es una inversión.'),
      match([
        ['le débat', 'el debate'],
        ['le point de vue', 'el punto de vista'],
        ["l'investissement", 'la inversión'],
        ['nier', 'negar'],
      ]),
      listen('Laissez-moi finir, s\'il vous plaît.'),
    ],
  },
];
