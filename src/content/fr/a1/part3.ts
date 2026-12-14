import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part3: Unit[] = [
  {
    id: 'fr-a1-aller-venir',
    level: 'A1',
    title: 'Aller, venir, faire et les lieux',
    titleEs: 'Ir, venir, hacer; ciudades, países y lugares de la ciudad',
    category: 'grammar',
    summary: 'Tres verbos irregulares clave, à + le = au, y las preposiciones con ciudades y países',
    goal: 'Decir adónde vas, de dónde vienes y qué haces, con las preposiciones correctas.',
    keywords: ['ir', 'venir', 'hacer', 'países', 'ciudades', 'preposiciones', 'lugares', 'ciudad', 'au', 'en'],
    lesson: [
      {
        title: 'Tres verbos irregulares',
        table: {
          head: ['', 'aller (ir)', 'venir (venir)', 'faire (hacer)'],
          rows: [
            ['je', 'vais', 'viens', 'fais'],
            ['tu', 'vas', 'viens', 'fais'],
            ['il / elle / on', 'va', 'vient', 'fait'],
            ['nous', 'allons', 'venons', 'faisons'],
            ['vous', 'allez', 'venez', 'faites'],
            ['ils / elles', 'vont', 'viennent', 'font'],
          ],
        },
        tip: '*Faire* sirve para muchas actividades: *faire du sport*, *faire les courses* (hacer la compra), *faire la cuisine* (cocinar), *faire une promenade* (dar un paseo).',
      },
      {
        title: 'à + le = au, de + le = du',
        body: 'Las preposiciones **à** (a, en) y **de** (de) se **funden** con *le* y *les*. Con *la* y *l\'* no pasa nada.',
        table: {
          head: ['', '+ le', '+ la', "+ l'", '+ les'],
          rows: [
            ['à', '`au` cinéma', '`à la` plage', "`à l'`école", '`aux` toilettes'],
            ['de', '`du` bureau', '`de la` gare', "`de l'`hôpital", '`des` magasins'],
          ],
        },
        examples: [
          ex('Je vais au cinéma.', 'Voy al cine.'),
          ex('Elle va à la banque.', 'Ella va al banco.'),
          ex('Nous venons du marché.', 'Venimos del mercado.'),
        ],
      },
      {
        title: 'Ciudades y países',
        body: 'Con **ciudades**: *à* (en / a) y *de* (de). Con **países**, depende del género del país.',
        table: {
          head: ['País', 'en / a', 'de', 'Ejemplos'],
          rows: [
            ['femenino (acaba en -e casi siempre)', '`en`', '`de`', 'en France, en Espagne, en Italie'],
            ['masculino', '`au`', '`du`', 'au Mexique, au Canada, au Japon'],
            ['plural', '`aux`', '`des`', 'aux États-Unis'],
            ['ciudad', '`à`', '`de`', 'à Paris, à Monterrey'],
          ],
        },
        tip: '¡Ojo! *le Mexique* es masculino aunque acabe en -e: *J\'habite **au** Mexique.*',
      },
      {
        title: 'Lugares de la ciudad',
        points: [
          '*la gare* (la estación), *l\'aéroport* (el aeropuerto), *l\'hôpital* (el hospital), *la pharmacie* (la farmacia).',
          '*la banque* (el banco), *la poste* (correos), *le supermarché* (el supermercado), *le marché* (el mercado).',
          '*le musée* (el museo), *le parc* (el parque), *l\'église* (la iglesia), *la mairie* (el ayuntamiento).',
        ],
      },
    ],
    vocab: vocab(`
      aller | ir | Je vais au travail.
      venir | venir | Tu viens avec moi?
      faire | hacer | Qu'est-ce que tu fais?
      la ville | la ciudad | Paris est une grande ville.
      le pays | el país | Quel pays?
      la gare | la estación | La gare est loin.
      l'aéroport | el aeropuerto | Je vais à l'aéroport.
      la banque | el banco | La banque est fermée.
      la pharmacie | la farmacia | Il y a une pharmacie ici?
      le supermarché | el supermercado | Je vais au supermarché.
      le marché | el mercado | Le marché est le dimanche.
      le musée | el museo | On visite le musée.
      le parc | el parque | Les enfants jouent au parc.
      la plage | la playa | On va à la plage.
      les courses | la compra | Je fais les courses.
      la France | Francia | J'habite en France.
      le Mexique | México | Je viens du Mexique.
    `),
    practice: [
      mc('Nous ___ au cinéma.', ['allons', 'allez', 'vont', 'vais']),
      mc('Ils ___ du Canada.', ['viennent', 'venent', 'vienent', 'venons']),
      mc('Je vais ___ cinéma.', ['au', 'à le', 'à la', 'aux']),
      mc("J'habite ___ Mexique.", ['au', 'en', 'à', 'du']),
      fill('Elle habite ___ France.', 'en'),
      fill('Vous ___ du sport? (faire)', 'faites'),
      fill('Je viens ___ Paris.', 'de'),
      match([
        ['la gare', 'la estación'],
        ['la banque', 'el banco'],
        ['le musée', 'el museo'],
        ['la plage', 'la playa'],
      ]),
      order('Je vais au supermarché.', 'Voy al supermercado.'),
      listen('Nous allons à la plage.'),
    ],
    exam: [
      mc('Tu ___ où?', ['vas', 'va', 'vais', 'allez']),
      mc('Ils ___ les courses.', ['font', 'faisent', 'fait', 'faites']),
      mc('Il va ___ toilettes.', ['aux', 'au', 'à les', 'des']),
      mc('Je reviens ___ États-Unis.', ['des', 'de les', 'du', 'aux']),
      fill('On va ___ Japon.', 'au'),
      fill('Elle travaille ___ Rome.', 'à'),
      fill('Je sors ___ bureau. (del)', 'du'),
      fill('Nous ___ de Monterrey. (venir)', 'venons'),
      fill("Il va à ___ hôpital.", "l'"),
      order('Elle vient du Mexique.', 'Ella viene de México.'),
      match([
        ['la pharmacie', 'la farmacia'],
        ['le marché', 'el mercado'],
        ["l'aéroport", 'el aeropuerto'],
        ['le parc', 'el parque'],
      ]),
      listen('Je fais les courses.'),
    ],
  },
  {
    id: 'fr-a1-nourriture',
    level: 'A1',
    title: 'La nourriture, les partitifs et le café',
    titleEs: 'La comida, los partitivos (du, de la) y pedir en un café',
    category: 'vocabulary',
    summary: 'Alimentos y bebidas, du / de la / des, cantidades y frases para pedir',
    goal: 'Hablar de lo que comes y pedir en un café o restaurante con cortesía.',
    keywords: ['comida', 'bebida', 'restaurante', 'café', 'pedir', 'partitivo', 'alimentos', 'menú'],
    lesson: [
      {
        title: 'Los partitivos',
        body: 'Para hablar de **una cantidad indeterminada** (algo de, un poco de) el francés usa el partitivo. En español a menudo no ponemos nada: *Je bois **de l\'**eau* = Bebo agua.',
        table: {
          head: ['Forma', 'Uso', 'Ejemplo'],
          rows: [
            ['`du`', 'masculino', 'du pain, du fromage'],
            ['`de la`', 'femenino', 'de la viande, de la salade'],
            ["`de l'`", 'delante de vocal', "de l'eau, de l'huile"],
            ['`des`', 'plural', 'des pâtes, des légumes'],
          ],
        },
        points: [
          'En negación todos se convierten en **de**: *Je ne mange pas **de** viande.*',
          'Con cantidades también **de**: *un kilo **de** tomates*, *beaucoup **de** sucre*, *une bouteille **d\'**eau*.',
          'Con gustos se usa el artículo definido: *J\'aime **le** fromage, alors je mange **du** fromage.*',
        ],
      },
      {
        title: 'Comer y beber',
        table: {
          head: ['', 'manger (comer)', 'boire (beber)', 'prendre (tomar)'],
          rows: [
            ['je', 'mange', 'bois', 'prends'],
            ['tu', 'manges', 'bois', 'prends'],
            ['il / elle', 'mange', 'boit', 'prend'],
            ['nous', 'mangeons', 'buvons', 'prenons'],
            ['vous', 'mangez', 'buvez', 'prenez'],
            ['ils / elles', 'mangent', 'boivent', 'prennent'],
          ],
        },
      },
      {
        title: 'En el café o el restaurante',
        examples: [
          ex('Bonjour, une table pour deux, s\'il vous plaît.', 'Buenos días, una mesa para dos, por favor.'),
          ex('Je voudrais un café et un croissant.', 'Quisiera un café y un cruasán.'),
          ex('Comme plat, je prends le poulet.', 'De plato fuerte, tomo el pollo.'),
          ex("L'addition, s'il vous plaît.", 'La cuenta, por favor.'),
        ],
        points: [
          '*Je voudrais…* (quisiera) es la forma educada de pedir. *Je veux* suena brusco.',
          'Un menú francés: *l\'entrée* (entrante), *le plat* (plato fuerte), *le dessert* (postre).',
          'El camarero dice: *Vous avez choisi?* (¿Ya eligieron?) y *Et avec ceci?* (¿Algo más?).',
        ],
        tip: '¡Cuidado! *l\'entrée* en Francia es el **primer plato**, no el plato fuerte como en algunos países.',
      },
    ],
    vocab: vocab(`
      le pain | el pan | Du pain, s'il vous plaît.
      le fromage | el queso | J'adore le fromage.
      la viande | la carne | Je ne mange pas de viande.
      le poulet | el pollo | Le poulet est délicieux.
      le poisson | el pescado | On mange du poisson le vendredi.
      les légumes | las verduras | Mange tes légumes!
      les fruits | las frutas | Des fruits frais.
      la pomme | la manzana | Une pomme rouge.
      l'eau | el agua | Une bouteille d'eau.
      le vin | el vino | Du vin rouge.
      le lait | la leche | Un café au lait.
      le sucre | el azúcar | Sans sucre, merci.
      boire | beber | Je bois du thé.
      prendre | tomar | Je prends un café.
      je voudrais | quisiera | Je voudrais un croissant.
      l'addition | la cuenta | L'addition, s'il vous plaît.
      le plat | el plato | Le plat du jour.
    `),
    practice: [
      mc('Je mange ___ pain.', ['du', 'de la', 'des', 'le']),
      mc('Tu bois ___ eau?', ["de l'", 'du', 'de la', 'des']),
      mc('Je ne mange pas ___ viande.', ['de', 'de la', 'du', 'la']),
      mc('Forma educada de pedir:', ['Je voudrais un café.', 'Je veux un café.', 'Donne un café.', 'Un café, vite.']),
      fill('Elle mange ___ salade. (partitivo)', 'de la'),
      fill('Un kilo ___ tomates.', 'de'),
      fill('Nous ___ du vin. (boire)', 'buvons'),
      match([
        ['le poisson', 'el pescado'],
        ['le fromage', 'el queso'],
        ['la viande', 'la carne'],
        ['le lait', 'la leche'],
      ]),
      order("L'addition, s'il vous plaît.", 'La cuenta, por favor.'),
      listen('Je voudrais un café.'),
    ],
    exam: [
      mc("J'aime ___ chocolat.", ['le', 'du', 'de', 'des']),
      mc('Ils ___ un taxi.', ['prennent', 'prenent', 'prendent', 'prend']),
      mc('Elle achète ___ légumes.', ['des', 'du', 'de la', 'les']),
      mc('El primer plato en Francia es…', ["l'entrée", 'le plat', 'le dessert', "l'addition"]),
      fill('Il ne boit pas ___ café.', 'de'),
      fill('Beaucoup ___ sucre.', 'de'),
      fill('Vous ___ quoi? (prendre)', 'prenez'),
      fill('Je ___ de l\'eau. (boire)', 'bois'),
      fill('Une bouteille ___ eau.', "d'"),
      order('Je voudrais une table pour deux.', 'Quisiera una mesa para dos.'),
      match([
        ['le pain', 'el pan'],
        ['la pomme', 'la manzana'],
        ["l'eau", 'el agua'],
        ['le poulet', 'el pollo'],
      ]),
      listen('Je ne mange pas de viande.'),
    ],
  },
  {
    id: 'fr-a1-logement',
    level: 'A1',
    title: 'Le logement, il y a et les prépositions',
    titleEs: 'La casa, "hay" (il y a) y las preposiciones de lugar',
    category: 'vocabulary',
    summary: 'Las partes de la casa y los muebles, il y a, y dónde están las cosas',
    goal: 'Describir tu casa y decir dónde está cada cosa.',
    keywords: ['casa', 'hay', 'muebles', 'habitaciones', 'preposiciones', 'lugar', 'dónde', 'departamento'],
    lesson: [
      {
        title: 'Il y a = hay',
        body: '*Il y a* sirve para singular y plural, como "hay" en español. En negación: *il n\'y a pas de…*. Pregunta: *Est-ce qu\'il y a…?* o *Il y a…?*',
        examples: [
          ex('Il y a trois chambres.', 'Hay tres recámaras.'),
          ex("Il n'y a pas de jardin.", 'No hay jardín.'),
          ex('Est-ce qu\'il y a un ascenseur?', '¿Hay elevador?'),
        ],
      },
      {
        title: 'La casa',
        points: [
          '*la maison* (la casa), *l\'appartement* (el departamento), *l\'immeuble* (el edificio), *l\'étage* (el piso, la planta).',
          '*la cuisine* (la cocina), *le salon* (la sala), *la chambre* (la recámara), *la salle de bains* (el baño), *les toilettes* (el inodoro).',
          '*le lit* (la cama), *la table* (la mesa), *la chaise* (la silla), *le canapé* (el sofá), *l\'armoire* (el armario).',
        ],
        tip: '*La chambre* es la recámara. La "cámara" de fotos es *l\'appareil photo*. ¡Falso amigo!',
      },
      {
        title: 'Preposiciones de lugar',
        table: {
          head: ['Francés', 'Español'],
          rows: [
            ['`sur`', 'sobre, encima de'],
            ['`sous`', 'debajo de'],
            ['`dans`', 'dentro de, en'],
            ['`devant`', 'delante de'],
            ['`derrière`', 'detrás de'],
            ['`entre`', 'entre'],
            ['`à côté de`', 'al lado de'],
            ['`en face de`', 'enfrente de'],
            ['`près de` / `loin de`', 'cerca de / lejos de'],
            ['`à gauche de` / `à droite de`', 'a la izquierda de / a la derecha de'],
          ],
        },
        body: 'Con las preposiciones que terminan en **de**, recuerda las contracciones: *à côté **du** lit*, *près **de la** fenêtre*.',
        examples: [
          ex('Le chat est sous la table.', 'El gato está debajo de la mesa.'),
          ex('La lampe est à côté du lit.', 'La lámpara está al lado de la cama.'),
          ex('La banque est en face de la gare.', 'El banco está enfrente de la estación.'),
        ],
      },
    ],
    vocab: vocab(`
      la maison | la casa | Une grande maison.
      l'appartement | el departamento | Un appartement au centre.
      la cuisine | la cocina | La cuisine est petite.
      le salon | la sala | On regarde la télé au salon.
      la chambre | la recámara | Ma chambre est bleue.
      la salle de bains | el baño | La salle de bains est à gauche.
      le lit | la cama | Le lit est confortable.
      la chaise | la silla | Il y a six chaises.
      le canapé | el sofá | Le chat dort sur le canapé.
      la fenêtre | la ventana | Ouvre la fenêtre!
      la porte | la puerta | La porte est fermée.
      l'étage | el piso (planta) | J'habite au troisième étage.
      sur | sobre | Le livre est sur la table.
      sous | debajo de | Le chat est sous le lit.
      dans | dentro de | Les clés sont dans le sac.
      à côté de | al lado de | La pharmacie est à côté de la banque.
      en face de | enfrente de | Le parc est en face de l'école.
    `),
    practice: [
      mc('___ un balcon? (¿Hay…?)', ['Il y a', 'Il a', 'Est', 'Y a il']),
      mc("Il n'y a pas ___ garage.", ['de', 'un', 'le', 'du']),
      mc('Le chat est ___ la table. (debajo)', ['sous', 'sur', 'dans', 'devant']),
      mc('*La chambre* es…', ['la recámara', 'la cámara', 'la cocina', 'el cuarto de baño']),
      fill('Les clés sont ___ le sac. (dentro)', 'dans'),
      fill('La lampe est à côté ___ lit.', 'du'),
      fill('Le livre est ___ la table. (encima)', 'sur'),
      match([
        ['la cuisine', 'la cocina'],
        ['le lit', 'la cama'],
        ['la fenêtre', 'la ventana'],
        ['le canapé', 'el sofá'],
      ]),
      order('Il y a trois chambres.', 'Hay tres recámaras.'),
      listen('Le chat est sous le lit.'),
    ],
    exam: [
      mc('La banque est ___ la gare. (enfrente)', ['en face de', 'à côté de', 'derrière', 'entre']),
      mc('El baño (para bañarse) =', ['la salle de bains', 'la salle à manger', 'la cuisine', 'le salon']),
      mc('Il y a ___ fleurs dans le jardin.', ['des', 'de', 'du', 'les']),
      mc('Le parc est près ___ école.', ["de l'", 'du', 'de la', 'des']),
      fill('La voiture est ___ la maison. (detrás)', 'derrière'),
      fill("Il n'y ___ pas de lit.", 'a'),
      fill("J'habite au deuxième ___. (piso)", 'étage'),
      fill('La table est ___ le canapé et la fenêtre. (entre)', 'entre'),
      fill('Le cinéma est à droite ___ musée.', 'du'),
      order('La lampe est à côté du lit.', 'La lámpara está al lado de la cama.'),
      match([
        ['sur', 'sobre'],
        ['sous', 'debajo de'],
        ['devant', 'delante de'],
        ['dans', 'dentro de'],
      ]),
      listen("Il n'y a pas de jardin."),
    ],
  },
  {
    id: 'fr-a1-futur-proche',
    level: 'A1',
    title: 'Le futur proche et les verbes modaux',
    titleEs: 'El futuro próximo (aller + infinitivo) y vouloir, pouvoir, devoir',
    category: 'grammar',
    summary: 'Planes con "voy a…", y querer, poder y deber + infinitivo',
    goal: 'Hablar de tus planes, pedir permiso y decir lo que tienes que hacer.',
    keywords: ['futuro', 'ir a', 'planes', 'querer', 'poder', 'deber', 'tener que', 'modales'],
    lesson: [
      {
        title: 'Aller + infinitivo',
        body: 'Igual que "ir a + infinitivo" en español. Es la forma más usada para hablar del futuro cercano o de planes.',
        examples: [
          ex('Ce soir, je vais regarder un film.', 'Esta noche voy a ver una película.'),
          ex('Il va pleuvoir.', 'Va a llover.'),
          ex("Je ne vais pas travailler demain.", 'No voy a trabajar mañana.'),
        ],
        points: [
          'La negación rodea a *aller*: *Je **ne** vais **pas** sortir.*',
          'Palabras de tiempo: *demain* (mañana), *ce soir* (esta noche), *ce week-end*, *la semaine prochaine* (la semana que viene), *l\'année prochaine*.',
        ],
      },
      {
        title: 'Vouloir, pouvoir, devoir',
        table: {
          head: ['', 'vouloir (querer)', 'pouvoir (poder)', 'devoir (deber)'],
          rows: [
            ['je', 'veux', 'peux', 'dois'],
            ['tu', 'veux', 'peux', 'dois'],
            ['il / elle', 'veut', 'peut', 'doit'],
            ['nous', 'voulons', 'pouvons', 'devons'],
            ['vous', 'voulez', 'pouvez', 'devez'],
            ['ils / elles', 'veulent', 'peuvent', 'doivent'],
          ],
        },
        body: 'Los tres van seguidos de un **infinitivo**: *Je veux partir. Tu peux venir? Nous devons travailler.*',
      },
      {
        title: 'Para ser educado',
        examples: [
          ex("Est-ce que je peux ouvrir la fenêtre?", '¿Puedo abrir la ventana?'),
          ex("Vous pouvez répéter, s'il vous plaît?", '¿Puede repetir, por favor?'),
          ex('Tu veux venir au cinéma?', '¿Quieres venir al cine?'),
          ex('Je dois partir, désolé.', 'Tengo que irme, lo siento.'),
        ],
        tip: '*Il faut* + infinitivo = hay que: *Il faut réserver.* Es impersonal y no cambia.',
      },
    ],
    vocab: vocab(`
      demain | mañana | À demain!
      ce soir | esta noche | Ce soir, on sort.
      le week-end | el fin de semana | Bon week-end!
      prochain | próximo | La semaine prochaine.
      vouloir | querer | Je veux un café.
      pouvoir | poder | Tu peux m'aider?
      devoir | deber / tener que | Je dois étudier.
      il faut | hay que | Il faut partir.
      voyager | viajar | On va voyager en été.
      sortir | salir | Je vais sortir ce soir.
      partir | irse / salir | Le train va partir.
      aider | ayudar | Je peux t'aider.
      réserver | reservar | Il faut réserver une table.
      répéter | repetir | Vous pouvez répéter?
      le projet | el plan / el proyecto | Quels sont tes projets?
    `),
    practice: [
      mc('Demain, je ___ voyager.', ['vais', 'va', 'vas', 'allons']),
      mc('Tu ___ venir? (poder)', ['peux', 'peut', 'pouvez', 'peuvent']),
      mc('Nous ___ étudier. (deber)', ['devons', 'doivons', 'devez', 'doivent']),
      mc('Negación de *Je vais sortir*:', ['Je ne vais pas sortir.', 'Je vais ne pas sortir.', 'Je ne vais sortir pas.', 'Ne je vais pas sortir.']),
      fill('Ils ___ partir. (vouloir)', 'veulent'),
      fill('Il ___ pleuvoir. (va a llover)', 'va'),
      fill('Vous ___ répéter, s\'il vous plaît? (poder)', 'pouvez'),
      match([
        ['demain', 'mañana'],
        ['ce soir', 'esta noche'],
        ['il faut', 'hay que'],
        ['prochain', 'próximo'],
      ]),
      order('Je vais regarder un film.', 'Voy a ver una película.'),
      listen('Tu veux venir au cinéma?'),
    ],
    exam: [
      mc('Elle ___ travailler demain. (deber)', ['doit', 'dois', 'devoir', 'devons']),
      mc('Vous ___ manger ici? (querer)', ['voulez', 'voulons', 'veulez', 'veut']),
      mc('Ils ___ visiter Paris. (futuro próximo)', ['vont', 'vais', 'allons', 'va']),
      mc('Hay que reservar =', ['Il faut réserver.', 'Il y a réserver.', 'Il doit réserver.', 'Il va réserver.']),
      fill('Nous ___ partir à huit heures. (ir a)', 'allons'),
      fill('Ils ___ venir? (poder)', 'peuvent'),
      fill('Je ___ un café, s\'il vous plaît. (querer)', 'veux'),
      fill('La semaine ___, je vais à Lyon.', 'prochaine'),
      fill('Tu ___ étudier ce soir. (deber)', 'dois'),
      order('Est-ce que je peux ouvrir la fenêtre?', '¿Puedo abrir la ventana?'),
      match([
        ['vouloir', 'querer'],
        ['pouvoir', 'poder'],
        ['devoir', 'deber'],
        ['voyager', 'viajar'],
      ]),
      listen('Je dois partir, désolé.'),
    ],
  },
  {
    id: 'fr-a1-verbes-ir-re',
    level: 'A1',
    title: 'Les verbes en -ir et -re, les loisirs et la météo',
    titleEs: 'Verbos en -ir y -re; tiempo libre y el clima',
    category: 'grammar',
    summary: 'finir, choisir, attendre, vendre; jouer à / faire de; el tiempo que hace',
    goal: 'Conjugar los otros grupos de verbos y hablar de tus pasatiempos y del clima.',
    keywords: ['verbos ir', 'verbos re', 'tiempo libre', 'pasatiempos', 'deportes', 'clima', 'tiempo', 'estaciones'],
    lesson: [
      {
        title: 'Verbos en -ir (como finir) y en -re (como attendre)',
        table: {
          head: ['', 'finir (terminar)', 'attendre (esperar)'],
          rows: [
            ['je', 'finis', 'attends'],
            ['tu', 'finis', 'attends'],
            ['il / elle', 'finit', 'attend'],
            ['nous', 'fin**iss**ons', 'attendons'],
            ['vous', 'fin**iss**ez', 'attendez'],
            ['ils / elles', 'fin**iss**ent', 'attendent'],
          ],
        },
        points: [
          'Como *finir*: *choisir* (elegir), *réussir* (lograr, aprobar), *grandir* (crecer).',
          'Como *attendre*: *vendre* (vender), *répondre* (responder), *entendre* (oír), *perdre* (perder).',
          'En *il attend* la d no suena: "atã".',
          'Algunos verbos en -ir son irregulares: *partir* y *sortir* (je pars, je sors), *dormir* (je dors).',
        ],
      },
      {
        title: 'Tiempo libre: jouer à / faire de',
        body: 'Con **deportes y juegos** se usa *jouer **à***: *jouer au foot, aux cartes*. Con **instrumentos**, *jouer **de***: *jouer du piano, de la guitare*. Con **actividades**, *faire **de***: *faire du vélo, de la natation, du yoga*.',
        examples: [
          ex('Je joue au tennis le samedi.', 'Juego tenis los sábados.'),
          ex('Elle joue de la guitare.', 'Ella toca la guitarra.'),
          ex('On fait du vélo le dimanche.', 'Andamos en bici los domingos.'),
          ex('Mon passe-temps préféré, c\'est la lecture.', 'Mi pasatiempo favorito es la lectura.'),
        ],
      },
      {
        title: 'La météo',
        body: 'Para el clima se usa **il fait** + adjetivo, o verbos especiales.',
        table: {
          head: ['Francés', 'Español'],
          rows: [
            ['Il fait beau. / Il fait mauvais.', 'Hace buen tiempo. / Hace mal tiempo.'],
            ['Il fait chaud. / Il fait froid.', 'Hace calor. / Hace frío.'],
            ['Il fait 25 degrés.', 'Hace 25 grados.'],
            ['Il y a du soleil. / du vent. / des nuages.', 'Hace sol. / viento. / Está nublado.'],
            ['Il pleut. / Il neige.', 'Llueve. / Nieva.'],
          ],
        },
        points: [
          'Las estaciones: *le printemps* (primavera), *l\'été* (verano), *l\'automne* (otoño), *l\'hiver* (invierno).',
          '*en été, en automne, en hiver*, pero ***au** printemps*.',
        ],
        tip: 'Pregunta clásica: *Quel temps fait-il?* = ¿Qué tiempo hace?',
      },
    ],
    vocab: vocab(`
      finir | terminar | Je finis à cinq heures.
      choisir | elegir | Tu choisis quoi?
      attendre | esperar | J'attends le bus.
      vendre | vender | Ils vendent des fruits.
      répondre | responder | Réponds à la question.
      dormir | dormir | Je dors huit heures.
      le vélo | la bici | Je fais du vélo.
      la natation | la natación | Elle fait de la natation.
      la guitare | la guitarra | Il joue de la guitare.
      la lecture | la lectura | J'aime la lecture.
      le temps | el tiempo (clima) | Quel temps fait-il?
      il pleut | llueve | Il pleut beaucoup.
      le soleil | el sol | Il y a du soleil.
      chaud | caliente / calor | Il fait chaud.
      froid | frío | Il fait froid en hiver.
      l'été | el verano | En été, je vais à la plage.
      l'hiver | el invierno | L'hiver est long.
      le printemps | la primavera | Au printemps, il fait doux.
    `),
    practice: [
      mc('Nous ___ à six heures. (finir)', ['finissons', 'finons', 'finisons', 'finissez']),
      mc('Ils ___ le bus. (attendre)', ['attendent', 'attendrent', 'attendissent', 'attend']),
      mc('Elle joue ___ piano.', ['du', 'au', 'de la', 'le']),
      mc('Hace frío =', ['Il fait froid.', 'Il est froid.', 'Il a froid.', 'C\'est froid.']),
      fill('Je joue ___ foot.', 'au'),
      fill('Il ___ beaucoup. (pleuvoir: llueve)', 'pleut'),
      fill('Vous ___ quel plat? (choisir)', 'choisissez'),
      match([
        ["l'été", 'el verano'],
        ["l'hiver", 'el invierno'],
        ['le printemps', 'la primavera'],
        ["l'automne", 'el otoño'],
      ]),
      order('Quel temps fait-il?', '¿Qué tiempo hace?'),
      listen('Il fait beau aujourd\'hui.'),
    ],
    exam: [
      mc('Tu ___ à la question? (répondre)', ['réponds', 'répond', 'répondes', 'réponde']),
      mc('Ils ___ (choisir)', ['choisissent', 'choisent', 'choisirent', 'choisis']),
      mc('Je fais ___ natation.', ['de la', 'du', 'à la', 'la']),
      mc('En primavera =', ['au printemps', 'en printemps', 'à printemps', 'dans printemps']),
      fill('Il y a ___ vent. (partitivo)', 'du'),
      fill('Nous ___ des livres. (vendre)', 'vendons'),
      fill('Il fait 30 ___. (grados)', 'degrés'),
      fill('Elle joue ___ cartes.', 'aux'),
      fill('Je ___ huit heures par nuit. (dormir)', 'dors'),
      order('Elle joue de la guitare.', 'Ella toca la guitarra.'),
      match([
        ['il pleut', 'llueve'],
        ['il neige', 'nieva'],
        ['le soleil', 'el sol'],
        ['chaud', 'calor'],
      ]),
      listen("En hiver, il fait froid."),
    ],
  },
];
