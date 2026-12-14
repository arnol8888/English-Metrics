import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part1: Unit[] = [
  {
    id: 'fr-c1-subjonctif-passe',
    level: 'C1',
    title: 'Le subjonctif passé',
    titleEs: 'El subjuntivo pasado: que j\'aie fini, qu\'elle soit partie',
    category: 'grammar',
    summary: 'Una acción terminada vista desde un sentimiento, una duda o una condición',
    goal: 'Decir "me alegra que hayas venido" o "dudo que lo haya entendido".',
    keywords: ['subjuntivo pasado', 'subjonctif passé', 'que j\'aie', 'que je sois', 'haya'],
    lesson: [
      {
        title: 'Cómo se forma',
        body: '**Subjuntivo presente de avoir o être + participio pasado.** Las reglas de *être* y de concordancia son las mismas que en el passé composé.',
        table: {
          head: ['avoir', 'être'],
          rows: [
            ["que j'aie fini", 'que je sois parti(e)'],
            ['que tu aies fini', 'que tu sois parti(e)'],
            ["qu'il / elle ait fini", "qu'il / elle soit parti(e)"],
            ['que nous ayons fini', 'que nous soyons parti(e)s'],
            ['que vous ayez fini', 'que vous soyez parti(e)(s)'],
            ["qu'ils / elles aient fini", "qu'ils / elles soient parti(e)s"],
          ],
        },
      },
      {
        title: 'Cuándo se usa',
        points: [
          'La acción de la subordinada es **anterior** a la principal: *Je suis content **que tu sois venu**.* (que hayas venido)',
          'Con *avant que* para algo que estará terminado: *Rentre **avant qu\'il ait fait** nuit.*',
          'Tras superlativos y *le seul, le premier*: *C\'est **le meilleur** film **que j\'aie vu**.*',
          'Compara: *Je doute qu\'il **comprenne**.* (ahora) / *Je doute qu\'il **ait compris**.* (ya)',
        ],
        examples: [
          ex("Je regrette que vous n'ayez pas pu venir.", 'Lamento que no hayan podido venir.'),
          ex("C'est la plus belle ville que j'aie visitée.", 'Es la ciudad más bonita que he visitado.'),
        ],
        tip: 'En el último ejemplo, *visitée* concuerda con *ville* porque el complemento directo (*que* = la ville) va antes de *avoir*.',
      },
    ],
    vocab: vocab(`
      regretter que | lamentar que | Je regrette que tu sois parti.
      douter que | dudar que | Je doute qu'il ait compris.
      être ravi que | estar encantado de que | Je suis ravi que vous soyez venus.
      avant que | antes de que | Avant qu'il ait fini.
      bien que | aunque | Bien qu'elle ait tout essayé.
      le seul | el único | Le seul livre que j'aie lu.
      s'étonner que | sorprenderse de que | Je m'étonne qu'il ait accepté.
      craindre que | temer que | Je crains qu'il soit parti.
      il est possible que | es posible que | Il est possible qu'elle ait oublié.
      avoir honte que | avergonzarse de que | J'ai honte qu'on ait perdu.
      réussir | lograr, aprobar | Je suis fier que tu aies réussi.
      se tromper | equivocarse | Il est possible que je me sois trompé.
    `),
    practice: [
      mc("Je suis content que tu ___ venu.", ['sois', 'es', 'aies', 'seras']),
      mc("Je doute qu'il ___ compris.", ['ait', 'a', 'soit', 'aura']),
      mc("C'est le meilleur film que j'___ vu.", ['aie', 'ai', 'avais', 'aurai']),
      fill("Je regrette que vous n'___ pas pu venir. (avoir)", 'ayez'),
      fill("Je suis ravi que vous ___ venus. (être)", 'soyez'),
      fill("Bien qu'elle ___ tout essayé, elle a échoué. (avoir)", 'ait'),
      fill("Il est possible que je me ___ trompé. (être)", 'sois'),
      match([
        ['regretter que', 'lamentar que'],
        ['douter que', 'dudar que'],
        ['craindre que', 'temer que'],
        ["s'étonner que", 'sorprenderse de que'],
      ]),
      order('Je suis fier que tu aies réussi.', 'Estoy orgulloso de que hayas aprobado.'),
      listen("Je suis content que tu sois venu."),
    ],
    exam: [
      mc("Il est possible qu'elle ___ oublié.", ['ait', 'a', 'est', 'soit']),
      mc("Je m'étonne qu'ils ___ partis si tôt.", ['soient', 'aient', 'sont', 'ont']),
      mc('¿Cuándo se usa el subjuntivo pasado?', ['para una acción anterior a la principal', 'para el futuro', 'para órdenes', 'nunca en francés hablado']),
      mc("C'est la plus belle ville que j'aie ___.", ['visitée', 'visité', 'visités', 'visiter']),
      fill("Je crains qu'il ne ___ déjà parti. (être)", 'soit'),
      fill("Rentre avant qu'il ___ fait nuit. (avoir)", 'ait'),
      fill("J'ai honte qu'on ___ perdu. (avoir)", 'ait'),
      fill("C'est le seul livre que j'___ lu.", 'aie'),
      fill("Je suis désolé que nous ___ arrivés en retard. (être)", 'soyons'),
      order("Je regrette que vous n'ayez pas pu venir.", 'Lamento que no hayan podido venir.'),
      match([
        ['que j\'aie fini', 'que haya terminado'],
        ['qu\'elle soit partie', 'que ella se haya ido'],
        ['que nous ayons vu', 'que hayamos visto'],
        ['qu\'ils soient venus', 'que ellos hayan venido'],
      ]),
      listen("Je doute qu'il ait compris."),
    ],
  },
  {
    id: 'fr-c1-accord-participe',
    level: 'C1',
    title: "L'accord du participe passé",
    titleEs: 'La concordancia del participio: la trampa favorita de los franceses',
    category: 'grammar',
    summary: 'Cuándo el participio cambia con avoir, con être y con los verbos pronominales',
    goal: 'Escribir sin errores de concordancia, como se exige en un texto formal.',
    keywords: ['concordancia', 'participio', 'accord', 'COD', 'pronominales', 'ortografía'],
    lesson: [
      {
        title: 'Las tres reglas',
        table: {
          head: ['Auxiliar', 'Regla', 'Ejemplo'],
          rows: [
            ['être', 'concuerda con el sujeto', 'Elles sont parties.'],
            ['avoir', 'NO concuerda… salvo si el COD va antes', 'Les clés? Je les ai trouvées.'],
            ['pronominal', 'como avoir: concuerda con el COD si va antes', 'Elle s\'est lavée. / Elle s\'est lavé les mains.'],
          ],
        },
      },
      {
        title: 'Con avoir: ¿dónde está el COD?',
        points: [
          '*J\'ai acheté **des fleurs**.* → COD después: sin concordancia.',
          '*Les fleurs **que** j\'ai achet**ées**.* → *que* = les fleurs, va antes.',
          '*Ces photos, je **les** ai pris**es** hier.* → *les* va antes.',
          '*Quelle robe as-tu choisi**e**?* → la pregunta pone el COD antes.',
          'Con *en* no hay concordancia: *Des pommes? J\'**en** ai mangé.*',
        ],
      },
      {
        title: 'Los verbos pronominales',
        points: [
          '*Elle s\'est lavée.* → *se* es COD (lavó a sí misma): concuerda.',
          '*Elle s\'est lavé **les mains**.* → el COD es *les mains* y va después: no concuerda.',
          '*Ils se sont parlé.* → *parler à*: *se* es indirecto, no concuerda.',
          'Lo mismo con *se téléphoner, se sourire, se plaire, se succéder*.',
        ],
        examples: [
          ex("Les lettres qu'il m'a écrites sont magnifiques.", 'Las cartas que me escribió son preciosas.'),
          ex('Elles se sont téléphoné hier soir.', 'Se llamaron anoche.'),
        ],
        tip: 'Pregúntate: "¿qué?" o "¿a quién?" después del verbo con avoir. Si la respuesta ya apareció antes en la frase, el participio concuerda con ella.',
      },
    ],
    vocab: vocab(`
      l'accord | la concordancia | Attention à l'accord!
      le participe passé | el participio pasado | Le participe passé de prendre.
      le complément d'objet direct | el complemento directo | Le COD est placé avant.
      trouver | encontrar | Je les ai trouvées.
      choisir | elegir | Quelle robe as-tu choisie?
      écrire | escribir | Les lettres qu'il a écrites.
      se téléphoner | llamarse por teléfono | Elles se sont téléphoné.
      se laver | lavarse | Elle s'est lavée.
      se succéder | sucederse | Les jours se sont succédé.
      se plaire | gustarse | Ils se sont plu tout de suite.
      la faute d'orthographe | la falta de ortografía | Une faute d'accord.
      la dictée | el dictado | Les Français adorent la dictée.
    `),
    practice: [
      mc('Les clés? Je les ai ___.', ['trouvées', 'trouvé', 'trouvés', 'trouver']),
      mc("J'ai ___ des fleurs.", ['acheté', 'achetées', 'achetés', 'achetée']),
      mc('Elles sont ___. (partir)', ['parties', 'parti', 'partis', 'partie']),
      fill("Quelle robe as-tu ___? (choisir)", 'choisie'),
      fill("Elle s'est ___ les mains. (laver)", 'lavé'),
      fill("Elle s'est ___. (laver, ella misma)", 'lavée'),
      fill("Ils se sont ___. (parler)", 'parlé'),
      match([
        ['Elles sont parties.', 'concuerda con el sujeto'],
        ['Je les ai trouvées.', 'COD antes del verbo'],
        ["J'ai trouvé les clés.", 'COD después: sin concordancia'],
        ["J'en ai mangé.", 'con en: sin concordancia'],
      ], 'Une cada frase con la regla que aplica.'),
      order("Les lettres qu'il m'a écrites sont magnifiques.", 'Las cartas que me escribió son preciosas.'),
      listen('Ces photos, je les ai prises hier.'),
    ],
    exam: [
      mc("Les fleurs que j'ai ___.", ['achetées', 'acheté', 'achetés', 'achetée']),
      mc('Elles se sont ___ hier soir. (téléphoner)', ['téléphoné', 'téléphonées', 'téléphonés', 'téléphonée']),
      mc('Des pommes? J\'en ai ___.', ['mangé', 'mangées', 'mangés', 'mangée']),
      mc('¿Por qué *Ils se sont parlé* no concuerda?', ['porque se dice parler à: se es indirecto', 'porque es plural', 'porque es pasado', 'porque es un error común']),
      fill("Ces photos, je les ai ___ hier. (prendre)", 'prises'),
      fill("Les jours se sont ___. (succéder)", 'succédé'),
      fill("La lettre qu'il a ___ est belle. (écrire)", 'écrite'),
      fill("Ils se sont ___ tout de suite. (plaire)", 'plu'),
      fill("Nous sommes ___ à midi. (arriver, nous = ellas)", 'arrivées'),
      order('Elles se sont téléphoné hier soir.', 'Se llamaron anoche.'),
      match([
        ['se laver (ella)', "elle s'est lavée"],
        ['prendre les photos (las)', 'je les ai prises'],
        ['choisir la robe (pregunta)', 'quelle robe as-tu choisie'],
        ['se parler (ellos)', 'ils se sont parlé'],
      ]),
      listen("Quelle robe as-tu choisie?"),
    ],
  },
  {
    id: 'fr-c1-passe-simple',
    level: 'C1',
    title: 'Le passé simple',
    titleEs: 'El passé simple: el pasado de los libros y los cuentos',
    category: 'grammar',
    summary: 'Reconocer y formar el tiempo literario de la narración',
    goal: 'Leer novelas, cuentos y artículos históricos en francés sin perderte.',
    keywords: ['passé simple', 'pasado simple', 'literatura', 'narración', 'il fut', 'il eut', 'novelas'],
    lesson: [
      {
        title: 'Para qué sirve',
        body: 'Es el pasado **escrito** de la narración: novelas, cuentos, biografías, historia. En la conversación se usa el passé composé. Casi siempre aparece en **tercera persona**.',
        examples: [
          ex('Il était une fois un roi qui vécut cent ans.', 'Había una vez un rey que vivió cien años.'),
          ex('Napoléon naquit en 1769.', 'Napoleón nació en 1769.'),
        ],
      },
      {
        title: 'Las terminaciones',
        table: {
          head: ['', '-er (parler)', '-ir / -re (finir, prendre)', '-oir y otros (vouloir, lire)'],
          rows: [
            ['il / elle', 'parla', 'finit / prit', 'voulut / lut'],
            ['ils / elles', 'parlèrent', 'finirent / prirent', 'voulurent / lurent'],
            ['je', 'parlai', 'finis / pris', 'voulus / lus'],
            ['nous', 'parlâmes', 'finîmes / prîmes', 'voulûmes / lûmes'],
          ],
        },
      },
      {
        title: 'Los irregulares que más verás',
        table: {
          head: ['Infinitivo', 'il / elle', 'ils / elles'],
          rows: [
            ['être', 'fut', 'furent'],
            ['avoir', 'eut', 'eurent'],
            ['faire', 'fit', 'firent'],
            ['venir', 'vint', 'vinrent'],
            ['voir', 'vit', 'virent'],
            ['naître', 'naquit', 'naquirent'],
            ['mourir', 'mourut', 'moururent'],
          ],
        },
        tip: 'Como en español, el imparfait describe el fondo y el passé simple las acciones: *Il **pleuvait** quand elle **entra**.* (Llovía cuando ella entró.)',
      },
    ],
    vocab: vocab(`
      il fut | fue | Ce fut un grand jour.
      il eut | tuvo | Il eut une idée.
      il fit | hizo | Elle fit un geste.
      il vint | vino | Il vint me voir.
      il vit | vio | Elle vit la lumière.
      il naquit | nació | Victor Hugo naquit en 1802.
      il mourut | murió | Il mourut à Paris.
      il prit | tomó | Il prit son manteau.
      il dit | dijo | « Bonjour », dit-elle.
      il était une fois | había una vez | Il était une fois une princesse.
      le conte | el cuento | Un conte de fées.
      le roman | la novela | Un roman de Zola.
      le récit | el relato | Un récit historique.
    `),
    practice: [
      mc('*Il fut* es el passé simple de…', ['être', 'faire', 'falloir', 'fuir']),
      mc('*Elle vit la lumière* significa…', ['Vio la luz.', 'Vive la luz.', 'Vivió la luz.', 'Ve la luz.']),
      mc('¿Dónde se usa el passé simple?', ['en novelas y cuentos', 'en una charla con amigos', 'en mensajes de texto', 'para el futuro']),
      fill("Il ___ son manteau et sortit. (prendre)", 'prit'),
      fill("Ils ___ très heureux. (être)", 'furent'),
      fill("« Bonjour », ___-elle. (dire)", 'dit'),
      fill("Elle ___ un geste de la main. (faire)", 'fit'),
      match([
        ['il eut', 'avoir'],
        ['il vint', 'venir'],
        ['il naquit', 'naître'],
        ['il mourut', 'mourir'],
      ], 'Une cada forma con su infinitivo.'),
      order('Il pleuvait quand elle entra.', 'Llovía cuando ella entró.'),
      listen('Il était une fois un roi qui vécut cent ans.'),
    ],
    exam: [
      mc('Passé simple de *parler*, ils:', ['parlèrent', 'parlaient', 'ont parlé', 'parleront']),
      mc('En la conversación, en lugar del passé simple se usa…', ['el passé composé', 'el futur simple', 'el subjonctif', 'el conditionnel']),
      mc('*Ils virent* =', ['vieron', 'vinieron', 'vivieron', 'verán']),
      mc('En *Il pleuvait quand elle entra*, *pleuvait* describe…', ['el fondo', 'la acción principal', 'el futuro', 'una orden']),
      fill("Victor Hugo ___ en 1802. (naître)", 'naquit'),
      fill("Il ___ une idée géniale. (avoir)", 'eut'),
      fill("Ils ___ me voir le lendemain. (venir)", 'vinrent'),
      fill("Elle ___ à Paris en 1934. (mourir)", 'mourut'),
      fill("Il était une ___ une princesse.", 'fois'),
      order('Napoléon naquit en 1769.', 'Napoleón nació en 1769.'),
      match([
        ['le conte', 'el cuento'],
        ['le roman', 'la novela'],
        ['le récit', 'el relato'],
        ['il dit', 'dijo'],
      ]),
      listen('Il prit son manteau et sortit.'),
    ],
  },
  {
    id: 'fr-c1-mise-en-relief',
    level: 'C1',
    title: 'La mise en relief',
    titleEs: 'Poner énfasis: c\'est… qui / que, ce qui… c\'est, moi je…',
    category: 'grammar',
    summary: 'Destacar la información importante de la frase, como hacen los nativos',
    goal: 'Dar énfasis natural: "lo que me molesta es…", "fue ella quien lo dijo".',
    keywords: ['énfasis', 'mise en relief', "c'est qui", "c'est que", 'ce qui', 'ce que', 'destacar'],
    lesson: [
      {
        title: "C'est… qui / C'est… que",
        points: [
          'Destaca el **sujeto** con *c\'est… qui*: *C\'est **Marie qui** a gagné.* (Fue Marie la que ganó.)',
          'Destaca **otra parte** con *c\'est… que*: *C\'est **demain que** je pars.* (Es mañana cuando me voy.)',
          'Con pronombres tónicos: *C\'est **moi qui** paie.* Ojo: el verbo concuerda con *moi*.',
          'En plural culto: *Ce **sont** eux qui ont raison.*',
        ],
      },
      {
        title: 'Ce qui… / Ce que…, c\'est…',
        points: [
          '*Ce qui* = sujeto: ***Ce qui** me plaît, c\'est la musique.*',
          '*Ce que* = complemento: ***Ce que** je veux, c\'est dormir.*',
          '*Ce dont* (con verbos con de): ***Ce dont** j\'ai besoin, c\'est de vacances.*',
          '*Ce à quoi* (con verbos con à): ***Ce à quoi** je pense, c\'est l\'avenir.*',
        ],
      },
      {
        title: 'La dislocación (francés hablado)',
        body: 'Se repite el elemento con un pronombre. Es típico del francés oral y suena muy natural.',
        examples: [
          ex("Moi, je n'aime pas ça.", 'A mí no me gusta eso.'),
          ex("Le chocolat, j'adore ça!", '¡El chocolate me encanta!'),
          ex('Ton frère, je ne le vois jamais.', 'A tu hermano nunca lo veo.'),
        ],
        tip: 'En un texto formal usa *c\'est… qui/que* y *ce qui… c\'est*. Deja la dislocación (*Moi, je…*) para hablar.',
      },
    ],
    vocab: vocab(`
      c'est… qui | es… quien | C'est lui qui l'a dit.
      c'est… que | es… donde, cuando, lo que | C'est ici que j'habite.
      ce qui | lo que (sujeto) | Ce qui compte, c'est la santé.
      ce que | lo que (complemento) | Ce que je veux, c'est partir.
      ce dont | lo que (con de) | Ce dont j'ai besoin, c'est de calme.
      ce à quoi | en lo que | Ce à quoi je pense…
      souligner | subrayar | Je voudrais souligner que…
      insister sur | insistir en | J'insiste sur ce point.
      l'essentiel | lo esencial | L'essentiel, c'est de participer.
      compter | importar, contar | Ce qui compte, c'est l'effort.
      agacer | molestar | Ce qui m'agace, c'est le bruit.
      l'avenir | el futuro | Je pense à l'avenir.
    `),
    practice: [
      mc("C'est moi qui ___. (payer)", ['paie', 'paye-t-il', 'paient', 'payons']),
      mc("___ me plaît, c'est la musique.", ['Ce qui', 'Ce que', 'Ce dont', "C'est"]),
      mc("___ j'ai besoin, c'est de vacances.", ['Ce dont', 'Ce que', 'Ce qui', 'Ce à quoi']),
      fill("C'est Marie ___ a gagné.", 'qui'),
      fill("C'est demain ___ je pars.", 'que'),
      fill("___ que je veux, c'est dormir.", 'Ce'),
      fill("Le chocolat, j'adore ___!", 'ça'),
      match([
        ['ce qui', 'lo que (sujeto)'],
        ['ce que', 'lo que (complemento)'],
        ['ce dont', 'lo que (con de)'],
        ['ce à quoi', 'en lo que'],
      ]),
      order("Ce qui compte, c'est la santé.", 'Lo que importa es la salud.'),
      listen("C'est lui qui l'a dit."),
    ],
    exam: [
      mc("C'est nous qui ___ raison.", ['avons', 'ont', 'a', 'avez']),
      mc("___ je pense, c'est l'avenir.", ['Ce à quoi', 'Ce que', 'Ce dont', 'Ce qui']),
      mc('¿Qué registro es *Moi, je n\'aime pas ça*?', ['hablado', 'jurídico', 'literario antiguo', 'incorrecto']),
      mc('Forma culta en plural:', ['Ce sont eux qui ont raison.', "C'est eux qui a raison.", 'Ce sont eux que ont raison.', 'Ce est eux qui ont raison.']),
      fill("___ qui m'agace, c'est le bruit.", 'Ce'),
      fill("C'est ici ___ j'habite.", 'que'),
      fill("L'___, c'est de participer. (lo esencial)", 'essentiel'),
      fill("Ton frère, je ne ___ vois jamais.", 'le'),
      fill("J'insiste ___ ce point.", 'sur'),
      order("C'est demain que je pars.", 'Es mañana cuando me voy.'),
      match([
        ["C'est Marie qui a gagné.", 'destaca el sujeto'],
        ["C'est demain que je pars.", 'destaca el tiempo'],
        ["Moi, je n'aime pas ça.", 'dislocación oral'],
        ["Ce que je veux, c'est dormir.", 'destaca el complemento'],
      ]),
      listen("Ce qui me plaît, c'est la musique."),
    ],
  },
];
