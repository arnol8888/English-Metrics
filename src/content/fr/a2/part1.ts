import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part1: Unit[] = [
  {
    id: 'fr-a2-passe-compose-avoir',
    level: 'A2',
    title: 'Le passé composé avec avoir',
    titleEs: 'El pasado compuesto con avoir (j\'ai mangé)',
    category: 'grammar',
    summary: 'El pasado más usado: avoir + participio, participios regulares e irregulares',
    goal: 'Contar lo que hiciste ayer, el fin de semana o en tus vacaciones.',
    keywords: ['pasado', 'passé composé', 'participio', 'ayer', 'pretérito', 'avoir', 'qué hiciste'],
    lesson: [
      {
        title: 'Cómo se forma',
        body: 'El *passé composé* cuenta **acciones terminadas** en el pasado. Equivale a "comí" y a "he comido". Se forma con el presente de *avoir* + el **participio**.',
        table: {
          head: ['Infinitivo', 'Participio', 'Ejemplo'],
          rows: [
            ['-er: parler', 'parl**é**', "J'ai parlé avec Marie."],
            ['-ir: finir', 'fin**i**', 'Tu as fini?'],
            ['-re: vendre', 'vend**u**', 'Il a vendu sa voiture.'],
          ],
        },
        examples: [
          ex("Hier, j'ai mangé au restaurant.", 'Ayer comí en el restaurante.'),
          ex('Nous avons regardé un film.', 'Vimos una película.'),
          ex('Ils ont fini le travail.', 'Terminaron el trabajo.'),
        ],
      },
      {
        title: 'Participios irregulares',
        table: {
          head: ['Infinitivo', 'Participio', 'Español'],
          rows: [
            ['avoir', '`eu`', 'tenido'],
            ['être', '`été`', 'sido, estado'],
            ['faire', '`fait`', 'hecho'],
            ['prendre', '`pris`', 'tomado'],
            ['mettre', '`mis`', 'puesto'],
            ['voir', '`vu`', 'visto'],
            ['boire', '`bu`', 'bebido'],
            ['lire', '`lu`', 'leído'],
            ['écrire', '`écrit`', 'escrito'],
            ['dire', '`dit`', 'dicho'],
            ['pouvoir / vouloir / devoir', '`pu` / `voulu` / `dû`', 'podido / querido / debido'],
          ],
        },
        tip: '*eu* (de avoir) se pronuncia "ü", como una sola vocal.',
      },
      {
        title: 'Negación y preguntas',
        body: 'La negación rodea al **auxiliar**: *Je **n\'**ai **pas** mangé.* En la inversión, el sujeto va tras el auxiliar: *As-tu fini?*',
        points: [
          'Marcadores de tiempo: *hier* (ayer), *avant-hier* (anteayer), *la semaine dernière* (la semana pasada), *il y a deux jours* (hace dos días), *déjà* (ya), *pas encore* (todavía no).',
          '*déjà* y *pas encore* van entre el auxiliar y el participio: *J\'ai **déjà** mangé.* *Je n\'ai **pas encore** fini.*',
        ],
        examples: [
          ex("Je n'ai pas vu le film.", 'No vi la película.'),
          ex("Qu'est-ce que tu as fait ce week-end?", '¿Qué hiciste este fin de semana?'),
        ],
      },
    ],
    vocab: vocab(`
      hier | ayer | Hier, j'ai travaillé.
      avant-hier | anteayer | Avant-hier, il a plu.
      dernier | pasado (último) | La semaine dernière.
      il y a | hace (tiempo) | Il y a deux jours.
      déjà | ya | J'ai déjà mangé.
      pas encore | todavía no | Je n'ai pas encore fini.
      voir | ver | J'ai vu un bon film.
      lire | leer | Tu as lu ce livre?
      écrire | escribir | Elle a écrit une lettre.
      mettre | poner | J'ai mis la table.
      dire | decir | Il a dit bonjour.
      oublier | olvidar | J'ai oublié mes clés.
      perdre | perder | Il a perdu son portable.
      rencontrer | conocer (a alguien) | J'ai rencontré Paul.
      le week-end dernier | el fin de semana pasado | Le week-end dernier, on a fait du ski.
    `),
    practice: [
      mc("Hier, j'___ mangé une pizza.", ['ai', 'as', 'a', 'suis']),
      mc('Participio de *faire*:', ['fait', 'fairé', 'faisé', 'fai']),
      mc('Participio de *voir*:', ['vu', 'voi', 'voyé', 'vi']),
      fill('Nous ___ regardé la télé. (avoir)', 'avons'),
      fill('Tu as ___ ce livre? (lire)', 'lu'),
      fill("Il a ___ sa voiture. (vendre)", 'vendu'),
      fill("Je n'ai ___ vu le film.", 'pas'),
      match([
        ['prendre', 'pris'],
        ['boire', 'bu'],
        ['écrire', 'écrit'],
        ['mettre', 'mis'],
      ]),
      order("Hier, j'ai mangé au restaurant.", 'Ayer comí en el restaurante.'),
      listen("J'ai oublié mes clés."),
    ],
    exam: [
      mc('Ils ___ fini le travail.', ['ont', 'sont', 'avons', 'a']),
      mc('Participio de *prendre*:', ['pris', 'prendu', 'prendé', 'prit']),
      mc('Todavía no terminé =', ["Je n'ai pas encore fini.", "Je n'ai pas déjà fini.", "Je n'ai fini pas encore.", "J'ai pas encore finir."]),
      mc('*Il a eu* se pronuncia…', ['"il a ü"', '"il a eu" (e-u)', '"il a o"', '"il a ei"']),
      fill('Elle a ___ une lettre. (écrire)', 'écrit'),
      fill("Qu'est-ce que vous avez ___ hier? (faire)", 'fait'),
      fill("J'ai ___ un café. (boire)", 'bu'),
      fill("J'ai mangé ___ deux heures. (hace dos horas)", 'il y a'),
      fill('Il a ___ bonjour. (dire)', 'dit'),
      order("Je n'ai pas vu le film.", 'No vi la película.'),
      match([
        ['hier', 'ayer'],
        ['déjà', 'ya'],
        ['oublier', 'olvidar'],
        ['perdre', 'perder'],
      ]),
      listen('Nous avons regardé un film.'),
    ],
  },
  {
    id: 'fr-a2-passe-compose-etre',
    level: 'A2',
    title: 'Le passé composé avec être',
    titleEs: 'El pasado compuesto con être (je suis allé)',
    category: 'grammar',
    summary: 'Los verbos de movimiento y los pronominales, con concordancia del participio',
    goal: 'Saber cuándo usar être en el pasado y hacer concordar el participio.',
    keywords: ['pasado', 'passé composé', 'être', 'movimiento', 'concordancia', 'participio', 'fui', 'llegué'],
    lesson: [
      {
        title: 'Los verbos de "la casa de être"',
        body: 'Unos **15 verbos**, casi todos de movimiento o cambio de estado, usan *être* en lugar de *avoir*. Imagina una casa: se **llega**, se **entra**, se **sube**, se **baja**, se **sale**, se **nace** y se **muere** en ella.',
        table: {
          head: ['Verbo', 'Participio', 'Contrario'],
          rows: [
            ['aller (ir)', 'allé', 'venir → venu'],
            ['arriver (llegar)', 'arrivé', 'partir → parti'],
            ['entrer (entrar)', 'entré', 'sortir → sorti'],
            ['monter (subir)', 'monté', 'descendre → descendu'],
            ['naître (nacer)', 'né', 'mourir → mort'],
            ['rester (quedarse)', 'resté', 'tomber (caer) → tombé'],
            ['revenir, rentrer, retourner (volver)', 'revenu, rentré, retourné', ''],
          ],
        },
      },
      {
        title: 'La concordancia',
        body: 'Con *être*, el participio **concuerda con el sujeto**, como un adjetivo: + *e* en femenino, + *s* en plural.',
        examples: [
          ex('Il est allé au cinéma.', 'Él fue al cine.'),
          ex('Elle est allée au cinéma.', 'Ella fue al cine.'),
          ex('Ils sont arrivés hier.', 'Llegaron ayer.'),
          ex('Elles sont nées en 1990.', 'Ellas nacieron en 1990.'),
        ],
        tip: 'Casi siempre la concordancia **no se oye** (*allé*, *allée*, *allés* suenan igual), pero se escribe y cuenta en el examen.',
      },
      {
        title: 'Los verbos pronominales',
        body: 'Todos los verbos pronominales usan *être* en el pasado. El pronombre va **antes** del auxiliar.',
        examples: [
          ex('Je me suis levé à sept heures.', 'Me levanté a las siete.'),
          ex('Elle s\'est couchée tard.', 'Se acostó tarde.'),
          ex('Nous nous sommes amusés.', 'Nos divertimos.'),
          ex("Il ne s'est pas réveillé.", 'No se despertó.'),
        ],
      },
    ],
    vocab: vocab(`
      arriver | llegar | Le train est arrivé.
      partir | irse | Elle est partie à huit heures.
      entrer | entrar | Nous sommes entrés.
      sortir | salir | Ils sont sortis hier soir.
      monter | subir | Je suis monté au troisième étage.
      descendre | bajar | Elle est descendue du bus.
      tomber | caerse | Il est tombé dans la rue.
      rester | quedarse | Je suis resté à la maison.
      naître | nacer | Je suis né à Monterrey.
      mourir | morir | Il est mort en 1885.
      rentrer | volver a casa | On est rentrés tard.
      revenir | regresar | Elle est revenue de Paris.
      s'amuser | divertirse | On s'est bien amusés.
      se promener | pasear | Nous nous sommes promenés.
      les vacances | las vacaciones | Pendant les vacances.
    `),
    practice: [
      mc('Hier, je ___ allé au parc.', ['suis', 'ai', 'es', 'est']),
      mc('Elle est ___ à huit heures. (partir)', ['partie', 'parti', 'partis', 'partu']),
      mc('¿Qué verbo usa **avoir** en pasado?', ['manger', 'arriver', 'tomber', 'naître']),
      fill('Ils sont ___ hier. (arriver)', 'arrivés'),
      fill('Nous ___ restés à la maison. (être)', 'sommes'),
      fill("Elle s'est ___ tard. (coucher)", 'couchée'),
      fill('Je suis ___ du bus. (descendre)', 'descendu'),
      match([
        ['naître', 'né'],
        ['mourir', 'mort'],
        ['venir', 'venu'],
        ['descendre', 'descendu'],
      ]),
      order('Je suis né à Monterrey.', 'Nací en Monterrey.'),
      listen('Elle est allée au cinéma.'),
    ],
    exam: [
      mc('Nous ___ sortis hier soir.', ['sommes', 'avons', 'êtes', 'sont']),
      mc('Marie et Julie sont ___.', ['venues', 'venus', 'venue', 'venu']),
      mc('Je me ___ levé à six heures.', ['suis', 'ai', 'me', 'est']),
      mc('Negación de *Il s\'est réveillé*:', ["Il ne s'est pas réveillé.", "Il s'est ne pas réveillé.", "Il ne s'est réveillé pas.", "Il n'est pas se réveillé."]),
      fill('Il est ___ dans la rue. (tomber)', 'tombé'),
      fill('Vous ___ allés où? (être)', 'êtes'),
      fill('Elles sont ___ en 2001. (naître)', 'nées'),
      fill("J'___ mangé et je suis parti.", 'ai'),
      fill('Nous nous sommes bien ___. (amuser)', 'amusés'),
      order('Ils sont rentrés tard.', 'Volvieron tarde.'),
      match([
        ['monter', 'subir'],
        ['rester', 'quedarse'],
        ['entrer', 'entrar'],
        ['partir', 'irse'],
      ]),
      listen('Je suis resté à la maison.'),
    ],
  },
  {
    id: 'fr-a2-imparfait',
    level: 'A2',
    title: "L'imparfait",
    titleEs: 'El imperfecto (je parlais): descripciones y costumbres del pasado',
    category: 'grammar',
    summary: 'Formación desde "nous" y usos: describir, costumbres, "cuando era niño"',
    goal: 'Describir cómo eran las cosas y qué hacías habitualmente en el pasado.',
    keywords: ['imperfecto', 'pasado', 'costumbres', 'descripción', 'cuando era niño', 'solía', 'era', 'estaba'],
    lesson: [
      {
        title: 'Cómo se forma',
        body: 'Toma la forma de **nous** del presente, quita *-ons* y añade las terminaciones. ¡Todos los verbos son regulares menos **être** (*ét-*)!',
        table: {
          head: ['', 'parler (nous parlons → parl-)', 'être (ét-)'],
          rows: [
            ['je', 'parl**ais**', 'ét**ais**'],
            ['tu', 'parl**ais**', 'ét**ais**'],
            ['il / elle', 'parl**ait**', 'ét**ait**'],
            ['nous', 'parl**ions**', 'ét**ions**'],
            ['vous', 'parl**iez**', 'ét**iez**'],
            ['ils / elles', 'parl**aient**', 'ét**aient**'],
          ],
        },
        tip: '*-ais, -ait, -aient* suenan **igual**: "è". Ejemplos: *faire → nous faisons → je faisais*; *avoir → nous avons → j\'avais*.',
      },
      {
        title: 'Para qué sirve',
        points: [
          '**Describir** el pasado: personas, lugares, el tiempo, sentimientos. *Il faisait beau. J\'étais fatigué.*',
          '**Costumbres** (lo que solías hacer): *Quand j\'étais petit, je jouais au foot tous les jours.*',
          '**Acciones en progreso** (estaba haciendo): *Je regardais la télé.*',
        ],
        examples: [
          ex("Quand j'étais enfant, j'habitais à la campagne.", 'Cuando era niño, vivía en el campo.'),
          ex('Ma grand-mère faisait toujours des gâteaux.', 'Mi abuela siempre hacía pasteles.'),
          ex("Il y avait beaucoup de monde.", 'Había mucha gente.'),
        ],
      },
      {
        title: 'Expresiones útiles',
        points: [
          '*avant* (antes), *autrefois* (antaño), *à l\'époque* (en esa época), *d\'habitude* (normalmente), *tous les jours* (todos los días), *le dimanche* (los domingos).',
          '*il y avait* = había; *c\'était* = era / estuvo (*C\'était génial!*).',
        ],
      },
    ],
    vocab: vocab(`
      quand j'étais petit | cuando era pequeño | Quand j'étais petit, j'avais un chien.
      autrefois | antaño | Autrefois, la vie était simple.
      avant | antes | Avant, j'habitais à Lyon.
      à l'époque | en esa época | À l'époque, il n'y avait pas d'internet.
      d'habitude | normalmente | D'habitude, on dînait à huit heures.
      tous les jours | todos los días | Je marchais tous les jours.
      il y avait | había | Il y avait un grand jardin.
      c'était | era / estuvo | C'était magnifique.
      l'enfance | la infancia | Une enfance heureuse.
      la campagne | el campo | Nous vivions à la campagne.
      le village | el pueblo | Un petit village.
      le souvenir | el recuerdo | J'ai de bons souvenirs.
      se souvenir de | acordarse de | Je me souviens de ma maison.
      le gâteau | el pastel | Elle faisait des gâteaux.
    `),
    practice: [
      mc('Quand j\'étais petit, je ___ au foot.', ['jouais', 'jouait', 'jouaient', 'ai joué']),
      mc('Nous ___ à Paris. (habiter)', ['habitions', 'habitais', 'habitiez', 'habitons']),
      mc('Raíz del imperfecto de *faire*:', ['fais-', 'fai-', 'fer-', 'fait-']),
      fill('Il ___ beau. (faire)', 'faisait'),
      fill("J'___ fatigué. (être)", 'étais'),
      fill('Ils ___ toujours ensemble. (être)', 'étaient'),
      fill("Il y ___ beaucoup de monde. (avoir)", 'avait'),
      match([
        ['autrefois', 'antaño'],
        ['avant', 'antes'],
        ['le souvenir', 'el recuerdo'],
        ['la campagne', 'el campo'],
      ]),
      order("Quand j'étais enfant, j'avais un chien.", 'Cuando era niño, tenía un perro.'),
      listen("C'était magnifique."),
    ],
    exam: [
      mc('Vous ___ où avant? (habiter)', ['habitiez', 'habitez', 'habitions', 'habitaient']),
      mc('Ella estaba viendo la tele =', ['Elle regardait la télé.', 'Elle a regardé la télé.', 'Elle regarde la télé.', 'Elle regardais la télé.']),
      mc('¿Qué verbo tiene raíz irregular en imperfecto?', ['être', 'avoir', 'aller', 'faire']),
      mc('*je parlais* y *ils parlaient* suenan…', ['igual', 'distinto: "parlé" y "parlen"', 'distinto: "parlè" y "parlàn"', 'distinto en la última sílaba']),
      fill("J'___ dix ans. (avoir)", 'avais'),
      fill('Nous ___ du vélo le dimanche. (faire)', 'faisions'),
      fill('Tu ___ beaucoup? (lire)', 'lisais'),
      fill("Ma grand-mère ___ toujours. (chanter)", 'chantait'),
      fill('Il y ___ un grand jardin.', 'avait'),
      order('Avant, je prenais le bus tous les jours.', 'Antes, tomaba el autobús todos los días.'),
      match([
        ["c'était", 'era / estuvo'],
        ['il y avait', 'había'],
        ["d'habitude", 'normalmente'],
        ["l'enfance", 'la infancia'],
      ]),
      listen("Il faisait très froid."),
    ],
  },
  {
    id: 'fr-a2-pc-imparfait',
    level: 'A2',
    title: 'Passé composé ou imparfait?',
    titleEs: '¿Passé composé o imperfecto? Contar una historia',
    category: 'grammar',
    summary: 'El decorado y la acción: cómo combinar los dos pasados al narrar',
    goal: 'Contar una historia en pasado eligiendo bien entre los dos tiempos.',
    keywords: ['pasado', 'narrar', 'historia', 'contraste', 'imperfecto', 'passé composé', 'contar'],
    lesson: [
      {
        title: 'El decorado y la acción',
        body: 'Piensa en una película. El **imperfecto** es el **decorado**: cómo era todo, qué pasaba de fondo. El **passé composé** son las **acciones** que hacen avanzar la historia.',
        table: {
          head: ['Imparfait (decorado)', 'Passé composé (acción)'],
          rows: [
            ['descripción, sentimientos, el tiempo', 'acción puntual, terminada'],
            ['costumbre repetida', 'acción única'],
            ['acción en progreso (estaba haciendo)', 'acción que interrumpe'],
            ['Il pleuvait. Il était tard.', 'Soudain, quelqu\'un a sonné.'],
          ],
        },
      },
      {
        title: 'La interrupción',
        body: 'Una acción en progreso (imperfecto) es interrumpida por otra (passé composé). Palabras pista: *quand* (cuando), *soudain / tout à coup* (de repente).',
        examples: [
          ex('Je dormais quand le téléphone a sonné.', 'Dormía cuando sonó el teléfono.'),
          ex('Nous mangions quand tout à coup la lumière s\'est éteinte.', 'Comíamos cuando de repente se apagó la luz.'),
          ex('Il faisait beau, alors nous sommes allés à la plage.', 'Hacía buen tiempo, así que fuimos a la playa.'),
        ],
      },
      {
        title: 'Pistas para elegir',
        points: [
          '**Imperfecto**: *d\'habitude, souvent, tous les jours, toujours, autrefois, quand j\'étais petit*.',
          '**Passé composé**: *un jour, soudain, tout à coup, hier, une fois, ce matin, trois fois* (un número concreto de veces).',
          'Un consejo: si en español usarías "comía / estaba comiendo", es imperfecto. Si usarías "comí", es passé composé.',
        ],
        tip: 'Cambio de significado: *Je connaissais Paul* (lo conocía, ya lo conocía) / *J\'ai connu Paul en 2010* (conocí a Paul en 2010).',
      },
    ],
    vocab: vocab(`
      soudain | de repente | Soudain, il a crié.
      tout à coup | de repente | Tout à coup, la porte s'est ouverte.
      un jour | un día | Un jour, j'ai rencontré un chat.
      pendant que | mientras | Pendant que je cuisinais, il est arrivé.
      sonner | sonar | Le téléphone a sonné.
      dormir | dormir | Je dormais.
      l'histoire | la historia | Raconte-moi une histoire.
      raconter | contar | Il raconte ses vacances.
      la nuit | la noche | Il faisait nuit.
      la lumière | la luz | La lumière s'est éteinte.
      se passer | pasar, ocurrir | Qu'est-ce qui s'est passé?
      d'abord | primero | D'abord, on a mangé.
      ensuite | después | Ensuite, on est sortis.
      enfin | por fin / finalmente | Enfin, on est rentrés.
    `),
    practice: [
      mc('Je ___ quand il est arrivé.', ['dormais', 'ai dormi', 'dors', 'dormi']),
      mc('Hier, nous ___ au musée.', ['sommes allés', 'allions', 'allons', 'allé']),
      mc('Il ___ beau ce jour-là.', ['faisait', 'a fait', 'fait', 'faisaient']),
      mc('Quand j\'étais petit, je ___ souvent chez ma tante.', ['allais', 'suis allé', 'vais', 'allé']),
      fill('Soudain, le téléphone ___ sonné.', 'a'),
      fill("Pendant que je cuisinais, il ___ arrivé.", 'est'),
      fill('Il ___ nuit et il pleuvait. (faire)', 'faisait'),
      match([
        ['soudain', 'de repente'],
        ["d'abord", 'primero'],
        ['ensuite', 'después'],
        ['enfin', 'finalmente'],
      ]),
      order('Je dormais quand le téléphone a sonné.', 'Dormía cuando sonó el teléfono.'),
      listen("Qu'est-ce qui s'est passé?"),
    ],
    exam: [
      mc('Tous les étés, nous ___ à la mer.', ['allions', 'sommes allés', 'allons', 'irons']),
      mc('Un jour, elle ___ un ancien ami.', ['a rencontré', 'rencontrait', 'rencontre', 'rencontrais']),
      mc('Conocí a Paul en 2010 =', ["J'ai connu Paul en 2010.", 'Je connaissais Paul en 2010.', 'Je connais Paul en 2010.', "J'étais connu Paul en 2010."]),
      mc('¿Qué pista pide **imperfecto**?', ["d'habitude", 'soudain', 'un jour', 'trois fois']),
      fill('Il ___ trois fois à Paris. (aller, passé composé)', 'est allé'),
      fill('Nous ___ quand la lumière s\'est éteinte. (manger)', 'mangions'),
      fill("J'___ fatigué, alors je suis rentré. (être)", 'étais'),
      fill('Tout à coup, elle ___ crié. (avoir)', 'a'),
      fill('La maison ___ grande et belle. (être)', 'était'),
      order('Il faisait beau, alors nous sommes sortis.', 'Hacía buen tiempo, así que salimos.'),
      match([
        ['pendant que', 'mientras'],
        ['raconter', 'contar'],
        ['un jour', 'un día'],
        ['sonner', 'sonar'],
      ]),
      listen('Il pleuvait quand je suis sorti.'),
    ],
  },
  {
    id: 'fr-a2-pronoms-cod-coi',
    level: 'A2',
    title: 'Les pronoms COD et COI',
    titleEs: 'Los pronombres de objeto directo e indirecto (le, la, lui, leur)',
    category: 'grammar',
    summary: 'lo, la, los / le, les en francés, y dónde se colocan',
    goal: 'Evitar repeticiones sustituyendo personas y cosas por pronombres.',
    keywords: ['pronombres', 'objeto directo', 'objeto indirecto', 'lo', 'la', 'le', 'les', 'lui', 'leur'],
    lesson: [
      {
        title: 'Objeto directo (COD)',
        body: 'Sustituye a algo o alguien que recibe la acción **sin preposición**: *Je regarde **le film*** → *Je **le** regarde.*',
        table: {
          head: ['Persona', 'COD', 'Ejemplo'],
          rows: [
            ['me / te', '`me` / `te`', 'Il me regarde.'],
            ['lo / la', '`le` / `la` (`l\'`)', "Je le connais. Je l'aime."],
            ['nos / os', '`nous` / `vous`', 'Elle nous invite.'],
            ['los / las', '`les`', 'Je les achète.'],
          ],
        },
      },
      {
        title: 'Objeto indirecto (COI)',
        body: 'Sustituye a **una persona** introducida por **à**: *Je parle **à Marie*** → *Je **lui** parle.* Verbos típicos: *parler à, téléphoner à, écrire à, donner à, dire à, demander à, répondre à*.',
        table: {
          head: ['Persona', 'COI'],
          rows: [
            ['me / te', '`me` / `te`'],
            ['le (a él / a ella)', '`lui`'],
            ['nos / os', '`nous` / `vous`'],
            ['les (a ellos / a ellas)', '`leur`'],
          ],
        },
        tip: '*Lui* sirve para él **y** para ella: *Je téléphone à Paul / à Julie → Je **lui** téléphone.*',
      },
      {
        title: 'Dónde se colocan',
        points: [
          'Antes del verbo conjugado: *Je **la** vois.* En negación: *Je ne **la** vois pas.*',
          'Con un infinitivo, antes del infinitivo: *Je vais **le** faire.* *Je veux **lui** parler.*',
          'En el passé composé, antes del auxiliar: *Je **l\'**ai vu.* *Je **leur** ai écrit.*',
        ],
        examples: [
          ex("Tu connais Sophie? — Oui, je la connais.", '¿Conoces a Sophie? Sí, la conozco.'),
          ex("Tu as parlé à tes parents? — Oui, je leur ai parlé.", '¿Hablaste con tus padres? Sí, les hablé.'),
          ex('Ce livre? Je vais le lire.', '¿Ese libro? Lo voy a leer.'),
        ],
      },
    ],
    vocab: vocab(`
      connaître | conocer | Je connais ce quartier.
      inviter | invitar | Il nous invite.
      téléphoner à | llamar por teléfono a | Je lui téléphone ce soir.
      donner | dar | Je leur donne un cadeau.
      demander | preguntar / pedir | Demande-lui!
      envoyer | enviar | Je t'envoie un message.
      prêter | prestar | Tu me prêtes ton stylo?
      offrir | regalar | Je lui offre des fleurs.
      montrer | mostrar | Je vous montre la ville.
      le cadeau | el regalo | Un beau cadeau.
      le message | el mensaje | J'ai reçu ton message.
      aider | ayudar | Je peux t'aider?
      expliquer | explicar | Le prof nous explique la règle.
      rendre | devolver | Je te rends ton livre.
    `),
    practice: [
      mc('Tu vois Paul? — Oui, je ___ vois.', ['le', 'lui', 'la', 'leur']),
      mc('Tu parles à Julie? — Oui, je ___ parle.', ['lui', 'la', 'le', 'leur']),
      mc('Je téléphone à mes parents → Je ___ téléphone.', ['leur', 'les', 'lui', 'leurs']),
      mc('¿Dónde va el pronombre? *Je vais ___ faire ___.*', ['Je vais le faire.', 'Je le vais faire.', 'Je vais faire le.', 'Le je vais faire.']),
      fill("J'adore cette chanson. Je ___ écoute tout le temps.", "l'"),
      fill('Ces chaussures? Je ___ achète.', 'les'),
      fill('Il ___ a écrit une lettre. (a ella)', 'lui'),
      match([
        ['donner', 'dar'],
        ['prêter', 'prestar'],
        ['offrir', 'regalar'],
        ['montrer', 'mostrar'],
      ]),
      order('Je ne la connais pas.', 'No la conozco.'),
      listen('Je lui téléphone ce soir.'),
    ],
    exam: [
      mc('Tu as vu le film? — Oui, je ___ ai vu.', ["l'", 'le', 'lui', 'les']),
      mc('Tu réponds au professeur? — Oui, je ___ réponds.', ['lui', 'le', 'la', 'leur']),
      mc('No los compro =', ['Je ne les achète pas.', 'Je les ne achète pas.', "Je n'achète pas les.", 'Je ne leur achète pas.']),
      mc('*Lui* puede significar…', ['a él o a ella', 'solo a él', 'a ellos', 'lo (cosa)']),
      fill('Je veux ___ parler. (a ellos)', 'leur'),
      fill('Il ___ invite à dîner. (nos)', 'nous'),
      fill('Tu me prêtes ton vélo? — Oui, je ___ le prête.', 'te'),
      fill('Les clés? Je ___ ai perdues.', 'les'),
      fill('Marie? Je ___ offre des fleurs.', 'lui'),
      order('Je leur ai envoyé un message.', 'Les envié un mensaje.'),
      match([
        ['connaître', 'conocer'],
        ['envoyer', 'enviar'],
        ['rendre', 'devolver'],
        ['expliquer', 'explicar'],
      ]),
      listen('Ce livre? Je vais le lire.'),
    ],
  },
];
