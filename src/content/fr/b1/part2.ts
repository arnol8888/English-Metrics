import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part2: Unit[] = [
  {
    id: 'fr-b1-discours-indirect',
    level: 'B1',
    title: 'Le discours indirect',
    titleEs: 'El estilo indirecto: contar lo que alguien dijo',
    category: 'grammar',
    summary: 'dire que, demander si, cambios de tiempo verbal, de pronombres y de marcadores de tiempo',
    goal: 'Repetir lo que otra persona dijo o preguntó, en presente y en pasado.',
    keywords: ['estilo indirecto', 'dijo que', 'preguntó si', 'reportar', 'discurso indirecto', 'citar'],
    lesson: [
      {
        title: 'Con el verbo en presente',
        body: 'Si el verbo introductor está en presente (*il dit, elle demande*), los tiempos **no cambian**. Solo cambian los pronombres.',
        table: {
          head: ['Discurso directo', 'Discurso indirecto'],
          rows: [
            ['"Je suis fatigué."', 'Il dit **qu\'**il est fatigué.'],
            ['"Tu viens?"', 'Elle demande **si** je viens.'],
            ['"Où habitez-vous?"', 'Il demande **où** nous habitons.'],
            ['"Qu\'est-ce que tu veux?"', 'Il demande **ce que** je veux.'],
            ['"Ferme la porte!"', 'Il me dit **de** fermer la porte.'],
          ],
        },
        tip: '*Est-ce que* desaparece en el estilo indirecto, y *qu\'est-ce que* se convierte en ***ce que***.',
      },
      {
        title: 'Con el verbo en pasado',
        body: 'Si el verbo introductor está en pasado (*il a dit*), los tiempos **retroceden**, igual que en español.',
        table: {
          head: ['Directo', 'Indirecto (il a dit que…)'],
          rows: [
            ['presente: "Je travaille."', 'imperfecto: il travaillait'],
            ['passé composé: "J\'ai fini."', 'plus-que-parfait: il avait fini'],
            ['futuro: "Je viendrai."', 'condicional: il viendrait'],
            ['futur proche: "Je vais partir."', 'il allait partir'],
          ],
        },
        points: [
          'Los marcadores de tiempo cambian: *aujourd\'hui → ce jour-là*, *demain → le lendemain*, *hier → la veille*, *la semaine prochaine → la semaine suivante*.',
        ],
        examples: [
          ex("Elle a dit qu'elle viendrait le lendemain.", 'Dijo que vendría al día siguiente.'),
          ex("Il m'a demandé si j'avais faim.", 'Me preguntó si tenía hambre.'),
        ],
      },
    ],
    vocab: vocab(`
      dire | decir | Il dit qu'il est malade.
      demander | preguntar | Elle demande si tu viens.
      répondre | responder | Il a répondu que non.
      expliquer | explicar | Elle a expliqué pourquoi.
      annoncer | anunciar | Il a annoncé son mariage.
      raconter | contar | Elle m'a raconté son voyage.
      affirmer | afirmar | Il affirme que c'est vrai.
      ajouter | añadir | Elle a ajouté qu'elle était désolée.
      le lendemain | el día siguiente | Le lendemain, il est parti.
      ce jour-là | ese día | Ce jour-là, il pleuvait.
      la semaine suivante | la semana siguiente | La semaine suivante.
      prétendre | asegurar (dudoso) | Il prétend qu'il ne savait rien.
      promettre | prometer | Il a promis qu'il viendrait.
      ce que | lo que | Je ne sais pas ce que tu veux.
    `),
    practice: [
      mc('"Tu as faim?" → Il demande ___ j\'ai faim.', ['si', 'que', 'ce que', 'est-ce que']),
      mc('"Qu\'est-ce que tu fais?" → Il demande ___ je fais.', ['ce que', "qu'est-ce que", 'si', 'que']),
      mc('"Je suis malade." → Il a dit qu\'il ___ malade.', ['était', 'est', 'sera', 'a été']),
      fill('"Je viendrai." → Elle a dit qu\'elle ___. (venir)', 'viendrait'),
      fill('"Assieds-toi." → Il me dit ___ m\'asseoir.', 'de'),
      fill('"J\'ai fini." → Il a dit qu\'il ___ fini.', 'avait'),
      fill('demain → le ___', 'lendemain'),
      match([
        ["aujourd'hui", 'ce jour-là'],
        ['demain', 'le lendemain'],
        ['hier', 'la veille'],
        ['la semaine prochaine', 'la semaine suivante'],
      ], 'Une cada palabra con su forma en estilo indirecto pasado.'),
      order("Il m'a demandé si j'avais faim.", 'Me preguntó si tenía hambre.'),
      listen("Elle a dit qu'elle viendrait le lendemain."),
    ],
    exam: [
      mc('"Où habites-tu?" → Il demande ___.', ['où j\'habite', 'où habites-tu', 'si où j\'habite', "ce que j'habite"]),
      mc('"Je vais partir." → Il a dit qu\'il ___ partir.', ['allait', 'va', 'irait', 'est allé']),
      mc('El estilo indirecto de una orden usa…', ['de + infinitivo', 'que + imperativo', 'si + infinitivo', 'ce que + presente']),
      mc('"Vous travaillez ici?" → Elle a demandé si nous ___ là.', ['travaillions', 'travaillons', 'travaillerons', 'avons travaillé']),
      fill('"J\'ai perdu mon sac." → Elle a dit qu\'elle avait ___ son sac.', 'perdu'),
      fill('Il a promis qu\'il ___ à l\'heure. (être, condicional)', 'serait'),
      fill("Je ne sais pas ___ tu veux. (lo que)", 'ce que'),
      fill('"Je pars aujourd\'hui." → Il a dit qu\'il partait ce ___-là.', 'jour'),
      fill('Elle m\'a ___ si j\'étais libre. (preguntado)', 'demandé'),
      order("Il a dit qu'il était fatigué.", 'Dijo que estaba cansado.'),
      match([
        ['annoncer', 'anunciar'],
        ['ajouter', 'añadir'],
        ['promettre', 'prometer'],
        ['affirmer', 'afirmar'],
      ]),
      listen("Il a promis qu'il viendrait."),
    ],
  },
  {
    id: 'fr-b1-relatifs-dont',
    level: 'B1',
    title: 'Dont, ce qui, ce que',
    titleEs: 'Los relativos dont, ce qui y ce que',
    category: 'grammar',
    summary: 'dont reemplaza a "de + algo"; ce qui / ce que significan "lo que"',
    goal: 'Completar el sistema de relativos y decir "lo que" correctamente.',
    keywords: ['relativos', 'dont', 'ce qui', 'ce que', 'lo que', 'del que', 'cuyo'],
    lesson: [
      {
        title: 'Dont',
        body: '*Dont* sustituye a un complemento con **de**: con verbos como *parler de, avoir besoin de, rêver de, se souvenir de* y para expresar **posesión** (cuyo).',
        examples: [
          ex("C'est le livre dont je t'ai parlé.", 'Es el libro del que te hablé.'),
          ex("Voici l'outil dont j'ai besoin.", 'Aquí está la herramienta que necesito.'),
          ex("J'ai un ami dont le père est pilote.", 'Tengo un amigo cuyo padre es piloto.'),
          ex("La ville dont je rêve est au bord de la mer.", 'La ciudad con la que sueño está junto al mar.'),
        ],
        tip: 'Pregúntate: ¿el verbo lleva *de*? *avoir besoin **de** quelque chose* → *la chose **dont** j\'ai besoin*.',
      },
      {
        title: 'Ce qui y ce que = lo que',
        table: {
          head: ['', 'Función', 'Ejemplo'],
          rows: [
            ['`ce qui`', 'sujeto (va seguido de verbo)', "Ce qui m'intéresse, c'est l'histoire."],
            ['`ce que`', 'objeto (va seguido de sujeto)', "Ce que je veux, c'est dormir."],
            ['`ce dont`', 'complemento con de', "Ce dont j'ai besoin, c'est de vacances."],
          ],
        },
        examples: [
          ex("Dis-moi ce qui se passe.", 'Dime lo que pasa.'),
          ex("Je ne comprends pas ce que tu dis.", 'No entiendo lo que dices.'),
          ex("Tout ce que je sais, c'est qu'il est parti.", 'Todo lo que sé es que se fue.'),
        ],
      },
    ],
    vocab: vocab(`
      dont | del que / cuyo | Le film dont je parle.
      ce qui | lo que (sujeto) | Ce qui compte, c'est toi.
      ce que | lo que (objeto) | Ce que je pense.
      ce dont | lo que (con de) | Ce dont tu as besoin.
      tout ce que | todo lo que | Tout ce que tu veux.
      se souvenir de | acordarse de | Le jour dont je me souviens.
      l'outil | la herramienta | Un outil utile.
      intéresser | interesar | Ça m'intéresse.
      compter | importar, contar | Ce qui compte, c'est la santé.
      se passer | pasar, ocurrir | Qu'est-ce qui se passe?
      être fier de | estar orgulloso de | Le projet dont je suis fier.
      s'occuper de | ocuparse de | La personne dont je m'occupe.
      le pilote | el piloto | Son père est pilote.
      au bord de la mer | junto al mar | Une maison au bord de la mer.
    `),
    practice: [
      mc("C'est le film ___ je t'ai parlé.", ['dont', 'que', 'qui', 'où']),
      mc('Dis-moi ___ te plaît.', ['ce qui', 'ce que', 'ce dont', 'qui']),
      mc("Je ne comprends pas ___ tu dis.", ['ce que', 'ce qui', 'dont', 'que ce']),
      fill("J'ai une amie ___ la mère est française. (cuya)", 'dont'),
      fill("___ j'ai besoin, c'est de dormir. (lo que, con de)", 'Ce dont'),
      fill("Tout ce ___ je sais, c'est ça.", 'que'),
      fill("___ m'intéresse, c'est l'histoire. (lo que, sujeto)", 'Ce qui'),
      match([
        ["l'outil", 'la herramienta'],
        ['compter', 'importar'],
        ['se souvenir de', 'acordarse de'],
        ["s'occuper de", 'ocuparse de'],
      ]),
      order("Voici l'outil dont j'ai besoin.", 'Aquí está la herramienta que necesito.'),
      listen("Ce qui compte, c'est la santé."),
    ],
    exam: [
      mc("Le projet ___ je suis fier est terminé.", ['dont', 'que', 'où', 'qui']),
      mc("___ se passe ici?", ["Qu'est-ce qui", "Qu'est-ce que", 'Ce qui', 'Dont']),
      mc('¿Por qué *dont* en *le livre dont je parle*?', ['Porque se dice parler de', 'Porque es un objeto directo', 'Porque es un lugar', 'Porque es sujeto']),
      mc('Lo que quiero es descansar =', ["Ce que je veux, c'est me reposer.", "Ce qui je veux, c'est me reposer.", "Ce dont je veux, c'est me reposer.", "Que je veux, c'est me reposer."]),
      fill("C'est la personne ___ je m'occupe.", 'dont'),
      fill("Je fais ___ je veux. (lo que)", 'ce que'),
      fill("Il m'a raconté ___ s'est passé. (lo que)", 'ce qui'),
      fill("Le jour ___ je me souviens le mieux…", 'dont'),
      fill("Tout ___ brille n'est pas or. (lo que)", 'ce qui'),
      order("J'ai un ami dont le père est pilote.", 'Tengo un amigo cuyo padre es piloto.'),
      match([
        ['ce qui', 'lo que + verbo'],
        ['ce que', 'lo que + sujeto'],
        ['ce dont', 'lo que (de)'],
        ['dont', 'cuyo / del que'],
      ]),
      listen('Je ne comprends pas ce que tu dis.'),
    ],
  },
  {
    id: 'fr-b1-doubles-pronoms',
    level: 'B1',
    title: 'Les doubles pronoms',
    titleEs: 'Dos pronombres juntos (je le lui donne, il m\'en parle)',
    category: 'grammar',
    summary: 'El orden de los pronombres cuando van dos juntos, también con el imperativo',
    goal: 'Combinar dos pronombres en el orden correcto.',
    keywords: ['pronombres', 'dobles pronombres', 'se lo', 'orden', 'le lui', 'me le'],
    lesson: [
      {
        title: 'El orden',
        body: 'Cuando hay dos pronombres, siguen siempre este orden antes del verbo:',
        table: {
          head: ['1', '2', '3', '4', '5'],
          rows: [
            ['me, te, se, nous, vous', 'le, la, les', 'lui, leur', 'y', 'en'],
          ],
        },
        examples: [
          ex('Il me le donne.', 'Me lo da.'),
          ex('Je le lui ai dit.', 'Se lo dije.'),
          ex('Tu nous les prêtes?', '¿Nos los prestas?'),
          ex("Il y en a.", 'Hay (de eso).'),
          ex('Elle leur en a parlé.', 'Les habló de ello.'),
        ],
        tip: 'En español decimos "**se** lo di", pero en francés es ***le lui*** (¡el orden es al revés!): *Je **le lui** ai donné.*',
      },
      {
        title: 'Con el imperativo afirmativo',
        body: 'En el imperativo afirmativo, el **objeto directo va primero** y todo va detrás del verbo con guiones. *Me* y *te* se vuelven *moi* y *toi*, salvo delante de *en*.',
        examples: [
          ex('Donne-le-moi!', '¡Dámelo!'),
          ex('Envoie-la-lui.', 'Envíasela.'),
          ex('Donne-m\'en!', '¡Dame (de eso)!'),
          ex('Ne me le donne pas.', 'No me lo des.'),
        ],
      },
    ],
    vocab: vocab(`
      donner | dar | Donne-le-moi.
      prêter | prestar | Je te le prête.
      envoyer | enviar | Je la lui envoie.
      rendre | devolver | Rends-les-leur.
      montrer | mostrar | Montre-la-moi.
      offrir | regalar | Je le lui ai offert.
      apporter | traer | Apporte-m'en un.
      expliquer | explicar | Je vous l'explique.
      emprunter | pedir prestado | Je l'ai emprunté.
      le cadeau | el regalo | Le cadeau? Je le lui donne.
      la recette | la receta | Il me l'a envoyée.
      le secret | el secreto | Je te le dis en secret.
      la photo | la foto | Montre-la-nous!
      vendre | vender | Il nous l'a vendue.
    `),
    practice: [
      mc('Le livre? Il ___ donne. (me lo)', ['me le', 'le me', 'me lui', 'lui me']),
      mc('La photo? Je ___ montre. (se la, a él)', ['la lui', 'lui la', 'se la', 'la le']),
      mc('¡Dámelo! =', ['Donne-le-moi!', 'Donne-moi-le!', 'Me le donne!', 'Donne-le-me!']),
      fill('Les clés? Je ___ leur rends.', 'les'),
      fill("Du café? Je t'___ apporte.", 'en'),
      fill('La recette? Il me ___ a envoyée.', "l'"),
      fill('Le secret? Ne me ___ dis pas!', 'le'),
      match([
        ['prêter', 'prestar'],
        ['emprunter', 'pedir prestado'],
        ['apporter', 'traer'],
        ['rendre', 'devolver'],
      ]),
      order('Je le lui ai dit.', 'Se lo dije.'),
      listen('Tu nous les prêtes?'),
    ],
    exam: [
      mc('Les cadeaux? Je ___ offre. (se los, a ellos)', ['les leur', 'leur les', 'les lui', 'se les']),
      mc('Elle ___ parlé. (les habló de ello)', ['leur en a', 'en leur a', 'leur y a', 'les en a']),
      mc('¡Dame (de eso)! =', ["Donne-m'en!", 'Donne-moi-en!', "M'en donne!", 'Donne-en-moi!']),
      mc('No me lo des =', ['Ne me le donne pas.', 'Ne le me donne pas.', 'Ne donne-le-moi pas.', 'Ne me donne le pas.']),
      fill('Envoie-___-lui. (la carta: la)', 'la'),
      fill('Il ___ l\'a vendue. (a nosotros)', 'nous'),
      fill('Je vous ___ explique. (lo)', "l'"),
      fill('Il y ___ a beaucoup.', 'en'),
      fill('Montre-la-___! (a nosotros)', 'nous'),
      order('Il me le donne.', 'Me lo da.'),
      match([
        ['me le', 'me lo'],
        ['le lui', 'se lo (a él)'],
        ['les leur', 'se los (a ellos)'],
        ["m'en", 'me (de eso)'],
      ]),
      listen('Donne-le-moi, s\'il te plaît.'),
    ],
  },
  {
    id: 'fr-b1-gerondif',
    level: 'B1',
    title: 'Le gérondif et le participe présent',
    titleEs: 'El gerundio francés: en parlant, en marchant',
    category: 'grammar',
    summary: 'en + -ant: simultaneidad, manera y condición; el participio presente escrito',
    goal: 'Decir que haces dos cosas a la vez y cómo consigues algo.',
    keywords: ['gerundio', 'en + ant', 'mientras', 'simultaneidad', 'manera', 'participio presente'],
    lesson: [
      {
        title: 'Cómo se forma',
        body: 'Forma de **nous** del presente, quita *-ons* y añade **-ant**. El gerundio lleva **en** delante.',
        table: {
          head: ['nous…', 'Gerundio', 'Español'],
          rows: [
            ['parlons', 'en parl**ant**', 'hablando'],
            ['finissons', 'en finiss**ant**', 'terminando'],
            ['faisons', 'en fais**ant**', 'haciendo'],
            ['prenons', 'en pren**ant**', 'tomando'],
          ],
        },
        tip: 'Tres irregulares: *être → **étant***, *avoir → **ayant***, *savoir → **sachant***.',
      },
      {
        title: 'Para qué sirve',
        points: [
          '**Dos acciones a la vez** (el mismo sujeto): *Il chante **en se douchant**.*',
          '**La manera o el medio:** *J\'ai appris le français **en regardant** des films.*',
          '**La condición:** ***En travaillant** plus, tu réussiras.* (Si trabajas más…)',
          '*tout en* insiste en la simultaneidad o en el contraste: *Il mange **tout en** travaillant.*',
        ],
        examples: [
          ex("Je l'ai vu en sortant du métro.", 'Lo vi al salir del metro.'),
          ex("On apprend en faisant des erreurs.", 'Se aprende cometiendo errores.'),
        ],
        tip: 'El sujeto del gerundio es **el mismo** que el del verbo principal. *Je l\'ai vu en sortant* = yo salía.',
      },
      {
        title: 'El participio presente (sin en)',
        body: 'Sin *en*, la forma en *-ant* aparece sobre todo por escrito y equivale a "que + verbo": *Les étudiants **parlant** espagnol* = los estudiantes que hablan español. También da causa: ***Étant** malade, il n\'est pas venu.*',
      },
    ],
    vocab: vocab(`
      en marchant | caminando | Je réfléchis en marchant.
      en attendant | mientras tanto / esperando | En attendant, lis ce livre.
      tout en | a la vez que | Il travaille tout en écoutant de la musique.
      réfléchir | reflexionar | Je réfléchis.
      apprendre | aprender | On apprend en pratiquant.
      pratiquer | practicar | Pratiquer tous les jours.
      réussir | lograr, aprobar | Tu réussiras.
      chanter | cantar | Il chante en conduisant.
      conduire | manejar | Ne téléphone pas en conduisant.
      le métro | el metro | En sortant du métro.
      étant | siendo / estando | Étant fatigué, je suis parti.
      ayant | teniendo | Ayant fini, il est sorti.
      sachant | sabiendo | Sachant ça, j'ai refusé.
      l'erreur | el error | On apprend de ses erreurs.
    `),
    practice: [
      mc('Il chante ___ se douchant.', ['en', 'à', 'par', 'pour']),
      mc('Gerundio de *faire*:', ['en faisant', 'en fairant', 'en faitant', 'en fesant']),
      mc('Gerundio de *être*:', ['en étant', 'en êtant', 'en soyant', 'en estant']),
      fill('Je réfléchis en ___. (marcher)', 'marchant'),
      fill("J'ai appris en ___ des films. (regarder)", 'regardant'),
      fill('Ne téléphone pas en ___. (conduire)', 'conduisant'),
      fill('En ___, lis ce livre. (attendre: mientras tanto)', 'attendant'),
      match([
        ['étant', 'siendo'],
        ['ayant', 'teniendo'],
        ['sachant', 'sabiendo'],
        ['tout en', 'a la vez que'],
      ]),
      order("On apprend en faisant des erreurs.", 'Se aprende cometiendo errores.'),
      listen("Je l'ai vu en sortant du métro."),
    ],
    exam: [
      mc('En ___ plus, tu réussiras. (travailler)', ['travaillant', 'travaillent', 'travaillé', 'travailler']),
      mc('Gerundio de *savoir*:', ['sachant', 'savant', 'saichant', 'sachent']),
      mc('*En sortant, j\'ai vu Marie.* ¿Quién salía?', ['yo', 'Marie', 'los dos', 'no se sabe']),
      mc('___ malade, il n\'est pas venu.', ['Étant', 'En étant', 'Être', 'Été']),
      fill('Il mange tout en ___. (lire)', 'lisant'),
      fill('Elle a trouvé du travail en ___ le journal. (lire)', 'lisant'),
      fill('En ___ tôt, tu auras le train. (partir)', 'partant'),
      fill('Nous parlons en ___. (manger)', 'mangeant'),
      fill('___ fini, il est sorti. (avoir)', 'Ayant'),
      order('Il travaille tout en écoutant de la musique.', 'Trabaja mientras escucha música.'),
      match([
        ['en marchant', 'caminando'],
        ['réfléchir', 'reflexionar'],
        ['conduire', 'manejar'],
        ['pratiquer', 'practicar'],
      ]),
      listen('On apprend en pratiquant tous les jours.'),
    ],
  },
];
