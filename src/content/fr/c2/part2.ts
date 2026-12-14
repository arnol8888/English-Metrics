import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part2: Unit[] = [
  {
    id: 'fr-c2-proverbes',
    level: 'C2',
    title: 'Proverbes et références culturelles',
    titleEs: 'Refranes y referencias culturales que todo francés conoce',
    category: 'vocabulary',
    summary: 'Refranes, citas célebres y alusiones que aparecen en la prensa y en la conversación',
    goal: 'Captar las alusiones culturales y usar refranes con naturalidad.',
    keywords: ['refranes', 'proverbios', 'dichos', 'cultura', 'citas', 'referencias'],
    lesson: [
      {
        title: 'Refranes con equivalente en español',
        table: {
          head: ['Proverbe', 'Equivalente'],
          rows: [
            ["Qui vivra verra.", 'El tiempo lo dirá.'],
            ['Petit à petit, l\'oiseau fait son nid.', 'Poco a poco se va lejos.'],
            ["L'habit ne fait pas le moine.", 'El hábito no hace al monje.'],
            ["Mieux vaut tard que jamais.", 'Más vale tarde que nunca.'],
            ['Qui sème le vent récolte la tempête.', 'Quien siembra vientos recoge tempestades.'],
            ['Les chiens aboient, la caravane passe.', 'Ladran, luego cabalgamos.'],
          ],
        },
      },
      {
        title: 'Refranes sin equivalente exacto',
        points: [
          '*Il ne faut pas vendre la peau de l\'ours avant de l\'avoir tué.* = No vendas la piel del oso antes de cazarlo (no cantes victoria).',
          '*Quand le chat n\'est pas là, les souris dansent.* = Cuando el gato no está, los ratones bailan.',
          '*Chat échaudé craint l\'eau froide.* = Gato escaldado del agua fría huye.',
          '*Ce n\'est pas à un vieux singe qu\'on apprend à faire la grimace.* = A perro viejo no hay quien le enseñe trucos.',
        ],
      },
      {
        title: 'Referencias que salen en la prensa',
        points: [
          '*Je pense, donc je suis.* (Descartes)',
          '*L\'enfer, c\'est les autres.* (Sartre)',
          '*Il faut cultiver notre jardin.* (Voltaire, *Candide*)',
          '*Être ou ne pas être* y *Liberté, Égalité, Fraternité*.',
          '*La madeleine de Proust*: un recuerdo que vuelve por un olor o un sabor.',
        ],
        examples: [
          ex("Cette odeur de pain, c'est ma madeleine de Proust.", 'Este olor a pan es mi magdalena de Proust (me trae recuerdos de infancia).'),
        ],
        tip: 'Los periodistas franceses adoran deformar refranes en los titulares. Si reconoces el original, entiendes el chiste.',
      },
    ],
    vocab: vocab(`
      le proverbe | el refrán | Un vieux proverbe.
      qui vivra verra | el tiempo lo dirá | On verra, qui vivra verra.
      le nid | el nido | L'oiseau fait son nid.
      l'habit | el hábito, la ropa | L'habit ne fait pas le moine.
      le moine | el monje | Un moine bouddhiste.
      semer | sembrar | Qui sème le vent…
      la tempête | la tormenta | Une tempête de neige.
      aboyer | ladrar | Le chien aboie.
      l'ours | el oso | La peau de l'ours.
      la souris | el ratón | Les souris dansent.
      échaudé | escaldado | Chat échaudé…
      le singe | el mono | Un vieux singe.
      la madeleine de Proust | recuerdo evocado por un sabor | C'est ma madeleine de Proust.
    `),
    practice: [
      mc('Más vale tarde que nunca:', ['Mieux vaut tard que jamais.', 'Plus vaut tard que jamais.', 'Mieux tard que pas jamais.', 'Tard vaut mieux jamais.']),
      mc("*L'habit ne fait pas le moine* significa…", ['las apariencias engañan', 'la ropa es cara', 'los monjes no se visten', 'hay que vestirse bien']),
      mc('*Je pense, donc je suis* es de…', ['Descartes', 'Victor Hugo', 'Molière', 'Napoléon']),
      fill("Petit à petit, l'oiseau fait son ___.", 'nid'),
      fill("Quand le chat n'est pas là, les ___ dansent.", 'souris'),
      fill("Qui ___ le vent récolte la tempête. (siembra)", 'sème'),
      fill("Les chiens ___, la caravane passe. (ladran)", 'aboient'),
      match([
        ["l'ours", 'el oso'],
        ['le singe', 'el mono'],
        ['le moine', 'el monje'],
        ['la tempête', 'la tormenta'],
      ]),
      order('Mieux vaut tard que jamais.', 'Más vale tarde que nunca.'),
      listen('Qui vivra verra.'),
    ],
    exam: [
      mc('No cantes victoria antes de tiempo:', ["Il ne faut pas vendre la peau de l'ours avant de l'avoir tué.", 'Qui vivra verra.', 'Les chiens aboient, la caravane passe.', "L'habit ne fait pas le moine."]),
      mc('*Chat échaudé craint l\'eau froide* habla de…', ['la prudencia tras una mala experiencia', 'los gatos y el agua', 'el invierno', 'la limpieza']),
      mc("*L'enfer, c'est les autres* es de…", ['Sartre', 'Descartes', 'Voltaire', 'Proust']),
      mc('*C\'est ma madeleine de Proust* significa…', ['me trae recuerdos de infancia', 'es mi pastel favorito', 'es un libro aburrido', 'es mi panadería']),
      fill("Il faut cultiver notre ___. (Voltaire)", 'jardin'),
      fill("Ce n'est pas à un vieux ___ qu'on apprend à faire la grimace.", 'singe'),
      fill("L'___ ne fait pas le moine.", 'habit'),
      fill("Liberté, Égalité, ___.", 'Fraternité'),
      fill("Chat ___ craint l'eau froide.", 'échaudé'),
      order("Petit à petit, l'oiseau fait son nid.", 'Poco a poco se va lejos.'),
      match([
        ['Qui vivra verra.', 'El tiempo lo dirá.'],
        ['Mieux vaut tard que jamais.', 'Más vale tarde que nunca.'],
        ["L'habit ne fait pas le moine.", 'El hábito no hace al monje.'],
        ['Qui sème le vent récolte la tempête.', 'Quien siembra vientos recoge tempestades.'],
      ]),
      listen("Je pense, donc je suis."),
    ],
  },
  {
    id: 'fr-c2-dissertation',
    level: 'C2',
    title: "La dissertation et l'argumentation avancée",
    titleEs: 'La disertación francesa: plan dialéctico y argumentación de alto nivel',
    category: 'skills',
    summary: 'El método francés de disertación: problemática, plan en tres partes y transiciones',
    goal: 'Escribir una disertación estructurada como se exige en el DALF C2 y en la universidad francesa.',
    keywords: ['disertación', 'dissertation', 'plan dialéctico', 'problemática', 'DALF C2', 'tesis antítesis síntesis'],
    lesson: [
      {
        title: 'La introducción en cuatro tiempos',
        table: {
          head: ['Paso', 'Contenido'],
          rows: [
            ["l'amorce", 'una frase que atrae (dato, cita, hecho actual)'],
            ['la présentation du sujet', 'se definen los términos clave'],
            ['la problématique', 'la pregunta central que guía todo el texto'],
            ["l'annonce du plan", 'se anuncian las partes'],
          ],
        },
      },
      {
        title: 'Los tipos de plan',
        points: [
          '**Plan dialectique**: thèse → antithèse → synthèse (dépassement). El más clásico.',
          '**Plan analytique**: constat → causes → conséquences / solutions.',
          '**Plan thématique**: varios aspectos de un mismo tema (económico, social, cultural).',
          'Cada parte tiene **dos o tres subpartes** y termina con una **transición**.',
        ],
      },
      {
        title: 'Frases de alto nivel',
        points: [
          'Problematizar: *Dès lors, il convient de se demander dans quelle mesure…*',
          'Transición: *Si…, il n\'en demeure pas moins que…* (Si bien…, no es menos cierto que…)',
          'Superar la oposición: *Au-delà de cette opposition, …*',
          'Abrir en la conclusión: *Reste à savoir si…* (Queda por saber si…)',
        ],
        examples: [
          ex("Si la technologie facilite la vie, il n'en demeure pas moins qu'elle crée de nouvelles dépendances.", 'Si bien la tecnología facilita la vida, no es menos cierto que crea nuevas dependencias.'),
        ],
        tip: 'En la conclusión francesa se espera una **ouverture**: una nueva pregunta que amplía el debate. Nunca termines solo repitiendo lo que dijiste.',
      },
    ],
    vocab: vocab(`
      la dissertation | la disertación | Rédiger une dissertation.
      l'amorce | el gancho inicial | Une amorce originale.
      la problématique | la problemática | Poser la problématique.
      l'annonce du plan | el anuncio del plan | Faire l'annonce du plan.
      la thèse | la tesis | Défendre une thèse.
      l'antithèse | la antítesis | Présenter l'antithèse.
      le dépassement | la superación | Le dépassement des contradictions.
      la transition | la transición | Une transition habile.
      l'ouverture | la apertura | Terminer par une ouverture.
      il convient de | conviene | Il convient de nuancer.
      dans quelle mesure | en qué medida | Dans quelle mesure est-ce vrai?
      il n'en demeure pas moins | no es menos cierto | Il n'en demeure pas moins que…
      reste à savoir | queda por saber | Reste à savoir si…
      au-delà de | más allá de | Au-delà de ce débat…
    `),
    practice: [
      mc('Orden del plan dialéctico:', ['thèse, antithèse, synthèse', 'antithèse, thèse, synthèse', 'causes, constat, solutions', 'introduction, conclusion, thèse']),
      mc('¿Qué es la *problématique*?', ['la pregunta central del texto', 'el problema gramatical', 'la conclusión', 'el título']),
      mc('La conclusión francesa termina con…', ['une ouverture', 'une amorce', 'une citation obligatoire', 'un résumé de cada párrafo']),
      fill("Il ___ de se demander dans quelle mesure c'est vrai. (conviene)", 'convient'),
      fill("Reste à ___ si cette solution est durable.", 'savoir'),
      fill("Au-___ de cette opposition, une solution existe.", 'delà'),
      fill("Il n'en ___ pas moins que le problème persiste.", 'demeure'),
      match([
        ["l'amorce", 'el gancho inicial'],
        ['la transition', 'la transición'],
        ["l'ouverture", 'la apertura'],
        ['le dépassement', 'la superación'],
      ]),
      order('Dans quelle mesure la technologie nous rend-elle libres?', '¿En qué medida la tecnología nos hace libres?'),
      listen("Il convient de nuancer cette affirmation."),
    ],
    exam: [
      mc('El plan *constat, causes, solutions* es…', ['analytique', 'dialectique', 'thématique', 'chronologique']),
      mc('¿Qué va primero en la introducción?', ["l'amorce", "l'annonce du plan", 'la problématique', 'la conclusión']),
      mc('*Si…, il n\'en demeure pas moins que…* sirve para…', ['conceder y matizar', 'concluir', 'presentar un ejemplo', 'saludar']),
      mc('Cada parte de la disertación suele tener…', ['dos o tres subpartes', 'una sola frase', 'diez párrafos', 'ninguna subparte']),
      fill("Défendre une ___. (tesis)", 'thèse'),
      fill("Présenter l'___. (antítesis)", 'antithèse'),
      fill("Dès ___, il convient de se demander… (por lo tanto)", 'lors'),
      fill("Poser la ___ dès l'introduction.", 'problématique'),
      fill("Terminer par une ___.", 'ouverture'),
      order("Si la technologie facilite la vie, il n'en demeure pas moins qu'elle crée des dépendances.", 'Si bien la tecnología facilita la vida, no es menos cierto que crea dependencias.'),
      match([
        ['plan dialectique', 'thèse, antithèse, synthèse'],
        ['plan analytique', 'constat, causes, solutions'],
        ['plan thématique', 'plusieurs aspects du sujet'],
        ["l'annonce du plan", 'présenter les parties'],
      ]),
      listen("Reste à savoir si cette solution est durable."),
    ],
  },
  {
    id: 'fr-c2-francophonie',
    level: 'C2',
    title: 'La francophonie et les variétés du français',
    titleEs: 'La francofonía: el francés de Quebec, Bélgica, Suiza y África',
    category: 'skills',
    summary: 'Las diferencias de vocabulario, números y acento entre los países francófonos',
    goal: 'Entender a francófonos de todo el mundo y saber qué variante estás oyendo.',
    keywords: ['francofonía', 'Quebec', 'Bélgica', 'Suiza', 'África', 'acentos', 'variedades', 'Canadá'],
    lesson: [
      {
        title: 'Un idioma, muchos países',
        body: 'Más de 300 millones de personas hablan francés en los cinco continentes. Francia es solo una parte: hay grandes comunidades en Canadá, Bélgica, Suiza y, sobre todo, en África.',
      },
      {
        title: 'Los números de Bélgica y Suiza',
        table: {
          head: ['Número', 'Francia', 'Bélgica / Suiza'],
          rows: [
            ['70', 'soixante-dix', 'septante'],
            ['80', 'quatre-vingts', 'quatre-vingts (Suiza: huitante en algunos cantones)'],
            ['90', 'quatre-vingt-dix', 'nonante'],
          ],
        },
      },
      {
        title: 'Quebec',
        table: {
          head: ['Quebec', 'Francia', 'Español'],
          rows: [
            ['le char', 'la voiture', 'el carro'],
            ['la blonde / le chum', 'la copine / le copain', 'la novia / el novio'],
            ['magasiner', 'faire du shopping', 'ir de compras'],
            ['le déjeuner / le dîner / le souper', 'le petit-déjeuner / le déjeuner / le dîner', 'desayuno / comida / cena'],
            ['c\'est plate', "c'est ennuyeux", 'es aburrido'],
            ['bienvenue', 'de rien', 'de nada'],
          ],
        },
        tip: 'En Quebec los anglicismos se evitan con orgullo: se dice *courriel* (email), *fin de semaine* (week-end) y *stationnement* (parking).',
      },
      {
        title: 'Bélgica, Suiza y África',
        points: [
          'Bélgica: *une fois* como muletilla, *le dîner* (comida del mediodía), *une drache* (aguacero).',
          'Suiza: *le natel* (celular), *panosse* (trapeador), *ça joue?* (¿está bien?).',
          'África occidental: *une essencerie* (gasolinera), *un taxi-brousse*, *gâter* (estropear), *enceinter* (embarazar).',
        ],
        examples: [
          ex('Mon chum et moi, on va magasiner en fin de semaine.', 'Mi novio y yo vamos de compras el fin de semana. (Quebec)'),
        ],
      },
    ],
    vocab: vocab(`
      la francophonie | la francofonía | La francophonie compte 300 millions de locuteurs.
      septante | setenta (Bél., Sui.) | Septante euros.
      nonante | noventa (Bél., Sui.) | Nonante ans.
      le char | el carro (Quebec) | Mon char est en panne.
      le chum | el novio (Quebec) | Mon chum est gentil.
      la blonde | la novia (Quebec) | Sa blonde est française.
      magasiner | ir de compras (Quebec) | On va magasiner.
      le courriel | el correo electrónico | Envoie-moi un courriel.
      la fin de semaine | el fin de semana (Quebec) | Bonne fin de semaine!
      le souper | la cena (Quebec, Bél., Sui.) | Le souper est prêt.
      le natel | el celular (Suiza) | Appelle-moi sur mon natel.
      la drache | el aguacero (Bélgica) | Quelle drache!
      l'essencerie | la gasolinera (África) | Une essencerie à Dakar.
      le locuteur | el hablante | Un locuteur natif.
    `),
    practice: [
      mc('*nonante* en Francia es…', ['quatre-vingt-dix', 'soixante-dix', 'quatre-vingts', 'neuf cents']),
      mc('En Quebec, *mon chum* es…', ['mi novio', 'mi chicle', 'mi jefe', 'mi perro']),
      mc('*le courriel* es…', ['el correo electrónico', 'el correo postal', 'la carrera', 'el corral']),
      fill("___ euros. (70 en Bélgica)", 'Septante'),
      fill("On va ___ samedi. (ir de compras, Quebec)", 'magasiner'),
      fill("Le ___ est prêt! (cena, Quebec)", 'souper'),
      fill("Appelle-moi sur mon ___. (celular, Suiza)", 'natel'),
      match([
        ['le char', 'la voiture'],
        ['la blonde', 'la copine'],
        ['la fin de semaine', 'le week-end'],
        ["c'est plate", "c'est ennuyeux"],
      ], 'Une cada palabra de Quebec con su equivalente en Francia.'),
      order('Mon chum et moi, on va magasiner en fin de semaine.', 'Mi novio y yo vamos de compras el fin de semana.'),
      listen('Bonne fin de semaine!'),
    ],
    exam: [
      mc('En Quebec, si dices *merci* te pueden responder…', ['Bienvenue!', 'Au revoir!', 'Bonjour!', 'Septante!']),
      mc('¿Dónde se dice *une drache*?', ['en Bélgica', 'en Quebec', 'en Senegal', 'en Suiza']),
      mc('En Quebec, *le dîner* es…', ['la comida del mediodía', 'el desayuno', 'la cena', 'el postre']),
      mc('¿Qué continente tiene más hablantes de francés?', ['África', 'Europa', 'América', 'Asia']),
      fill("Mon ___ est en panne. (carro, Quebec)", 'char'),
      fill("Il a ___ ans. (90 en Suiza)", 'nonante'),
      fill("Envoie-moi un ___. (correo electrónico, Quebec)", 'courriel'),
      fill("Une ___ à Dakar. (gasolinera)", 'essencerie'),
      fill("La ___ compte plus de 300 millions de locuteurs.", 'francophonie'),
      order('Envoie-moi un courriel ce soir.', 'Mándame un correo esta noche.'),
      match([
        ['septante', '70'],
        ['nonante', '90'],
        ['quatre-vingts', '80'],
        ['soixante-dix', '70 en Francia'],
      ]),
      listen('Sa blonde est française.'),
    ],
  },
];
