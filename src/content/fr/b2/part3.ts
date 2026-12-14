import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part3: Unit[] = [
  {
    id: 'fr-b2-faire-causatif',
    level: 'B2',
    title: 'Faire faire, se faire, laisser',
    titleEs: 'El causativo: faire + infinitivo, se faire + infinitivo y laisser',
    category: 'grammar',
    summary: 'Encargar que otro haga algo, que algo nos pase, o dejar que suceda',
    goal: 'Decir "me cortaron el pelo", "hice reparar el carro" o "deja hablar a tu hermano".',
    keywords: ['causativo', 'faire faire', 'se faire', 'laisser', 'mandar hacer', 'encargar'],
    lesson: [
      {
        title: 'Faire + infinitivo',
        body: 'Se usa cuando **otra persona** hace la acción por encargo nuestro. En español solemos decir "mandar", "hacer que" o una pasiva.',
        examples: [
          ex('Je fais réparer ma voiture.', 'Mando reparar mi carro.'),
          ex('Le prof fait lire les élèves.', 'El profe hace leer a los alumnos.'),
          ex('Elle a fait construire une maison.', 'Mandó construir una casa.'),
        ],
        points: [
          'El participio *fait* **no concuerda** nunca en esta construcción: *La maison qu\'elle a **fait** construire.*',
          'Los pronombres van **antes de faire**: *Je **la** fais réparer.*',
        ],
      },
      {
        title: 'Se faire + infinitivo',
        body: 'La acción **recae sobre el sujeto**. Sirve para cosas buscadas (un servicio) y para cosas que nos pasan.',
        examples: [
          ex('Je me suis fait couper les cheveux.', 'Me corté el pelo (en la peluquería).'),
          ex("Il s'est fait voler son portefeuille.", 'Le robaron la cartera.'),
          ex('Tu vas te faire gronder!', '¡Te van a regañar!'),
        ],
      },
      {
        title: 'Laisser + infinitivo',
        points: [
          '*laisser* = dejar, permitir: *Laisse parler ton frère.* (Deja hablar a tu hermano.)',
          '*se laisser* = dejarse: *Je me suis laissé convaincre.* (Me dejé convencer.)',
          'Expresión muy común: *Laisse tomber!* = ¡Olvídalo, déjalo!',
        ],
        tip: 'Compara: *Je répare la voiture* (yo mismo) / *Je fais réparer la voiture* (un mecánico lo hace).',
      },
    ],
    vocab: vocab(`
      faire réparer | mandar reparar | Je fais réparer mon vélo.
      se faire couper les cheveux | cortarse el pelo | Je me fais couper les cheveux.
      se faire voler | ser robado | Il s'est fait voler.
      le portefeuille | la cartera | J'ai perdu mon portefeuille.
      gronder | regañar | Sa mère l'a grondé.
      laisser tomber | dejarlo, olvidarlo | Laisse tomber!
      se laisser convaincre | dejarse convencer | Je me suis laissé convaincre.
      faire construire | mandar construir | Ils font construire une maison.
      le coiffeur | el peluquero | Je vais chez le coiffeur.
      le garagiste | el mecánico | Le garagiste répare la voiture.
      faire attendre | hacer esperar | Désolé de vous faire attendre.
      faire savoir | hacer saber | Faites-moi savoir.
      se faire avoir | dejarse engañar | Je me suis fait avoir.
      faire visiter | enseñar (un lugar) | Je te fais visiter la ville.
    `),
    practice: [
      mc('*Je fais réparer ma voiture* significa…', ['Mando reparar mi carro.', 'Reparo mi carro yo mismo.', 'Mi carro está roto.', 'Voy a comprar un carro.']),
      mc("Il s'est fait ___ son portefeuille. (le robaron)", ['voler', 'volé', 'vole', 'volant']),
      mc('Deja hablar a tu hermano:', ['Laisse parler ton frère.', 'Fais parler ton frère.', 'Laisse ton frère parlé.', 'Parle laisser ton frère.']),
      fill("Je me suis fait ___ les cheveux. (cortar)", 'couper'),
      fill("Désolé de vous faire ___. (esperar)", 'attendre'),
      fill("Laisse ___! (olvídalo)", 'tomber'),
      fill("Je ___ fais réparer. (la voiture → pronombre)", 'la'),
      match([
        ['le portefeuille', 'la cartera'],
        ['le coiffeur', 'el peluquero'],
        ['gronder', 'regañar'],
        ['le garagiste', 'el mecánico'],
      ]),
      order('Je me suis fait couper les cheveux.', 'Me corté el pelo.'),
      listen('Je te fais visiter la ville.'),
    ],
    exam: [
      mc("La maison qu'elle a ___ construire.", ['fait', 'faite', 'faits', 'faites']),
      mc('Me dejé convencer =', ['Je me suis laissé convaincre.', 'Je me suis fait convaincre.', "J'ai laissé convaincre.", 'Je laisse me convaincre.']),
      mc('*Je me suis fait avoir* significa…', ['Me engañaron.', 'Me hice rico.', 'Tuve un hijo.', 'Lo conseguí.']),
      mc('¿Quién corta el pelo en *Je me fais couper les cheveux*?', ['otra persona', 'yo mismo', 'nadie', 'mi hermano siempre']),
      fill("Ils font ___ une maison. (construir)", 'construire'),
      fill("Faites-moi ___ si vous venez. (saber)", 'savoir'),
      fill("Tu vas te faire ___! (regañar)", 'gronder'),
      fill("Le prof fait ___ les élèves. (leer)", 'lire'),
      fill("Je vais chez le ___ demain. (peluquero)", 'coiffeur'),
      order("Il s'est fait voler son portefeuille.", 'Le robaron la cartera.'),
      match([
        ['faire réparer', 'mandar reparar'],
        ['laisser tomber', 'olvidarlo'],
        ['faire visiter', 'enseñar un lugar'],
        ['se faire voler', 'ser robado'],
      ]),
      listen('Désolé de vous faire attendre.'),
    ],
  },
  {
    id: 'fr-b2-argumenter',
    level: 'B2',
    title: 'Argumenter et structurer un texte',
    titleEs: 'Argumentar: estructura de un ensayo y conectores lógicos',
    category: 'skills',
    summary: 'Cómo ordenar ideas, introducir argumentos, oponerlos y concluir',
    goal: 'Escribir un texto argumentativo claro, como en el examen DELF B2.',
    keywords: ['argumentar', 'ensayo', 'conectores', 'redacción', 'DELF', 'opinión', 'debate'],
    lesson: [
      {
        title: 'La estructura',
        table: {
          head: ['Parte', 'Qué haces', 'Frases útiles'],
          rows: [
            ['Introducción', 'presentas el tema y la pregunta', 'De nos jours… / On peut se demander si…'],
            ['Desarrollo 1', 'primer argumento + ejemplo', "Tout d'abord… / Par exemple…"],
            ['Desarrollo 2', 'segundo argumento o el contrario', 'Ensuite… / En revanche…'],
            ['Conclusión', 'resumes y das tu postura', 'En conclusion… / Pour conclure…'],
          ],
        },
      },
      {
        title: 'Los conectores',
        table: {
          head: ['Función', 'Conectores'],
          rows: [
            ['ordenar', "d'abord, ensuite, puis, enfin"],
            ['añadir', 'de plus, en outre, par ailleurs'],
            ['oponer', 'cependant, pourtant, en revanche, néanmoins'],
            ['ejemplificar', 'par exemple, notamment, ainsi'],
            ['concluir', 'en conclusion, en somme, bref'],
          ],
        },
      },
      {
        title: 'Introducir un argumento',
        points: [
          '*Il est évident que…* (indicativo)',
          '*Il est important que…* (subjuntivo)',
          '*On pourrait objecter que…* (para presentar la idea contraria)',
          '*Certes…, mais…* (reconocer y luego matizar)',
        ],
        examples: [
          ex('Certes, internet est pratique, mais il peut isoler les gens.', 'Es cierto que internet es práctico, pero puede aislar a la gente.'),
          ex('De plus, le télétravail réduit la pollution.', 'Además, el teletrabajo reduce la contaminación.'),
        ],
        tip: 'En el DELF B2 valoran mucho la variedad de conectores. Evita repetir *et* y *mais*: alterna con *de plus*, *en revanche*, *néanmoins*.',
      },
    ],
    vocab: vocab(`
      tout d'abord | en primer lugar | Tout d'abord, il faut dire que…
      ensuite | luego, después | Ensuite, on peut ajouter…
      de plus | además | De plus, c'est moins cher.
      en outre | además (formal) | En outre, il faut noter que…
      cependant | sin embargo | Cependant, il y a un problème.
      en revanche | en cambio | En revanche, la ville est bruyante.
      néanmoins | no obstante | Néanmoins, je reste optimiste.
      notamment | en particular | Notamment les jeunes.
      certes | es cierto que | Certes, c'est difficile.
      en somme | en suma | En somme, c'est positif.
      l'argument | el argumento | Un argument solide.
      le télétravail | el teletrabajo | Le télétravail se développe.
      objecter | objetar | On pourrait objecter que…
      la dissertation | el ensayo | Écrire une dissertation.
    `),
    practice: [
      mc('Para oponer una idea:', ['en revanche', 'de plus', 'ensuite', 'par exemple']),
      mc('Para añadir un argumento:', ['de plus', 'cependant', 'pourtant', 'bref']),
      mc("Il est important que tu ___ des exemples.", ['donnes', 'donnes-tu', 'donner', 'donneras']),
      fill("___ d'abord, présentons le sujet.", 'Tout'),
      fill("___, c'est difficile, mais c'est possible. (es cierto)", 'Certes'),
      fill("Beaucoup de pays, ___ la France, ont changé la loi. (en particular)", 'notamment'),
      fill("En ___, le bilan est positif. (en suma)", 'somme'),
      match([
        ['cependant', 'sin embargo'],
        ['en outre', 'además'],
        ['néanmoins', 'no obstante'],
        ['enfin', 'por último'],
      ]),
      order('De plus, le télétravail réduit la pollution.', 'Además, el teletrabajo reduce la contaminación.'),
      listen('En revanche, la ville est bruyante.'),
    ],
    exam: [
      mc('¿Qué va en la conclusión?', ['En conclusion…', "Tout d'abord…", 'Par exemple…', 'De nos jours…']),
      mc('*Il est évident que* va con…', ['indicativo', 'subjuntivo', 'infinitivo', 'imperativo']),
      mc('Para presentar la idea contraria:', ['On pourrait objecter que…', 'Il est évident que…', 'En somme…', 'Ensuite…']),
      mc('¿Cuál NO sirve para oponer?', ['de plus', 'cependant', 'pourtant', 'néanmoins']),
      fill("___ nos jours, tout le monde a un téléphone.", 'De'),
      fill("On peut se ___ si c'est une bonne idée. (preguntar)", 'demander'),
      fill("Le ___ se développe depuis 2020. (teletrabajo)", 'télétravail'),
      fill("___, je reste optimiste. (no obstante)", 'Néanmoins'),
      fill("C'est un ___ solide. (argumento)", 'argument'),
      order('Certes, internet est pratique, mais il peut isoler les gens.', 'Es cierto que internet es práctico, pero puede aislar a la gente.'),
      match([
        ["d'abord", 'ordenar'],
        ['par exemple', 'ejemplificar'],
        ['pourtant', 'oponer'],
        ['bref', 'concluir'],
      ], 'Une cada conector con su función.'),
      listen("Tout d'abord, il faut définir le problème."),
    ],
  },
  {
    id: 'fr-b2-entreprise',
    level: 'B2',
    title: "Le monde de l'entreprise",
    titleEs: 'El mundo laboral: entrevistas, reuniones y correos profesionales',
    category: 'vocabulary',
    summary: 'Vocabulario y fórmulas para trabajar en francés',
    goal: 'Presentarte en una entrevista, participar en una reunión y escribir un correo formal.',
    keywords: ['trabajo', 'empresa', 'entrevista', 'reunión', 'correo formal', 'currículum', 'negocios'],
    lesson: [
      {
        title: "L'entretien d'embauche",
        points: [
          '*Je suis titulaire d\'un master en…* (tengo una maestría en…)',
          "*J'ai cinq ans d'expérience dans le secteur de…*",
          '*Mon point fort, c\'est…* / *Mon point faible, c\'est…*',
          "*Je suis disponible à partir du 1er mars.*",
          '*Quelles sont les perspectives d\'évolution?* (¿Hay posibilidades de crecer?)',
        ],
      },
      {
        title: 'En una reunión',
        table: {
          head: ['Para…', 'Dices…'],
          rows: [
            ['pedir la palabra', 'Si je peux me permettre…'],
            ['estar de acuerdo', 'Je partage votre avis.'],
            ['no estar de acuerdo', 'Je ne suis pas tout à fait d\'accord.'],
            ['proponer', 'Je propose que nous…'],
            ['resumir', "Pour résumer, on a décidé de…"],
          ],
        },
      },
      {
        title: 'El correo formal',
        points: [
          'Saludo: *Madame, Monsieur,* o *Bonjour Madame Dupont,*',
          'Inicio: *Je me permets de vous contacter au sujet de…*',
          'Adjuntos: *Vous trouverez ci-joint mon CV.*',
          'Cierre: *Dans l\'attente de votre réponse, je vous prie d\'agréer mes salutations distinguées.*',
          'Más corto y moderno: *Cordialement,*',
        ],
        examples: [
          ex('Vous trouverez ci-joint le rapport.', 'Le adjunto el informe.'),
          ex('Je me permets de vous relancer.', 'Me permito escribirle de nuevo (para dar seguimiento).'),
        ],
        tip: 'En Francia, en el trabajo se habla de *vous* hasta que el otro proponga el *tu*. En Quebec el *tu* llega mucho antes.',
      },
    ],
    vocab: vocab(`
      l'entretien d'embauche | la entrevista de trabajo | J'ai un entretien demain.
      le CV | el currículum | Envoyez votre CV.
      la lettre de motivation | la carta de presentación | Une lettre de motivation courte.
      le poste | el puesto | Un poste de chef de projet.
      le salaire | el sueldo | Le salaire est négociable.
      le contrat | el contrato | Un contrat à durée indéterminée.
      le stage | las prácticas | Un stage de six mois.
      la réunion | la junta, la reunión | La réunion est à dix heures.
      l'ordre du jour | el orden del día | Le premier point de l'ordre du jour.
      le chiffre d'affaires | la facturación | Le chiffre d'affaires a augmenté.
      le collègue | el compañero de trabajo | Mon collègue est sympa.
      ci-joint | adjunto | Vous trouverez ci-joint…
      relancer | dar seguimiento | Je vais relancer le client.
      démissionner | renunciar | Elle a démissionné.
      embaucher | contratar | L'entreprise embauche.
    `),
    practice: [
      mc('*Vous trouverez ci-joint mon CV* significa…', ['Le adjunto mi currículum.', 'Busque mi currículum.', 'Encontré su currículum.', 'Mi currículum está perdido.']),
      mc('Para estar de acuerdo en una reunión:', ['Je partage votre avis.', 'Je ne suis pas tout à fait d\'accord.', 'Si je peux me permettre…', 'Pour résumer…']),
      mc('Cierre corto de un correo:', ['Cordialement,', 'Salut!', 'Bisous,', 'À plus!']),
      fill("J'ai un ___ d'embauche demain. (entrevista)", 'entretien'),
      fill("Je suis ___ à partir du 1er mars. (disponible)", 'disponible'),
      fill("Elle a fait un ___ de six mois. (prácticas)", 'stage'),
      fill("L'entreprise ___ des ingénieurs. (contrata)", 'embauche'),
      match([
        ['le salaire', 'el sueldo'],
        ['le poste', 'el puesto'],
        ['la réunion', 'la reunión'],
        ['démissionner', 'renunciar'],
      ]),
      order('Je me permets de vous contacter au sujet du poste.', 'Me permito contactarle respecto al puesto.'),
      listen("J'ai cinq ans d'expérience dans ce secteur."),
    ],
    exam: [
      mc('*le chiffre d\'affaires* es…', ['la facturación', 'el número de empleados', 'la cifra de negocios pendientes', 'el contrato']),
      mc('Para no estar de acuerdo con cortesía:', ["Je ne suis pas tout à fait d'accord.", "C'est n'importe quoi.", 'Vous avez tort, point.', 'Non, jamais.']),
      mc('En Francia, con un jefe nuevo usas…', ['vous', 'tu', 'toi', 'on']),
      mc('*Je vais relancer le client* significa…', ['Voy a dar seguimiento al cliente.', 'Voy a despedir al cliente.', 'Voy a lanzar un producto.', 'Voy a llamar a un amigo.']),
      fill("Le premier point de l'___ du jour.", 'ordre'),
      fill("Un contrat à durée ___. (indefinida)", 'indéterminée'),
      fill("Mon point ___, c'est l'organisation. (fuerte)", 'fort'),
      fill("Envoyez votre CV et une lettre de ___.", 'motivation'),
      fill("Pour ___, on a décidé de changer de stratégie. (resumir)", 'résumer'),
      order('Vous trouverez ci-joint le rapport.', 'Le adjunto el informe.'),
      match([
        ['le CV', 'el currículum'],
        ['le collègue', 'el compañero'],
        ['embaucher', 'contratar'],
        ['ci-joint', 'adjunto'],
      ]),
      listen('La réunion est à dix heures.'),
    ],
  },
];
