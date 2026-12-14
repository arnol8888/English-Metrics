import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part3: Unit[] = [
  {
    id: 'fr-b1-opinion',
    level: 'B1',
    title: "Donner son opinion et les connecteurs",
    titleEs: 'Dar tu opinión, estar de acuerdo o no, y los conectores del discurso',
    category: 'skills',
    summary: 'à mon avis, je trouve que, d\'accord / pas d\'accord; d\'abord, de plus, cependant, donc',
    goal: 'Dar y defender tu opinión con argumentos bien enlazados.',
    keywords: ['opinión', 'acuerdo', 'desacuerdo', 'conectores', 'argumentar', 'debate', 'creo que', 'sin embargo'],
    lesson: [
      {
        title: 'Dar tu opinión',
        points: [
          '*À mon avis,…* / *Selon moi,…* / *Pour moi,…* (En mi opinión…)',
          '*Je pense que / Je crois que / Je trouve que* + indicativo.',
          '*Je ne pense pas que / Je ne crois pas que* + **subjuntivo**: *Je ne crois pas que ce **soit** une bonne idée.*',
          '*Il me semble que…* (Me parece que…), *J\'ai l\'impression que…*',
        ],
      },
      {
        title: 'Estar de acuerdo o no',
        table: {
          head: ['De acuerdo', 'En desacuerdo', 'A medias'],
          rows: [
            ["Je suis d'accord avec toi.", "Je ne suis pas d'accord.", 'Oui, mais…'],
            ['Tu as raison.', 'Tu as tort.', "C'est vrai, mais…"],
            ['Exactement! / Tout à fait!', 'Pas du tout!', 'Ça dépend.'],
            ['Je partage ton avis.', "Je ne suis pas de cet avis.", 'Peut-être, mais…'],
          ],
        },
        tip: '*Tu as tort* = no tienes razón. ¡Se usa *avoir*, como *avoir raison*!',
      },
      {
        title: 'Los conectores',
        table: {
          head: ['Para…', 'Conectores'],
          rows: [
            ['ordenar', "d'abord, ensuite, puis, enfin"],
            ['añadir', 'de plus, en plus, en outre'],
            ['oponer', 'mais, cependant, pourtant, par contre, en revanche'],
            ['explicar la causa', 'parce que, car, puisque, comme'],
            ['sacar la consecuencia', 'donc, alors, par conséquent, c\'est pourquoi'],
            ['concluir', 'bref, en conclusion, finalement'],
          ],
        },
        examples: [
          ex("D'abord, c'est trop cher. De plus, c'est loin.", 'Primero, es demasiado caro. Además, está lejos.'),
          ex("Il pleut, donc on reste ici.", 'Llueve, así que nos quedamos aquí.'),
          ex("C'est cher. Cependant, la qualité est excellente.", 'Es caro. Sin embargo, la calidad es excelente.'),
        ],
      },
    ],
    vocab: vocab(`
      à mon avis | en mi opinión | À mon avis, c'est faux.
      selon moi | según yo | Selon moi, il a raison.
      je trouve que | me parece que | Je trouve que c'est cher.
      être d'accord | estar de acuerdo | Je suis d'accord.
      avoir tort | estar equivocado | Tu as tort.
      tout à fait | totalmente | Tout à fait d'accord!
      pas du tout | para nada | Pas du tout!
      ça dépend | depende | Ça dépend du prix.
      cependant | sin embargo | Cependant, il est content.
      pourtant | y sin embargo | Pourtant, c'est simple.
      de plus | además | De plus, c'est gratuit.
      donc | así que, por lo tanto | Je pense, donc je suis.
      par contre | en cambio | Par contre, le dessert est bon.
      car | pues, ya que | Je reste, car il pleut.
      bref | en resumen | Bref, c'était génial.
      l'avis | la opinión | Quel est ton avis?
    `),
    practice: [
      mc('Je ne crois pas que ce ___ vrai.', ['soit', 'est', 'sera', 'était']),
      mc('No tienes razón =', ['Tu as tort.', 'Tu es tort.', "Tu n'es pas raison.", 'Tu fais tort.']),
      mc('Conector de **oposición**:', ['cependant', 'donc', 'de plus', 'ensuite']),
      fill("À mon ___, c'est une erreur.", 'avis'),
      fill("Je suis ___ accord avec toi.", "d'"),
      fill("Il pleut, ___ on reste à la maison. (así que)", 'donc'),
      fill("___, c'était une belle soirée. (en resumen)", 'Bref'),
      match([
        ['de plus', 'además'],
        ['cependant', 'sin embargo'],
        ['par contre', 'en cambio'],
        ['car', 'ya que'],
      ]),
      order("Je ne suis pas d'accord avec toi.", 'No estoy de acuerdo contigo.'),
      listen("Ça dépend du prix."),
    ],
    exam: [
      mc('Je pense que tu ___ raison.', ['as', 'aies', 'auras', 'avais']),
      mc('¿Qué conector **añade**?', ['en outre', 'pourtant', 'par conséquent', 'bref']),
      mc('Totalmente de acuerdo =', ["Tout à fait d'accord!", 'Tout le fait accord!', "Totalement accord!", "Tout d'accord fait!"]),
      mc('*Pas du tout* significa…', ['para nada', 'de todo', 'no todo', 'no del todo']),
      fill("D'abord, c'est cher. ___, c'est loin. (además)", 'De plus'),
      fill("Il me ___ que c'est une bonne idée. (parece)", 'semble'),
      fill("C'est facile. ___, beaucoup échouent. (y sin embargo)", 'Pourtant'),
      fill("Quel est ton ___? (opinión)", 'avis'),
      fill("Je reste ici, ___ il fait froid. (ya que)", 'car'),
      order("À mon avis, c'est une bonne idée.", 'En mi opinión, es una buena idea.'),
      match([
        ["d'abord", 'primero'],
        ['ensuite', 'después'],
        ['par conséquent', 'por consiguiente'],
        ['en conclusion', 'en conclusión'],
      ]),
      listen("Je ne suis pas de cet avis."),
    ],
  },
  {
    id: 'fr-b1-passif',
    level: 'B1',
    title: 'La voix passive',
    titleEs: 'La voz pasiva (la maison a été construite)',
    category: 'grammar',
    summary: 'être + participio en todos los tiempos, par y de, y las alternativas con on y se',
    goal: 'Entender y usar la pasiva, muy común en noticias y textos formales.',
    keywords: ['pasiva', 'voz pasiva', 'fue construido', 'par', 'on', 'se', 'noticias'],
    lesson: [
      {
        title: 'Cómo se forma',
        body: '**être** (en el tiempo que toque) + **participio**, que concuerda con el sujeto. El agente va con **par**.',
        table: {
          head: ['Tiempo', 'Activa', 'Pasiva'],
          rows: [
            ['presente', 'Le chef prépare le repas.', 'Le repas **est préparé** par le chef.'],
            ['passé composé', 'Eiffel a construit la tour.', 'La tour **a été construite** par Eiffel.'],
            ['imperfecto', 'On réparait la route.', 'La route **était réparée**.'],
            ['futuro', 'Le jury choisira le gagnant.', 'Le gagnant **sera choisi** par le jury.'],
          ],
        },
        tip: 'Con verbos de sentimiento o estado se usa **de** en lugar de *par*: *Il est aimé **de** tous. La table est couverte **de** livres.*',
      },
      {
        title: 'Alternativas más naturales',
        points: [
          'Al hablar, el francés prefiere ***on***: *On a volé ma voiture* (Me robaron el coche) en lugar de *Ma voiture a été volée*.',
          'La pasiva con ***se*** para hechos generales: *Le vin rouge **se boit** à température ambiante.* *Ça **se dit** comment en français?*',
          'En las noticias la pasiva es muy frecuente: *Trois personnes ont été blessées.*',
        ],
        examples: [
          ex('Le musée a été fondé en 1793.', 'El museo fue fundado en 1793.'),
          ex('Ce livre est traduit en trente langues.', 'Este libro está traducido a treinta idiomas.'),
          ex('Ça se dit comment en français?', '¿Cómo se dice en francés?'),
        ],
      },
    ],
    vocab: vocab(`
      construire | construir | La tour a été construite en 1889.
      fonder | fundar | Fondé en 1793.
      voler | robar | Mon vélo a été volé.
      blesser | herir | Deux personnes ont été blessées.
      traduire | traducir | Traduit en anglais.
      inventer | inventar | Inventé par un Français.
      découvrir | descubrir | Découvert par hasard.
      élire | elegir (votando) | Il a été élu président.
      détruire | destruir | La ville a été détruite.
      publier | publicar | L'article a été publié hier.
      le gagnant | el ganador | Le gagnant sera annoncé demain.
      aimé de | querido por | Il est aimé de tous.
      couvert de | cubierto de | Couvert de neige.
      par hasard | por casualidad | Je l'ai trouvé par hasard.
    `),
    practice: [
      mc('Le repas ___ préparé par le chef.', ['est', 'a', 'se', 'était été']),
      mc('La tour a été ___ en 1889.', ['construite', 'construit', 'construits', 'construisée']),
      mc('Me robaron la bici (informal) =', ["On m'a volé mon vélo.", 'Mon vélo est volé de moi.', "Je suis volé mon vélo.", "Mon vélo s'est volé."]),
      fill("Il est aimé ___ tous.", 'de'),
      fill("L'article a été écrit ___ une journaliste.", 'par'),
      fill('Le gagnant ___ choisi demain. (être, futuro)', 'sera'),
      fill('Ça ___ dit comment en français?', 'se'),
      match([
        ['construire', 'construir'],
        ['découvrir', 'descubrir'],
        ['traduire', 'traducir'],
        ['détruire', 'destruir'],
      ]),
      order('Le musée a été fondé en 1793.', 'El museo fue fundado en 1793.'),
      listen('Deux personnes ont été blessées.'),
    ],
    exam: [
      mc('Les lettres ___ envoyées hier.', ['ont été', 'ont', 'sont été', 'étaient été']),
      mc('Pasiva de *Le jury choisira le film*:', ['Le film sera choisi par le jury.', 'Le film est choisi par le jury.', 'Le film a choisi par le jury.', 'Le film sera choisit du jury.']),
      mc('La montagne est couverte ___ neige.', ['de', 'par', 'avec', 'du']),
      mc('El vino blanco se bebe frío =', ['Le vin blanc se boit frais.', 'Le vin blanc est bu frais par.', 'Le vin blanc on boit frais.', 'Le vin blanc se bu frais.']),
      fill('Il a été ___ président. (élire)', 'élu'),
      fill('Ces livres sont ___ en trente langues. (traduire)', 'traduits'),
      fill('La ville a été ___ pendant la guerre. (détruire)', 'détruite'),
      fill("L'Amérique a été ___ en 1492. (découvrir)", 'découverte'),
      fill('La route ___ réparée l\'année dernière. (estaba siendo: imperfecto)', 'était'),
      order('Ce livre est traduit en trente langues.', 'Este libro está traducido a treinta idiomas.'),
      match([
        ['voler', 'robar'],
        ['élire', 'elegir'],
        ['publier', 'publicar'],
        ['par hasard', 'por casualidad'],
      ]),
      listen("L'article a été publié hier."),
    ],
  },
  {
    id: 'fr-b1-medias-environnement',
    level: 'B1',
    title: "Les médias et l'environnement",
    titleEs: 'Las noticias, internet y el medio ambiente',
    category: 'vocabulary',
    summary: 'Vocabulario de la prensa, las redes sociales y la ecología para entender y comentar noticias',
    goal: 'Entender noticias sencillas y opinar sobre temas de actualidad.',
    keywords: ['medios', 'noticias', 'periódico', 'redes sociales', 'internet', 'ecología', 'medio ambiente', 'clima', 'reciclar'],
    lesson: [
      {
        title: 'Los medios',
        points: [
          '*les médias* (los medios), *la presse* (la prensa), *le journal* (el periódico; también el noticiero), *le magazine* (la revista).',
          '*les informations / les infos* (las noticias), *la une* (la portada): *à la une* = en primera plana.',
          '*l\'article*, *le titre* (el titular), *le journaliste*, *l\'émission* (el programa), *la chaîne* (el canal).',
          'Internet: *les réseaux sociaux* (las redes), *publier* (publicar), *partager* (compartir), *une fausse information / une fake news*, *s\'abonner* (suscribirse).',
        ],
        examples: [
          ex("J'ai lu un article intéressant dans le journal.", 'Leí un artículo interesante en el periódico.'),
          ex('Il ne faut pas croire tout ce qu\'on lit sur les réseaux sociaux.', 'No hay que creer todo lo que se lee en las redes.'),
        ],
      },
      {
        title: 'El medio ambiente',
        points: [
          '*l\'environnement*, *la planète*, *le réchauffement climatique* (el calentamiento global), *la pollution*.',
          '*les déchets* (los residuos), *recycler* (reciclar), *trier* (separar la basura), *gaspiller* (desperdiciar).',
          '*les énergies renouvelables* (energías renovables), *économiser* (ahorrar), *protéger* (proteger), *l\'espèce menacée* (la especie en peligro).',
        ],
        examples: [
          ex('Il faut trier ses déchets.', 'Hay que separar la basura.'),
          ex('Je prends le vélo pour moins polluer.', 'Uso la bici para contaminar menos.'),
          ex('Nous devons protéger la planète.', 'Debemos proteger el planeta.'),
        ],
        tip: 'Para proponer soluciones, recuerda: *il faudrait + infinitivo* (habría que) o *il faut que + subjuntivo*.',
      },
    ],
    vocab: vocab(`
      les informations | las noticias | Tu as vu les informations?
      le journal | el periódico | Je lis le journal.
      l'article | el artículo | Un bon article.
      le titre | el titular | Un titre choquant.
      les réseaux sociaux | las redes sociales | Il passe sa vie sur les réseaux sociaux.
      partager | compartir | Partager une vidéo.
      s'abonner | suscribirse | Abonne-toi à la chaîne!
      l'environnement | el medio ambiente | Protéger l'environnement.
      la pollution | la contaminación | La pollution de l'air.
      polluer | contaminar | Les voitures polluent.
      les déchets | los residuos | Réduire les déchets.
      recycler | reciclar | Je recycle le verre.
      trier | separar (la basura) | Il faut trier.
      gaspiller | desperdiciar | Ne gaspille pas l'eau.
      le réchauffement climatique | el calentamiento global | Le réchauffement climatique est un problème.
      les énergies renouvelables | las energías renovables | L'énergie solaire est renouvelable.
    `),
    practice: [
      mc('Las redes sociales =', ['les réseaux sociaux', 'les filets sociaux', 'les toiles sociales', 'les médias amis']),
      mc('Separar la basura =', ['trier les déchets', 'séparer la poubelle', 'trier le journal', 'jeter les déchets']),
      mc('*à la une* significa…', ['en primera plana', 'a la una', 'en una línea', 'sola']),
      fill('Ne ___ pas l\'eau! (desperdiciar, tú)', 'gaspille'),
      fill('Je ___ le plastique et le verre. (reciclo)', 'recycle'),
      fill('Abonne-___ à la chaîne!', 'toi'),
      fill('Les voitures ___ beaucoup. (contaminan)', 'polluent'),
      match([
        ['le journal', 'el periódico'],
        ['le titre', 'el titular'],
        ['partager', 'compartir'],
        ['les déchets', 'los residuos'],
      ]),
      order('Nous devons protéger la planète.', 'Debemos proteger el planeta.'),
      listen('Il faut trier ses déchets.'),
    ],
    exam: [
      mc('El calentamiento global =', ['le réchauffement climatique', 'le chauffage global', 'la chaleur du monde', 'le climat chaud']),
      mc('¿Qué **no** es un medio?', ['le déchet', 'la presse', 'la chaîne', 'le magazine']),
      mc('Habría que reciclar más =', ['Il faudrait recycler plus.', 'Il faut que recycler plus.', 'Il faudra que recycle plus.', 'Il faudrait que recycler plus.']),
      mc('*une fausse information* es…', ['una noticia falsa', 'una información fácil', 'una noticia de última hora', 'un rumor confirmado']),
      fill('La ___ de l\'air est dangereuse. (contaminación)', 'pollution'),
      fill("J'ai lu un ___ intéressant. (artículo)", 'article'),
      fill("Les énergies ___ sont l'avenir. (renovables)", 'renouvelables'),
      fill('Il faut ___ les espèces menacées. (proteger)', 'protéger'),
      fill('Tu as vu les ___ ce soir? (noticias)', 'informations'),
      order("Je prends le vélo pour moins polluer.", 'Uso la bici para contaminar menos.'),
      match([
        ['gaspiller', 'desperdiciar'],
        ['économiser', 'ahorrar'],
        ['trier', 'separar'],
        ["s'abonner", 'suscribirse'],
      ]),
      listen("Ne crois pas tout ce que tu lis sur internet."),
    ],
  },
  {
    id: 'fr-b1-ecrire',
    level: 'B1',
    title: 'Écrire une lettre ou un email',
    titleEs: 'Escribir una carta o un correo: formal e informal',
    category: 'skills',
    summary: 'Saludos y despedidas, fórmulas de cortesía, pedir información, quejarse y agradecer',
    goal: 'Escribir correos formales e informales con las fórmulas que usan los franceses.',
    keywords: ['carta', 'correo', 'email', 'formal', 'informal', 'escribir', 'despedida', 'saludo', 'queja'],
    lesson: [
      {
        title: 'Saludar y despedirse',
        table: {
          head: ['', 'Informal', 'Formal'],
          rows: [
            ['Saludo', 'Salut Marie, / Chère Marie,', 'Madame, Monsieur, / Bonjour Madame Dupont,'],
            ['Para empezar', "Comment ça va? Merci pour ton message.", "Je me permets de vous écrire au sujet de…"],
            ['Para cerrar', "J'attends ta réponse!", "Dans l'attente de votre réponse,"],
            ['Despedida', 'Bisous, / À bientôt, / Amitiés,', "Cordialement, / Bien cordialement,"],
          ],
        },
        tip: 'La despedida muy formal en cartas: *Veuillez agréer, Madame, Monsieur, l\'expression de mes salutations distinguées.* En correos, *Cordialement* basta.',
      },
      {
        title: 'Frases útiles',
        examples: [
          ex("Je vous écris pour demander des informations sur…", 'Le escribo para pedir información sobre…'),
          ex("Pourriez-vous m'indiquer les horaires?", '¿Podría indicarme los horarios?'),
          ex("Je vous remercie de votre réponse rapide.", 'Le agradezco su rápida respuesta.'),
          ex("Je souhaiterais réserver une chambre.", 'Desearía reservar una habitación.'),
          ex("Je regrette de vous informer que…", 'Lamento informarle que…'),
          ex("Vous trouverez ci-joint mon CV.", 'Le adjunto mi currículum.'),
        ],
      },
      {
        title: 'Una queja educada',
        points: [
          'Describe el problema con hechos: *Le 3 mai, j\'ai commandé… Or, le produit est arrivé cassé.*',
          'Pide una solución: *Je vous serais reconnaissant de bien vouloir me rembourser.* (Le agradecería que me reembolsara.)',
          'En formal se usa siempre **vous**, y el condicional da cortesía: *je souhaiterais, pourriez-vous, je vous serais reconnaissant*.',
        ],
      },
    ],
    vocab: vocab(`
      cher | querido / estimado | Chère Julie,
      cordialement | atentamente | Bien cordialement,
      bisous | besos | Gros bisous!
      au sujet de | acerca de | Je vous écris au sujet de…
      ci-joint | adjunto | Ci-joint mon CV.
      la pièce jointe | el archivo adjunto | Voir pièce jointe.
      remercier | agradecer | Je vous remercie.
      la réponse | la respuesta | Dans l'attente de votre réponse.
      souhaiter | desear | Je souhaiterais réserver.
      rembourser | reembolsar | Pourriez-vous me rembourser?
      la commande | el pedido | Ma commande n'est pas arrivée.
      la réclamation | la reclamación | Faire une réclamation.
      reconnaissant | agradecido | Je vous serais reconnaissant.
      l'objet | el asunto (del correo) | L'objet du message.
      le destinataire | el destinatario | Le nom du destinataire.
    `),
    practice: [
      mc('Despedida formal en un correo:', ['Cordialement,', 'Bisous,', 'Salut,', 'À plus,']),
      mc('Saludo formal sin nombre:', ['Madame, Monsieur,', 'Salut tout le monde,', 'Coucou,', 'Cher ami,']),
      mc('Adjunto mi CV =', ['Ci-joint mon CV.', 'Attaché mon CV.', 'Collé mon CV.', 'Avec joint mon CV.']),
      fill('Je vous ___ pour votre aide. (agradezco)', 'remercie'),
      fill("Dans l'attente de votre ___,", 'réponse'),
      fill('Je vous écris au ___ de votre annonce.', 'sujet'),
      fill('Je ___ réserver une table. (desearía)', 'souhaiterais'),
      match([
        ['la commande', 'el pedido'],
        ["l'objet", 'el asunto'],
        ['rembourser', 'reembolsar'],
        ['la pièce jointe', 'el archivo adjunto'],
      ]),
      order('Je vous remercie de votre réponse rapide.', 'Le agradezco su rápida respuesta.'),
      listen('Pourriez-vous me rembourser?'),
    ],
    exam: [
      mc('Despedida para un amigo:', ['Bisous,', 'Cordialement,', 'Salutations distinguées,', 'Veuillez agréer,']),
      mc('Le agradecería que me respondiera =', ['Je vous serais reconnaissant de me répondre.', 'Je suis reconnaissant que vous répondez.', 'Je vous serai reconnaissance de répondre.', 'Je vous remercierai de réponse.']),
      mc('En una carta formal se usa…', ['vous', 'tu', 'on', 'les dos']),
      mc('*Chère Julie* se escribe con *chère* porque…', ['Julie es femenino', 'es formal', 'es plural', 'es un error']),
      fill('Je voudrais faire une ___. (reclamación)', 'réclamation'),
      fill('Ma ___ est arrivée cassée. (pedido)', 'commande'),
      fill('Bien ___, (atentamente)', 'cordialement'),
      fill("___ -vous m'indiquer les horaires? (podría)", 'Pourriez'),
      fill('Le nom du ___. (destinatario)', 'destinataire'),
      order('Je vous écris pour demander des informations.', 'Le escribo para pedir información.'),
      match([
        ['cher', 'estimado'],
        ['ci-joint', 'adjunto'],
        ['remercier', 'agradecer'],
        ['souhaiter', 'desear'],
      ]),
      listen("Dans l'attente de votre réponse, cordialement."),
    ],
  },
];
