import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part1: Unit[] = [
  {
    id: 'fr-c2-temps-litteraires',
    level: 'C2',
    title: 'Les temps littéraires',
    titleEs: 'Tiempos literarios: passé antérieur e imperfecto de subjuntivo',
    category: 'grammar',
    summary: 'Los tiempos de los clásicos: reconocerlos para leer a Hugo, Proust o Camus',
    goal: 'Entender sin esfuerzo los tiempos verbales de la literatura clásica.',
    keywords: ['passé antérieur', 'imparfait du subjonctif', 'literatura', 'clásicos', 'quand il eut fini', "qu'il fût"],
    lesson: [
      {
        title: 'El passé antérieur',
        body: '**Passé simple de avoir/être + participio.** Expresa una acción terminada justo antes de otra en passé simple. Va tras *quand, lorsque, dès que, après que, à peine*.',
        examples: [
          ex('Quand il eut fini, il sortit.', 'Cuando hubo terminado, salió.'),
          ex('Dès qu\'elle fut partie, il se mit à pleurer.', 'En cuanto ella se hubo ido, se puso a llorar.'),
          ex('À peine eut-il parlé que tous se turent.', 'Apenas hubo hablado, todos callaron.'),
        ],
      },
      {
        title: "L'imparfait du subjonctif",
        body: 'En la lengua clásica, si el verbo principal está en pasado, el subjuntivo también va en pasado. Hoy se sustituye por el subjuntivo presente, pero en los libros aparece a menudo **en tercera persona del singular**.',
        table: {
          head: ['Verbo', 'qu\'il / qu\'elle', 'Hoy se dice'],
          rows: [
            ['être', "qu'il fût", "qu'il soit"],
            ['avoir', "qu'il eût", "qu'il ait"],
            ['faire', "qu'il fît", "qu'il fasse"],
            ['venir', "qu'il vînt", "qu'il vienne"],
            ['parler', "qu'il parlât", "qu'il parle"],
          ],
        },
        examples: [
          ex("Il fallait qu'il partît.", 'Era necesario que partiera.'),
        ],
      },
      {
        title: 'El plus-que-parfait du subjonctif',
        points: [
          '*qu\'il eût fini, qu\'elle fût partie*: equivale al pluscuamperfecto de subjuntivo.',
          'También aparece como **condicional pasado literario**: *S\'il l\'eût su, il fût venu.* = *S\'il l\'avait su, il serait venu.*',
          'La frase célebre de Pascal: *Le nez de Cléopâtre, s\'il **eût été** plus court, toute la face de la terre aurait changé.*',
        ],
        tip: 'No necesitas producir estos tiempos al hablar; hacerlo sonaría muy rebuscado. Basta con reconocerlos al leer. Fíjate en el acento circunflejo: *fût, eût, fît* (subjuntivo) frente a *fut, eut, fit* (passé simple).',
      },
    ],
    vocab: vocab(`
      quand il eut fini | cuando hubo terminado | Quand il eut fini, il partit.
      dès que | en cuanto | Dès qu'elle fut arrivée…
      à peine | apenas | À peine eut-il parlé…
      qu'il fût | que fuera | Bien qu'il fût tard…
      qu'il eût | que tuviera | Avant qu'il eût le temps…
      qu'il fît | que hiciera | Il fallait qu'il fît attention.
      qu'il vînt | que viniera | Elle voulait qu'il vînt.
      se taire | callarse | Tous se turent.
      se mettre à | ponerse a | Il se mit à pleurer.
      lorsque | cuando (formal) | Lorsqu'il eut terminé…
      le chef-d'œuvre | la obra maestra | Un chef-d'œuvre de la littérature.
      la face de la terre | la faz de la tierra | Toute la face de la terre.
    `),
    practice: [
      mc('*Quand il eut fini, il sortit* significa…', ['Cuando hubo terminado, salió.', 'Cuando termine, saldrá.', 'Cuando terminaba, salía.', 'Si termina, sale.']),
      mc("*qu'il fût* equivale hoy a…", ["qu'il soit", "qu'il fait", "qu'il fut", "qu'il est"]),
      mc('¿Qué distingue *fût* de *fut*?', ['el acento circunflejo: subjuntivo', 'nada, son iguales', 'la pronunciación', 'el número']),
      fill("À peine eut-il parlé que tous se ___. (se taire, passé simple)", 'turent'),
      fill("Dès qu'elle ___ partie, il se mit à pleurer. (être, passé simple)", 'fut'),
      fill("Il se ___ à pleurer. (mettre, passé simple)", 'mit'),
      fill("Il fallait qu'il ___ attention. (faire, imp. subj.)", 'fît'),
      match([
        ["qu'il eût", "qu'il ait"],
        ["qu'il vînt", "qu'il vienne"],
        ["qu'il parlât", "qu'il parle"],
        ["qu'il fît", "qu'il fasse"],
      ], 'Une cada forma literaria con su equivalente actual.'),
      order('Quand il eut fini, il sortit.', 'Cuando hubo terminado, salió.'),
      listen('À peine eut-il parlé que tous se turent.'),
    ],
    exam: [
      mc("*S'il l'eût su, il fût venu* equivale a…", ["S'il l'avait su, il serait venu.", "S'il le sait, il vient.", "S'il le savait, il viendrait.", "Il l'a su et il est venu."]),
      mc('El passé antérieur se forma con…', ['passé simple de avoir/être + participio', 'imparfait + participio', 'futur + infinitivo', 'présent + participio']),
      mc('¿Hace falta usar estos tiempos al hablar?', ['no, basta con reconocerlos al leer', 'sí, siempre', 'solo con amigos', 'solo en Quebec']),
      mc("Elle voulait qu'il ___. (venir, literario)", ['vînt', 'vint', 'vient', 'viendra']),
      fill("Lorsqu'il ___ terminé, il partit. (avoir, passé simple)", 'eut'),
      fill("Bien qu'il ___ tard, ils continuèrent. (être, imp. subj.)", 'fût'),
      fill("Un chef-d'___ de la littérature.", 'œuvre'),
      fill("Il fallait qu'il ___. (partir, imp. subj.)", 'partît'),
      fill("Avant qu'il ___ le temps de répondre… (avoir, imp. subj.)", 'eût'),
      order("Dès qu'elle fut partie, il se mit à pleurer.", 'En cuanto ella se hubo ido, se puso a llorar.'),
      match([
        ['dès que', 'en cuanto'],
        ['à peine', 'apenas'],
        ['se taire', 'callarse'],
        ['lorsque', 'cuando (formal)'],
      ]),
      listen("Il fallait qu'il partît."),
    ],
  },
  {
    id: 'fr-c2-figures-de-style',
    level: 'C2',
    title: 'Les figures de style',
    titleEs: 'Las figuras retóricas: metáfora, litote, hipérbole, antítesis…',
    category: 'skills',
    summary: 'Reconocer los recursos literarios y retóricos del francés, y sacarles provecho',
    goal: 'Analizar un texto literario o un discurso y entender el efecto de cada figura.',
    keywords: ['figuras retóricas', 'estilo', 'metáfora', 'litote', 'hipérbole', 'antítesis', 'literatura'],
    lesson: [
      {
        title: 'Figuras de analogía',
        table: {
          head: ['Figura', 'Qué hace', 'Ejemplo'],
          rows: [
            ['la comparaison', 'compara con un nexo', 'Il est fort comme un lion.'],
            ['la métaphore', 'compara sin nexo', 'Cet homme est un lion.'],
            ['la personnification', 'da rasgos humanos a una cosa', 'La ville dort.'],
          ],
        },
      },
      {
        title: 'Figuras de intensidad',
        table: {
          head: ['Figura', 'Qué hace', 'Ejemplo'],
          rows: [
            ["l'hyperbole", 'exagera', "Je meurs de faim."],
            ['la litote', 'dice menos para sugerir más', "Va, je ne te hais point. (Corneille)"],
            ["l'euphémisme", 'suaviza una realidad dura', 'Il nous a quittés. (= ha muerto)'],
            ["l'anaphore", 'repite al inicio de cada frase', 'Paris outragé! Paris brisé! Paris martyrisé!'],
          ],
        },
        tip: 'La litote es muy francesa. *Ce n\'est pas mauvais* suele querer decir "está muy bueno", y *Je ne te hais point* significa en realidad "te amo".',
      },
      {
        title: 'Figuras de oposición y sonido',
        points: [
          "**L'antithèse**: opone dos ideas. *Je vis, je meurs.* (Louise Labé)",
          "**L'oxymore**: une dos palabras contrarias. *Cette obscure clarté.* (Corneille)",
          "**L'allitération**: repite consonantes. *Pour qui sont ces serpents qui sifflent sur vos têtes?* (Racine)",
          '**La métonymie**: nombra algo por otra cosa cercana. *Boire un verre.* (= el contenido)',
        ],
        examples: [
          ex('Ce n\'est pas bête, ton idée!', '¡Tu idea es muy buena! (litote)'),
        ],
      },
    ],
    vocab: vocab(`
      la figure de style | la figura retórica | Identifier une figure de style.
      la métaphore | la metáfora | Une métaphore filée.
      la comparaison | la comparación | Une comparaison avec « comme ».
      l'hyperbole | la hipérbole | Je meurs de faim!
      la litote | la lítote | Ce n'est pas mauvais.
      l'euphémisme | el eufemismo | Il nous a quittés.
      l'antithèse | la antítesis | Le jour et la nuit.
      l'oxymore | el oxímoron | Une obscure clarté.
      l'allitération | la aliteración | Des serpents qui sifflent.
      la personnification | la personificación | La mer gronde.
      la métonymie | la metonimia | Boire un verre.
      haïr | odiar | Je ne te hais point.
      le vers | el verso | Un vers de Racine.
    `),
    practice: [
      mc('*Je meurs de faim* es…', ["une hyperbole", 'une litote', 'une métaphore', 'un euphémisme']),
      mc('*Cet homme est un lion* es…', ['une métaphore', 'une comparaison', 'une antithèse', 'une allitération']),
      mc('*Il nous a quittés* (ha muerto) es…', ['un euphémisme', 'une hyperbole', 'une anaphore', 'un oxymore']),
      fill("Il est fort ___ un lion. (comparación)", 'comme'),
      fill("Cette obscure ___. (oxímoron, Corneille)", 'clarté'),
      fill("Va, je ne te ___ point. (litote, odiar)", 'hais'),
      fill("La ville ___. (personificación: duerme)", 'dort'),
      match([
        ['la litote', 'decir menos para sugerir más'],
        ["l'antithèse", 'oponer dos ideas'],
        ["l'anaphore", 'repetir al inicio'],
        ["l'allitération", 'repetir consonantes'],
      ], 'Une cada figura con lo que hace.'),
      order("Ce n'est pas bête, ton idée!", '¡Tu idea es muy buena!'),
      listen('Pour qui sont ces serpents qui sifflent sur vos têtes?'),
    ],
    exam: [
      mc('*Boire un verre* es…', ['une métonymie', 'une hyperbole', 'une litote', 'une personnification']),
      mc('*Je vis, je meurs* es…', ['une antithèse', 'une comparaison', 'un euphémisme', 'une métonymie']),
      mc('*Paris outragé! Paris brisé!* es…', ['une anaphore', 'une litote', 'un oxymore', 'une métonymie']),
      mc('Si un francés dice *Ce n\'est pas mauvais*, probablemente quiere decir…', ['que está muy bueno', 'que está malo', 'que no lo probó', 'que es barato']),
      fill("La mer ___. (personificación: ruge)", 'gronde'),
      fill("Une ___ filée recorre todo el poema. (metáfora)", 'métaphore'),
      fill("Un ___ de Racine. (verso)", 'vers'),
      fill("L'___ suaviza una realidad dura.", 'euphémisme'),
      fill("Une obscure clarté est un ___.", 'oxymore'),
      order('Il est fort comme un lion.', 'Es fuerte como un león.'),
      match([
        ['la comparaison', 'avec un outil comme'],
        ['la métaphore', 'sans outil de comparaison'],
        ["l'hyperbole", 'exagérer'],
        ["l'oxymore", 'deux mots contraires unis'],
      ]),
      listen('Va, je ne te hais point.'),
    ],
  },
  {
    id: 'fr-c2-faux-amis',
    level: 'C2',
    title: 'Faux amis et pièges pour hispanophones',
    titleEs: 'Falsos amigos y trampas típicas del hispanohablante',
    category: 'vocabulary',
    summary: 'Las palabras que se parecen al español pero significan otra cosa',
    goal: 'Eliminar los errores que delatan a un hispanohablante, incluso en nivel avanzado.',
    keywords: ['falsos amigos', 'faux amis', 'errores', 'trampas', 'hispanohablantes', 'interferencias'],
    lesson: [
      {
        title: 'Los falsos amigos más traicioneros',
        table: {
          head: ['Francés', 'NO es…', 'Sino…'],
          rows: [
            ['la carte', 'la carta (correo)', 'la tarjeta, el mapa, el menú'],
            ['la lettre', 'la letra (sola)', 'la carta (correo) y la letra'],
            ['constipé', 'constipado', 'estreñido (resfriado = enrhumé)'],
            ['embarrassé', 'embarazada', 'avergonzado, incómodo (embarazada = enceinte)'],
            ['la salade', 'solo ensalada', 'también la lechuga'],
            ['sensible', 'sensato', 'sensible (sensato = raisonnable)'],
            ['le vase', 'el vaso', 'el florero (el vaso = le verre)'],
            ['la discussion', 'la discusión fuerte', 'la conversación (pelea = la dispute)'],
          ],
        },
      },
      {
        title: 'Errores de construcción típicos',
        points: [
          '*Je suis d\'accord **avec** toi* ✓ (no *de acuerdo contigo* calcado con *de*).',
          '*Penser **à** quelqu\'un* (pensar **en** alguien).',
          '*Rêver **de** quelque chose* (soñar **con** algo).',
          '*Se marier **avec** quelqu\'un* (casarse con), pero *épouser quelqu\'un* sin preposición.',
          '*J\'ai **20 ans*** (no *Je suis 20 ans*); *J\'ai froid* (no *Je suis froid*, que significa "soy frío").',
          '*Ça fait trois ans que…* o *depuis trois ans* (hace tres años que…).',
        ],
      },
      {
        title: 'Género diferente',
        table: {
          head: ['Francés', 'Español'],
          rows: [
            ['la mer', 'el mar'],
            ['le lait', 'la leche'],
            ['la dent', 'el diente'],
            ['le sang', 'la sangre'],
            ['la couleur', 'el color'],
            ['le nez', 'la nariz'],
          ],
        },
        tip: 'Las palabras en *-age* (le voyage, le fromage, le garage) son masculinas aunque en español muchas sean femeninas. Excepciones: *la plage, la page, l\'image, la cage*.',
      },
    ],
    vocab: vocab(`
      enrhumé | resfriado | Je suis enrhumé.
      constipé | estreñido | Faux ami: constipé.
      enceinte | embarazada | Elle est enceinte.
      embarrassé | incómodo, avergonzado | Je suis embarrassé.
      la carte | la tarjeta, el mapa | La carte bancaire.
      la lettre | la carta | Écrire une lettre.
      raisonnable | sensato | Sois raisonnable.
      sensible | sensible | Une personne sensible.
      la dispute | la pelea | Une dispute de couple.
      la discussion | la conversación | Une discussion intéressante.
      le verre | el vaso | Un verre d'eau.
      le vase | el florero | Un vase de fleurs.
      la mer | el mar | La mer est calme.
      le lait | la leche | Du lait froid.
    `),
    practice: [
      mc('Tengo un resfriado:', ['Je suis enrhumé.', 'Je suis constipé.', 'Je suis embarrassé.', 'Je suis froid.']),
      mc('Ella está embarazada:', ['Elle est enceinte.', 'Elle est embarrassée.', 'Elle est enrhumée.', 'Elle est embarazée.']),
      mc('*une carte bancaire* es…', ['una tarjeta bancaria', 'una carta del banco', 'un mapa del banco', 'un contrato bancario']),
      fill("Je pense ___ toi. (pienso en ti)", 'à'),
      fill("J'___ vingt ans. (tengo)", 'ai'),
      fill("Un ___ d'eau, s'il vous plaît. (vaso)", 'verre'),
      fill("___ mer est calme. (artículo)", 'La'),
      match([
        ['la dispute', 'la pelea'],
        ['la discussion', 'la conversación'],
        ['raisonnable', 'sensato'],
        ['le vase', 'el florero'],
      ]),
      order("Je suis d'accord avec toi.", 'Estoy de acuerdo contigo.'),
      listen('Elle est enceinte de six mois.'),
    ],
    exam: [
      mc('Sueño con viajar:', ['Je rêve de voyager.', 'Je rêve avec voyager.', 'Je rêve en voyager.', 'Je rêve à voyager avec.']),
      mc('*Je suis froid* significa…', ['soy una persona fría', 'tengo frío', 'hace frío', 'estoy enfermo']),
      mc('¿Cuál es femenina?', ['la plage', 'le voyage', 'le fromage', 'le garage']),
      mc('*Je suis embarrassé* significa…', ['estoy incómodo', 'estoy embarazado', 'estoy embarcado', 'estoy enfermo']),
      fill("Il a épousé Marie. = Il s'est marié ___ Marie.", 'avec'),
      fill("J'ai mal ___ dents. (à + les)", 'aux'),
      fill("Du ___ froid, s'il te plaît. (leche)", 'lait'),
      fill("Sois ___! (sensato)", 'raisonnable'),
      fill("Ça ___ trois ans que j'habite ici. (hace)", 'fait'),
      order('Ça fait trois ans que j\'habite ici.', 'Hace tres años que vivo aquí.'),
      match([
        ['enrhumé', 'resfriado'],
        ['constipé', 'estreñido'],
        ['enceinte', 'embarazada'],
        ['le nez', 'la nariz'],
      ]),
      listen("J'ai écrit une lettre à ma grand-mère."),
    ],
  },
];
