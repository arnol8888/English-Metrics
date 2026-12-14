import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part3: Unit[] = [
  {
    id: 'fr-a2-imperatif',
    level: 'A2',
    title: "L'impératif",
    titleEs: 'El imperativo: dar órdenes, consejos e instrucciones',
    category: 'grammar',
    summary: 'Tres formas (tu, nous, vous), la -s que desaparece, y los pronombres con guion',
    goal: 'Dar instrucciones, consejos y órdenes de forma natural.',
    keywords: ['imperativo', 'órdenes', 'instrucciones', 'consejos', 'mandar', 'ven', 'vamos'],
    lesson: [
      {
        title: 'Cómo se forma',
        body: 'El imperativo usa el presente **sin sujeto**, y solo tiene tres personas: *tu*, *nous* (vamos a…) y *vous*.',
        table: {
          head: ['Presente', 'Imperativo', 'Español'],
          rows: [
            ['tu parles', '`Parle!`', '¡Habla!'],
            ['nous parlons', '`Parlons!`', '¡Hablemos!'],
            ['vous parlez', '`Parlez!`', '¡Hablen! / ¡Hable!'],
            ['tu finis', '`Finis!`', '¡Termina!'],
            ['tu vas', '`Va!`', '¡Ve!'],
          ],
        },
        tip: 'Los verbos en **-er** (y *aller*) pierden la **-s** en la forma *tu*: *tu manges* → ***Mange!*** Con *finir, prendre, venir*, la -s se queda: *Prends! Viens!*',
      },
      {
        title: 'Los irregulares',
        table: {
          head: ['Verbo', 'tu', 'nous', 'vous'],
          rows: [
            ['être', 'sois', 'soyons', 'soyez'],
            ['avoir', 'aie', 'ayons', 'ayez'],
            ['savoir', 'sache', 'sachons', 'sachez'],
            ['vouloir', '—', '—', 'veuillez (formal)'],
          ],
        },
        examples: [
          ex('Sois sage!', '¡Pórtate bien!'),
          ex("N'ayez pas peur.", 'No tengan miedo.'),
          ex('Veuillez patienter.', 'Por favor, espere.'),
        ],
      },
      {
        title: 'Negación y pronombres',
        points: [
          'Negación: *ne* y *pas* rodean al verbo: ***Ne** parle **pas**!* ***Ne** mangez **pas** ici.*',
          'Afirmativo con pronombre: va **después** con guion: ***Regarde-moi!*** ***Prends-le!*** ***Dis-lui!***',
          '*me* y *te* se convierten en **moi** y **toi**: *Lève-**toi**!* (¡Levántate!)',
          'Negativo con pronombre: va **antes**, como siempre: ***Ne le prends pas!*** ***Ne te lève pas!***',
        ],
        tip: 'Delante de *y* y *en*, la -s vuelve por el sonido: *Vas-**y**!* (¡Ve! / ¡Adelante!), *Manges-**en**!*',
      },
    ],
    vocab: vocab(`
      écoute | escucha | Écoute-moi!
      regarde | mira | Regarde ça!
      viens | ven | Viens ici!
      attendez | esperen | Attendez une minute.
      allons-y | vamos | Allons-y!
      vas-y | adelante | Vas-y, tu peux le faire!
      tais-toi | cállate | Tais-toi, s'il te plaît.
      sois sage | pórtate bien | Sois sage à l'école.
      fais attention | ten cuidado | Fais attention à la route.
      dépêche-toi | apúrate | Dépêche-toi, on est en retard!
      veuillez | por favor (formal) | Veuillez fermer la porte.
      tourner | girar | Tournez à droite.
      fermer | cerrar | Ferme la fenêtre.
      ouvrir | abrir | Ouvrez vos livres.
    `),
    practice: [
      mc('___ ta soupe! (manger, tu)', ['Mange', 'Manges', 'Mangez', 'Tu manges']),
      mc('___ ici! (venir, tu)', ['Viens', 'Vien', 'Venez', 'Venir']),
      mc('¡Levántate! =', ['Lève-toi!', 'Te lève!', 'Lève-te!', 'Toi lève!']),
      fill('___ sage! (être, tu)', 'Sois'),
      fill('Ne ___ pas! (parler, vous)', 'parlez'),
      fill('___ -y! (¡Vamos!, nous)', 'Allons'),
      fill('Regarde-___! (mírame)', 'moi'),
      match([
        ['fermer', 'cerrar'],
        ['ouvrir', 'abrir'],
        ['attendre', 'esperar'],
        ['écouter', 'escuchar'],
      ]),
      order('Ne le prends pas!', '¡No lo tomes!'),
      listen('Dépêche-toi, on est en retard!'),
    ],
    exam: [
      mc('___ attention! (faire, tu)', ['Fais', 'Fait', 'Faites', 'Faire']),
      mc("N'___ pas peur. (avoir, vous)", ['ayez', 'avez', 'aies', 'ayons']),
      mc('¡No te levantes! =', ['Ne te lève pas!', 'Ne lève-toi pas!', 'Ne toi lève pas!', 'Lève-toi pas!']),
      mc('¿Por qué se escribe *Vas-y* con s?', ['Por el sonido delante de y', 'Porque es formal', 'Porque es plural', 'Es un error']),
      fill('___ vos livres. (ouvrir, vous)', 'Ouvrez'),
      fill('Dis-___ la vérité. (a él)', 'lui'),
      fill('___ fermer la porte. (por favor, formal)', 'Veuillez'),
      fill('___ à droite. (tourner, vous)', 'Tournez'),
      fill('Va à la boulangerie et ___ du pain. (acheter, tu)', 'achète'),
      order('Écoutez bien la question.', 'Escuchen bien la pregunta.'),
      match([
        ['dépêche-toi', 'apúrate'],
        ['tais-toi', 'cállate'],
        ['vas-y', 'adelante'],
        ['sois sage', 'pórtate bien'],
      ]),
      listen('Ferme la fenêtre, il fait froid.'),
    ],
  },
  {
    id: 'fr-a2-sante',
    level: 'A2',
    title: 'Le corps et la santé',
    titleEs: 'El cuerpo, la salud y el médico',
    category: 'vocabulary',
    summary: 'Partes del cuerpo, avoir mal à, síntomas, en la farmacia y en el médico',
    goal: 'Explicar qué te duele y entender los consejos del médico o del farmacéutico.',
    keywords: ['cuerpo', 'salud', 'médico', 'doctor', 'dolor', 'me duele', 'enfermo', 'farmacia', 'síntomas'],
    lesson: [
      {
        title: 'El cuerpo',
        points: [
          '*la tête* (la cabeza), *les yeux* (los ojos; un ojo = *un œil*), *l\'oreille* (la oreja), *le nez* (la nariz), *la bouche* (la boca), *les dents* (los dientes).',
          '*le cou* (el cuello), *la gorge* (la garganta), *l\'épaule* (el hombro), *le bras* (el brazo), *la main* (la mano), *le doigt* (el dedo).',
          '*le dos* (la espalda), *le ventre* (la barriga), *le cœur* (el corazón), *la jambe* (la pierna), *le genou* (la rodilla), *le pied* (el pie).',
        ],
        tip: 'El plural de *œil* es totalmente irregular: ***yeux*** ("yö").',
      },
      {
        title: 'Avoir mal à = doler',
        body: 'En francés no "me duele la cabeza", sino "tengo mal **a** la cabeza". Recuerda las contracciones: *à + le = au*, *à + les = aux*.',
        examples: [
          ex("J'ai mal à la tête.", 'Me duele la cabeza.'),
          ex("J'ai mal au ventre.", 'Me duele la barriga.'),
          ex("Il a mal aux dents.", 'Le duelen los dientes.'),
          ex("Où est-ce que vous avez mal?", '¿Dónde le duele?'),
        ],
        points: [
          'Otros síntomas: *J\'ai de la fièvre* (tengo fiebre), *Je tousse* (toso), *J\'ai le nez qui coule* (me escurre la nariz), *J\'ai la grippe / un rhume* (tengo gripe / un resfriado).',
          '*Je suis malade* (estoy enfermo), *Je me sens mal* (me siento mal), *Je suis fatigué* (estoy cansado).',
        ],
      },
      {
        title: 'En el médico y en la farmacia',
        examples: [
          ex("Je voudrais prendre rendez-vous avec le médecin.", 'Quisiera hacer cita con el médico.'),
          ex('Depuis quand avez-vous ces symptômes?', '¿Desde cuándo tiene estos síntomas?'),
          ex("Je vais vous faire une ordonnance.", 'Le voy a hacer una receta.'),
          ex('Prenez ce médicament trois fois par jour.', 'Tome este medicamento tres veces al día.'),
          ex('Reposez-vous et buvez beaucoup d\'eau.', 'Descanse y beba mucha agua.'),
        ],
        tip: 'En Francia, la farmacia (con una cruz verde) da muchos consejos. Las urgencias médicas se llaman al **15** y el número europeo es el **112**.',
      },
    ],
    vocab: vocab(`
      la tête | la cabeza | J'ai mal à la tête.
      la gorge | la garganta | J'ai mal à la gorge.
      le dos | la espalda | Il a mal au dos.
      le ventre | la barriga | Mal au ventre.
      le bras | el brazo | Je me suis cassé le bras.
      la main | la mano | Lave-toi les mains.
      la jambe | la pierna | Ma jambe me fait mal.
      le pied | el pie | J'ai mal aux pieds.
      malade | enfermo | Je suis malade.
      la fièvre | la fiebre | Il a de la fièvre.
      tousser | toser | Je tousse beaucoup.
      le rhume | el resfriado | J'ai un rhume.
      le médecin | el médico | Je vais chez le médecin.
      le rendez-vous | la cita | J'ai rendez-vous à dix heures.
      l'ordonnance | la receta | Voici votre ordonnance.
      le médicament | el medicamento | Prenez ce médicament.
      se reposer | descansar | Reposez-vous bien.
    `),
    practice: [
      mc("J'ai mal ___ tête.", ['à la', 'au', 'aux', 'à le']),
      mc('Il a mal ___ dos.', ['au', 'à la', 'aux', 'à le']),
      mc('Plural de *œil*:', ['yeux', 'œils', 'œilles', 'yeuxs']),
      fill("J'ai mal ___ dents.", 'aux'),
      fill('Elle a de la ___. (fiebre)', 'fièvre'),
      fill('Je vais chez le ___. (médico)', 'médecin'),
      fill('Prenez ce médicament trois fois ___ jour.', 'par'),
      match([
        ['la gorge', 'la garganta'],
        ['la jambe', 'la pierna'],
        ['le pied', 'el pie'],
        ['la main', 'la mano'],
      ]),
      order("J'ai mal à la gorge.", 'Me duele la garganta.'),
      listen('Je suis malade, je reste au lit.'),
    ],
    exam: [
      mc('Me duelen los pies =', ["J'ai mal aux pieds.", "J'ai mal à les pieds.", 'Les pieds me font mal à moi.', "J'ai mal au pieds."]),
      mc('La receta médica =', ["l'ordonnance", 'la recette', 'la prescription du chef', "l'addition"]),
      mc('¿Dónde le duele? =', ['Où est-ce que vous avez mal?', 'Où vous faites mal?', 'Où est votre mal?', 'Où avez-vous douleur?']),
      mc('Je ___ beaucoup. (toso)', ['tousse', 'touse', 'toux', 'tousses']),
      fill('Il a mal ___ ventre.', 'au'),
      fill("J'ai un ___. (resfriado)", 'rhume'),
      fill('Je voudrais prendre ___ -vous. (cita)', 'rendez'),
      fill('Reposez-___ bien. (descanse)', 'vous'),
      fill("Elle s'est cassé le ___. (brazo)", 'bras'),
      order('Je vais vous faire une ordonnance.', 'Le voy a hacer una receta.'),
      match([
        ['le dos', 'la espalda'],
        ['la tête', 'la cabeza'],
        ['le cœur', 'el corazón'],
        ['le genou', 'la rodilla'],
      ]),
      listen("Depuis quand avez-vous de la fièvre?"),
    ],
  },
  {
    id: 'fr-a2-relatifs',
    level: 'A2',
    title: 'Les pronoms relatifs qui, que, où',
    titleEs: 'Los relativos qui, que y où (que, donde)',
    category: 'grammar',
    summary: 'Unir frases: qui (sujeto), que (objeto), où (lugar y tiempo)',
    goal: 'Hacer frases más largas y naturales uniendo ideas con qui, que y où.',
    keywords: ['relativos', 'que', 'quien', 'donde', 'unir frases', 'qui', 'que', 'où'],
    lesson: [
      {
        title: 'Qui: el sujeto',
        body: '*Qui* sustituye al **sujeto** del verbo que viene después. Truco: después de *qui* va directamente un **verbo**.',
        examples: [
          ex("J'ai un ami. Il parle japonais. → J'ai un ami qui parle japonais.", 'Tengo un amigo que habla japonés.'),
          ex("C'est le bus qui va à la gare.", 'Es el autobús que va a la estación.'),
        ],
        tip: '*Qui* nunca se acorta: *l\'ami **qui** arrive* (no *qu\'arrive*).',
      },
      {
        title: 'Que: el objeto',
        body: '*Que* sustituye al **objeto directo**. Truco: después de *que* va un **sujeto** (*je, tu, Marie…*). Delante de vocal se convierte en ***qu\'***.',
        examples: [
          ex("C'est le livre que je lis.", 'Es el libro que leo.'),
          ex("La fille qu'il aime s'appelle Léa.", 'La chica que él ama se llama Léa.'),
          ex('Le film que nous avons vu était génial.', 'La película que vimos era genial.'),
        ],
      },
      {
        title: 'Où: el lugar y el tiempo',
        body: '*Où* sustituye a un **lugar** (donde) y también a un **momento** (en que, cuando).',
        examples: [
          ex("C'est la ville où je suis né.", 'Es la ciudad donde nací.'),
          ex('Le restaurant où on a mangé est fermé.', 'El restaurante donde comimos está cerrado.'),
          ex('Le jour où je suis arrivé, il pleuvait.', 'El día en que llegué, llovía.'),
        ],
        tip: 'En español decimos "el día **que**", pero en francés es *le jour **où***, nunca *le jour que*.',
      },
    ],
    vocab: vocab(`
      qui | que (sujeto) | L'homme qui parle.
      que | que (objeto) | Le livre que je lis.
      où | donde / en que | La ville où j'habite.
      le quartier | el barrio | Le quartier où j'habite.
      le voisin | el vecino | Mon voisin qui est médecin.
      l'endroit | el lugar | Un endroit que j'adore.
      la chanson | la canción | La chanson que j'écoute.
      le moment | el momento | Le moment où il est parti.
      génial | genial | C'était génial!
      le roman | la novela | Le roman que je lis.
      l'acteur | el actor | L'acteur qui joue dans ce film.
      la personne | la persona | La personne qui m'aide.
      préféré | favorito | Mon endroit préféré.
      se trouver | encontrarse, estar | Le musée se trouve où?
    `),
    practice: [
      mc("J'ai une sœur ___ habite à Paris.", ['qui', 'que', 'où', "qu'"]),
      mc("C'est le film ___ je préfère.", ['que', 'qui', 'où', 'dont']),
      mc("C'est la maison ___ j'ai grandi.", ['où', 'que', 'qui', 'quand']),
      fill("La chanson ___ tu écoutes est belle.", 'que'),
      fill("Le livre ___ est sur la table est à moi.", 'qui'),
      fill("Le jour ___ je suis arrivé, il neigeait.", 'où'),
      fill("La personne ___ il aime s'appelle Léa.", "qu'"),
      match([
        ['le quartier', 'el barrio'],
        ['le voisin', 'el vecino'],
        ["l'endroit", 'el lugar'],
        ['le roman', 'la novela'],
      ]),
      order("C'est la ville où je suis né.", 'Es la ciudad donde nací.'),
      listen("C'est le livre que je lis."),
    ],
    exam: [
      mc("L'acteur ___ joue dans ce film est canadien.", ['qui', 'que', 'où', "qu'"]),
      mc("Le restaurant ___ nous avons mangé est fermé.", ['où', 'que', 'qui', 'dont']),
      mc('El momento en que salió =', ['le moment où il est parti', 'le moment que il est parti', 'le moment qui il est parti', "le moment qu'il est parti"]),
      mc('Después de *qui* suele venir…', ['un verbo', 'un sujeto', 'un artículo', 'un adjetivo']),
      fill("La robe ___ elle porte est belle.", 'que'),
      fill("Mon voisin, ___ est médecin, est très gentil.", 'qui'),
      fill("Paris est la ville ___ je préfère.", 'que'),
      fill("Le parc ___ on joue est près d'ici.", 'où'),
      fill("Le chien ___ aboie est à mon voisin.", 'qui'),
      order("Le film que nous avons vu était génial.", 'La película que vimos era genial.'),
      match([
        ['qui', 'que (sujeto)'],
        ['que', 'que (objeto)'],
        ['où', 'donde'],
        ['préféré', 'favorito'],
      ]),
      listen("J'ai un ami qui parle japonais."),
    ],
  },
  {
    id: 'fr-a2-travail-etudes',
    level: 'A2',
    title: 'Le travail, les études et la durée',
    titleEs: 'El trabajo, los estudios y las expresiones de duración',
    category: 'vocabulary',
    summary: 'Profesiones, el mundo laboral, depuis / il y a / pendant / dans',
    goal: 'Hablar de tu trabajo o tus estudios y decir cuánto tiempo hace o dura algo.',
    keywords: ['trabajo', 'profesiones', 'estudios', 'universidad', 'desde', 'hace', 'durante', 'duración', 'empleo'],
    lesson: [
      {
        title: 'Profesiones',
        points: [
          'Con *être* las profesiones van **sin artículo**: *Je suis **ingénieur**.* Pero: *C\'est **un** bon ingénieur.*',
          'Muchas cambian en femenino: *un vendeur / une vendeuse*, *un infirmier / une infirmière*, *un acteur / une actrice*, *un serveur / une serveuse*.',
          'Otras no cambian: *un / une journaliste, architecte, dentiste, secrétaire*. Hoy se dice también *une professeure, une ingénieure*.',
        ],
        examples: [
          ex('Qu\'est-ce que vous faites dans la vie?', '¿A qué se dedica?'),
          ex('Je travaille dans une entreprise de logiciels.', 'Trabajo en una empresa de software.'),
          ex("Je suis étudiant en droit.", 'Soy estudiante de derecho.'),
        ],
      },
      {
        title: 'Depuis, il y a, pendant, dans',
        table: {
          head: ['Expresión', 'Uso', 'Ejemplo'],
          rows: [
            ['`depuis`', 'desde hace, algo que **sigue** (con presente)', "J'habite ici depuis trois ans."],
            ['`il y a`', 'hace, algo **terminado** (con pasado)', "Je suis arrivé il y a trois ans."],
            ['`pendant`', 'durante, duración cerrada', "J'ai travaillé pendant deux ans."],
            ['`dans`', 'dentro de, en el futuro', 'Je pars dans une semaine.'],
            ['`en`', 'en (tiempo que tardas)', "J'ai fini en une heure."],
          ],
        },
        tip: 'Error típico: "Estudio francés **desde hace** un año" es *J\'apprends le français **depuis** un an*, ¡con presente, no pasado!',
      },
      {
        title: 'El mundo laboral',
        points: [
          '*le travail / le boulot* (el trabajo, *boulot* es informal), *l\'emploi* (el empleo), *l\'entreprise* (la empresa), *le bureau* (la oficina).',
          '*le collègue* (el colega), *le patron / la patronne* (el jefe), *le salaire* (el sueldo), *la réunion* (la junta).',
          '*chercher du travail* (buscar trabajo), *l\'entretien d\'embauche* (la entrevista de trabajo), *le CV* (el currículum).',
        ],
      },
    ],
    vocab: vocab(`
      le métier | el oficio | Quel est ton métier?
      l'entreprise | la empresa | Une grande entreprise.
      le bureau | la oficina | Je suis au bureau.
      le collègue | el colega | Mes collègues sont sympas.
      le patron | el jefe | Le patron est en réunion.
      le salaire | el sueldo | Un bon salaire.
      la réunion | la junta | La réunion commence à neuf heures.
      l'entretien | la entrevista | J'ai un entretien demain.
      l'université | la universidad | Elle étudie à l'université.
      le diplôme | el título | J'ai mon diplôme!
      l'ingénieur | el ingeniero | Mon frère est ingénieur.
      l'infirmier | el enfermero | Elle est infirmière.
      depuis | desde (hace) | Depuis trois ans.
      pendant | durante | Pendant les vacances.
      dans | dentro de | Dans une heure.
      le boulot | la chamba (el trabajo) | J'ai trop de boulot.
    `),
    practice: [
      mc('Elle est ___.', ['avocate', 'une avocate', "l'avocate", "d'avocate"]),
      mc("J'habite ici ___ cinq ans. (y sigo)", ['depuis', 'il y a', 'pendant', 'dans']),
      mc("Je suis arrivé ___ deux jours.", ['il y a', 'depuis', 'pendant', 'dans']),
      fill("J'ai travaillé ___ trois ans à Paris. (durante)", 'pendant'),
      fill('Le train part ___ dix minutes. (dentro de)', 'dans'),
      fill("Femenino de *serveur*: une ___", 'serveuse'),
      fill("J'ai un ___ d'embauche demain. (entrevista)", 'entretien'),
      match([
        ['le salaire', 'el sueldo'],
        ['le patron', 'el jefe'],
        ['la réunion', 'la junta'],
        ['le bureau', 'la oficina'],
      ]),
      order("J'apprends le français depuis un an.", 'Estudio francés desde hace un año.'),
      listen("Qu'est-ce que vous faites dans la vie?"),
    ],
    exam: [
      mc('Estudio aquí desde hace dos años =', ["J'étudie ici depuis deux ans.", "J'ai étudié ici depuis deux ans.", "J'étudie ici il y a deux ans.", "J'étudie ici pendant deux ans."]),
      mc("Il a fini le travail ___ une heure. (tardó una hora)", ['en', 'dans', 'depuis', 'il y a']),
      mc("C'est ___ bon médecin.", ['un', 'le', 'de', 'au']),
      mc('Femenino de *acteur*:', ['actrice', 'acteuse', 'acteure', 'actresse']),
      fill('Nous partons ___ une semaine. (dentro de)', 'dans'),
      fill("Elle a quitté l'entreprise ___ un mois. (hace)", 'il y a'),
      fill("J'ai mon ___! (título)", 'diplôme'),
      fill('Mes ___ sont très sympas. (colegas)', 'collègues'),
      fill("Il travaille ___ une grande entreprise.", 'dans'),
      order('Je travaille dans une entreprise de logiciels.', 'Trabajo en una empresa de software.'),
      match([
        ['depuis', 'desde (hace)'],
        ['pendant', 'durante'],
        ['il y a', 'hace'],
        ['dans', 'dentro de'],
      ]),
      listen("J'ai un entretien demain matin."),
    ],
  },
  {
    id: 'fr-a2-recette',
    level: 'A2',
    title: 'Les quantités et la recette',
    titleEs: 'Las cantidades, los envases y una receta de cocina',
    category: 'skills',
    summary: 'un kilo de, une tranche de, beaucoup de, quelques; verbos de cocina; seguir una receta',
    goal: 'Comprar las cantidades exactas y entender o dar una receta sencilla.',
    keywords: ['cantidades', 'receta', 'cocina', 'cocinar', 'ingredientes', 'kilo', 'mercado', 'envases'],
    lesson: [
      {
        title: 'Cantidades y envases',
        body: 'Después de una cantidad siempre va **de** (o *d\'*), sin artículo: *un kilo **de** pommes*, *une bouteille **d\'**eau*.',
        table: {
          head: ['Francés', 'Español'],
          rows: [
            ['un kilo de / un demi-kilo de', 'un kilo de / medio kilo de'],
            ['cent grammes de', 'cien gramos de'],
            ['un litre de', 'un litro de'],
            ['une bouteille de', 'una botella de'],
            ['une boîte de', 'una lata, una caja de'],
            ['un paquet de', 'un paquete de'],
            ['une tranche de', 'una rebanada de'],
            ['un morceau de', 'un pedazo de'],
            ['une douzaine de', 'una docena de'],
          ],
        },
      },
      {
        title: 'Cantidades sin número',
        points: [
          '*beaucoup de* (mucho), *peu de* (poco), *un peu de* (un poco de), *trop de* (demasiado), *assez de* (suficiente). Todos con **de**: *beaucoup **de** sucre*.',
          '*quelques* (algunos) va sin *de*: *quelques tomates*.',
          '*la moitié* (la mitad), *un quart* (un cuarto).',
        ],
        tip: 'Diferencia: *peu de sel* (poca sal, casi nada) / *un peu de sel* (un poco de sal, una pizca).',
      },
      {
        title: 'Una receta: la omelette',
        body: 'Las recetas francesas usan el **imperativo** (*vous*) o el **infinitivo**.',
        examples: [
          ex('Cassez trois œufs dans un bol.', 'Rompa tres huevos en un tazón.'),
          ex('Ajoutez un peu de sel et de poivre.', 'Añada un poco de sal y pimienta.'),
          ex('Mélangez bien.', 'Mezcle bien.'),
          ex("Faites chauffer du beurre dans une poêle.", 'Caliente mantequilla en un sartén.'),
          ex('Versez les œufs et faites cuire deux minutes.', 'Vierta los huevos y cocine dos minutos.'),
          ex('Bon appétit!', '¡Buen provecho!'),
        ],
        points: [
          'Verbos de cocina: *couper* (cortar), *éplucher* (pelar), *mélanger* (mezclar), *ajouter* (añadir), *verser* (verter), *faire cuire* (cocer), *faire bouillir* (hervir), *mettre au four* (meter al horno).',
        ],
      },
    ],
    vocab: vocab(`
      le kilo | el kilo | Un kilo de pommes.
      la bouteille | la botella | Une bouteille de vin.
      la boîte | la lata / la caja | Une boîte de thon.
      le paquet | el paquete | Un paquet de riz.
      la tranche | la rebanada | Une tranche de jambon.
      le morceau | el pedazo | Un morceau de fromage.
      quelques | algunos | Quelques tomates.
      la recette | la receta (de cocina) | Une recette facile.
      l'œuf | el huevo | Trois œufs.
      le beurre | la mantequilla | Un peu de beurre.
      le sel | la sal | Ajoutez du sel.
      la farine | la harina | Deux cents grammes de farine.
      couper | cortar | Coupez les oignons.
      mélanger | mezclar | Mélangez bien.
      ajouter | añadir | Ajoutez le sucre.
      faire cuire | cocinar, cocer | Faites cuire dix minutes.
      la poêle | el sartén | Une poêle chaude.
    `),
    practice: [
      mc('Un kilo ___ tomates.', ['de', 'des', 'du', 'les']),
      mc("Une bouteille ___ eau.", ["d'", "de l'", 'de la', 'des']),
      mc('___ tomates (algunas)', ['Quelques', 'Quelques de', 'Des quelques', 'Peu']),
      fill('Beaucoup ___ sucre.', 'de'),
      fill('Une ___ de jambon. (rebanada)', 'tranche'),
      fill('___ bien. (mezclen)', 'Mélangez'),
      fill('Cassez trois ___. (huevos)', 'œufs'),
      match([
        ['couper', 'cortar'],
        ['ajouter', 'añadir'],
        ['verser', 'verter'],
        ['mélanger', 'mezclar'],
      ]),
      order('Ajoutez un peu de sel.', 'Añada un poco de sal.'),
      listen('Faites cuire deux minutes.'),
    ],
    exam: [
      mc("Un paquet ___ riz.", ['de', 'du', 'des', 'le']),
      mc('*peu de sel* significa…', ['poca sal, casi nada', 'un poco de sal', 'mucha sal', 'sin sal']),
      mc('El sartén =', ['la poêle', 'le poêle', 'la casserole', 'le four']),
      mc('Una docena de huevos =', ["une douzaine d'œufs", 'une douzaine des œufs', 'un douze œufs', 'une dizaine œufs']),
      fill("Un ___ de fromage. (pedazo)", 'morceau'),
      fill("Il y a assez ___ farine?", 'de'),
      fill('Une ___ de thon. (lata)', 'boîte'),
      fill('___ les oignons. (corten)', 'Coupez'),
      fill('Bon ___! (provecho)', 'appétit'),
      order('Cassez trois œufs dans un bol.', 'Rompa tres huevos en un tazón.'),
      match([
        ['la recette', 'la receta'],
        ['le beurre', 'la mantequilla'],
        ['la farine', 'la harina'],
        ['le sel', 'la sal'],
      ]),
      listen('Un kilo de pommes, s\'il vous plaît.'),
    ],
  },
];
