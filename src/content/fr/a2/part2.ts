import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part2: Unit[] = [
  {
    id: 'fr-a2-y-en',
    level: 'A2',
    title: 'Les pronoms y et en',
    titleEs: 'Los pronombres y y en',
    category: 'grammar',
    summary: 'y sustituye lugares y "à + cosa"; en sustituye cantidades y "de + cosa"',
    goal: 'Usar y y en, dos pronombres sin equivalente directo en español.',
    keywords: ['pronombres', 'y', 'en', 'allí', 'de eso', 'cantidad', 'lugar'],
    lesson: [
      {
        title: 'Y: el lugar (allí)',
        body: '*Y* sustituye un **lugar** introducido por *à, en, dans, chez, sur…*. También sustituye **à + cosa** con verbos como *penser à, répondre à, jouer à*.',
        examples: [
          ex("Tu vas à Paris? — Oui, j'y vais demain.", '¿Vas a París? Sí, voy mañana.'),
          ex("Elle est chez elle? — Oui, elle y est.", '¿Está en su casa? Sí, ahí está.'),
          ex("Tu penses à ton examen? — Oui, j'y pense.", '¿Piensas en tu examen? Sí, pienso en ello.'),
        ],
        tip: 'Expresión fija: *On y va!* = ¡Vamos! / ¡Vámonos!',
      },
      {
        title: 'En: la cantidad (de eso)',
        body: '*En* sustituye algo introducido por **de, du, de la, des** o una **cantidad**. Si hay un número o una cantidad, se repite al final.',
        examples: [
          ex("Tu veux du café? — Oui, j'en veux.", '¿Quieres café? Sí, quiero.'),
          ex("Tu as des frères? — Oui, j'en ai deux.", '¿Tienes hermanos? Sí, tengo dos.'),
          ex("Il y a du lait? — Non, il n'y en a plus.", '¿Hay leche? No, ya no hay.'),
          ex("Tu parles de ton voyage? — Oui, j'en parle.", '¿Hablas de tu viaje? Sí, hablo de él.'),
        ],
        tip: '*Il y en a* = hay (de eso). *Il n\'y en a pas* = no hay.',
      },
      {
        title: 'La posición',
        points: [
          'Igual que los otros pronombres: antes del verbo conjugado, o antes del infinitivo. *J\'y vais. Je vais y aller.*',
          'En el passé composé, antes del auxiliar: *J\'y suis allé. J\'en ai mangé.*',
          'Con la negación: *Je n\'y vais pas. Je n\'en veux pas.*',
          'Para personas con *à*, no se usa *y* sino *lui / leur*: *Je pense à Marie* → *Je pense **à elle**.*',
        ],
      },
    ],
    vocab: vocab(`
      y | allí / en ello | J'y vais.
      en | de eso / de ello | J'en veux.
      on y va | vamos | Allez, on y va!
      il y en a | hay (de eso) | Il y en a beaucoup.
      penser à | pensar en | Je pense à toi.
      parler de | hablar de | On parle de politique.
      avoir besoin de | necesitar | J'en ai besoin.
      ne… plus | ya no | Il n'y en a plus.
      la boulangerie | la panadería | Je vais à la boulangerie.
      la baguette | la baguette | Deux baguettes, s'il vous plaît.
      un peu | un poco | J'en veux un peu.
      beaucoup | mucho | Il y en a beaucoup.
      assez | suficiente | Tu en as assez?
      trop | demasiado | J'en ai mangé trop.
    `),
    practice: [
      mc("Tu vas au cinéma? — Oui, j'___ vais.", ['y', 'en', 'le', 'lui']),
      mc("Tu veux de l'eau? — Oui, j'___ veux.", ['en', 'y', 'la', 'le']),
      mc("Tu as des enfants? — Oui, j'en ai ___.", ['deux', 'des', 'les', 'de']),
      fill("Il y a du pain? — Non, il n'y ___ a pas.", 'en'),
      fill("Tu penses à tes vacances? — Oui, j'___ pense.", 'y'),
      fill("On ___ va! (¡Vamos!)", 'y'),
      fill("J'___ ai besoin. (lo necesito)", 'en'),
      match([
        ['un peu', 'un poco'],
        ['beaucoup', 'mucho'],
        ['assez', 'suficiente'],
        ['trop', 'demasiado'],
      ]),
      order("J'y vais demain.", 'Voy (allí) mañana.'),
      listen("Il n'y en a plus."),
    ],
    exam: [
      mc("Tu es allé en Italie? — Oui, j'___ suis allé.", ['y', 'en', 'lui', 'le']),
      mc('Tu parles de ton travail? — Oui, j\'___ parle.', ['en', 'y', 'le', 'lui']),
      mc('Tu penses à ta mère? — Oui, je pense…', ['à elle.', "j'y pense.", 'lui.', "j'en pense."]),
      mc('No voy a ir =', ["Je ne vais pas y aller.", "Je n'y vais pas aller.", 'Je ne vais y pas aller.', "Je vais ne pas y aller."]),
      fill("Combien de livres as-tu? — J'___ ai dix.", 'en'),
      fill('Je vais ___ aller ce week-end. (allí)', 'y'),
      fill("Tu as mangé des fraises? — Oui, j'en ___ mangé.", 'ai'),
      fill('Il y ___ a beaucoup. (hay muchos)', 'en'),
      fill("Tu réponds à l'email? — Oui, j'___ réponds.", 'y'),
      order("Il y en a beaucoup.", 'Hay muchos.'),
      match([
        ['penser à', 'pensar en'],
        ['parler de', 'hablar de'],
        ['avoir besoin de', 'necesitar'],
        ['ne… plus', 'ya no'],
      ]),
      listen("Tu veux du café? Oui, j'en veux."),
    ],
  },
  {
    id: 'fr-a2-futur-simple',
    level: 'A2',
    title: 'Le futur simple',
    titleEs: 'El futuro simple (je parlerai)',
    category: 'grammar',
    summary: 'Infinitivo + terminaciones de avoir; las raíces irregulares; predicciones y promesas',
    goal: 'Hablar del futuro, hacer predicciones y promesas.',
    keywords: ['futuro', 'hablaré', 'predicciones', 'promesas', 'planes', 'mañana', 'será'],
    lesson: [
      {
        title: 'Cómo se forma',
        body: 'Se toma el **infinitivo** (los verbos en *-re* pierden la *e*) y se añaden terminaciones que se parecen al presente de *avoir*.',
        table: {
          head: ['', 'parler', 'finir', 'prendre (prendr-)'],
          rows: [
            ['je', 'parler**ai**', 'finir**ai**', 'prendr**ai**'],
            ['tu', 'parler**as**', 'finir**as**', 'prendr**as**'],
            ['il / elle', 'parler**a**', 'finir**a**', 'prendr**a**'],
            ['nous', 'parler**ons**', 'finir**ons**', 'prendr**ons**'],
            ['vous', 'parler**ez**', 'finir**ez**', 'prendr**ez**'],
            ['ils / elles', 'parler**ont**', 'finir**ont**', 'prendr**ont**'],
          ],
        },
        tip: 'Fíjate: el español hace lo mismo: *hablar + é = hablaré*. ¡Truco fácil!',
      },
      {
        title: 'Raíces irregulares',
        table: {
          head: ['Verbo', 'Raíz', 'Ejemplo'],
          rows: [
            ['être', '`ser-`', 'Je serai là.'],
            ['avoir', '`aur-`', "Tu auras le temps?"],
            ['aller', '`ir-`', "J'irai en France."],
            ['faire', '`fer-`', 'Il fera beau demain.'],
            ['venir', '`viendr-`', 'Elle viendra ce soir.'],
            ['pouvoir', '`pourr-`', 'On pourra sortir.'],
            ['vouloir', '`voudr-`', 'Ils voudront manger.'],
            ['devoir', '`devr-`', 'Tu devras partir.'],
            ['voir', '`verr-`', 'On verra.'],
            ['savoir', '`saur-`', 'Je saurai bientôt.'],
          ],
        },
      },
      {
        title: 'Usos y la regla del "quand"',
        points: [
          'Predicciones: *Il pleuvra demain.* Promesas: *Je t\'appellerai.* Planes lejanos: *Un jour, j\'habiterai à Paris.*',
          'Futuro proche (*je vais partir*) suena más cercano y seguro; futur simple, más lejano o formal.',
          '¡Ojo! Después de **quand** se usa futuro (en español usamos subjuntivo): *Quand je **serai** grand…* = Cuando sea grande…',
          'Con **si** + presente, la consecuencia va en futuro: *Si tu viens, on ira au cinéma.*',
        ],
        examples: [
          ex("Quand j'aurai de l'argent, j'achèterai une maison.", 'Cuando tenga dinero, compraré una casa.'),
          ex('On verra!', '¡Ya veremos!'),
        ],
      },
    ],
    vocab: vocab(`
      bientôt | pronto | À bientôt!
      plus tard | más tarde | On parlera plus tard.
      l'avenir | el futuro (porvenir) | Je pense à l'avenir.
      un jour | algún día | Un jour, je serai riche.
      l'année prochaine | el año que viene | L'année prochaine, j'irai au Japon.
      dans dix ans | dentro de diez años | Dans dix ans, je serai médecin.
      promettre | prometer | Je te promets.
      appeler | llamar | Je t'appellerai demain.
      savoir | saber | Je ne sais pas.
      l'argent | el dinero | Je n'ai pas d'argent.
      riche | rico | Il sera riche.
      on verra | ya veremos | On verra demain.
      pleuvoir | llover | Il pleuvra ce soir.
      le rêve | el sueño | C'est mon rêve.
    `),
    practice: [
      mc('Demain, je ___ à Paris. (aller)', ['irai', 'allerai', 'vais', 'irais']),
      mc('Il ___ beau demain. (faire)', ['fera', 'faira', 'fairera', 'fait']),
      mc('Nous ___ heureux. (être)', ['serons', 'êtrons', 'sommes', 'serez']),
      fill('Tu ___ le temps? (avoir)', 'auras'),
      fill('Elle ___ ce soir. (venir)', 'viendra'),
      fill('Je ___ mes devoirs. (finir)', 'finirai'),
      fill('On ___! (ya veremos)', 'verra'),
      match([
        ['bientôt', 'pronto'],
        ["l'avenir", 'el futuro'],
        ['plus tard', 'más tarde'],
        ['le rêve', 'el sueño'],
      ]),
      order("Un jour, j'habiterai à Paris.", 'Algún día viviré en París.'),
      listen("Je t'appellerai demain."),
    ],
    exam: [
      mc('Ils ___ partir. (pouvoir)', ['pourront', 'pouvront', 'peuvront', 'pouveront']),
      mc('Vous ___ du café? (vouloir)', ['voudrez', 'voulerez', 'vouliez', 'voudrons']),
      mc('Cuando sea grande, seré piloto =', ['Quand je serai grand, je serai pilote.', 'Quand je suis grand, je serai pilote.', 'Quand je sois grand, je serai pilote.', 'Quand je serais grand, je serai pilote.']),
      mc('Si tu viens, on ___ au cinéma.', ['ira', 'va aller', 'irait', 'allera']),
      fill("Il ___ demain. (pleuvoir)", 'pleuvra'),
      fill('Tu ___ partir tôt. (devoir)', 'devras'),
      fill('Je ___ un taxi. (prendre)', 'prendrai'),
      fill("Nous ___ en Espagne l'été prochain. (aller)", 'irons'),
      fill('Elles ___ la réponse demain. (savoir)', 'sauront'),
      order("Dans dix ans, je serai médecin.", 'Dentro de diez años seré médico.'),
      match([
        ['être', 'ser-'],
        ['avoir', 'aur-'],
        ['faire', 'fer-'],
        ['voir', 'verr-'],
      ], 'Une cada verbo con su raíz de futuro.'),
      listen('Il fera beau demain.'),
    ],
  },
  {
    id: 'fr-a2-comparaison',
    level: 'A2',
    title: 'Le comparatif et le superlatif',
    titleEs: 'Comparativos y superlativos (plus… que, le plus…)',
    category: 'grammar',
    summary: 'plus / moins / aussi… que, meilleur y mieux, le plus / le moins',
    goal: 'Comparar personas, lugares y cosas, y decir cuál es el mejor.',
    keywords: ['comparar', 'comparativo', 'superlativo', 'más que', 'menos que', 'mejor', 'tan como', 'el más'],
    lesson: [
      {
        title: 'El comparativo',
        table: {
          head: ['Con adjetivos', 'Con sustantivos', 'Con verbos'],
          rows: [
            ['plus grand **que** (más… que)', 'plus **de** livres que', 'Il travaille plus que moi.'],
            ['moins cher **que** (menos… que)', 'moins **de** temps que', 'Elle mange moins que toi.'],
            ['aussi rapide **que** (tan… como)', 'autant **de** travail que', 'Je lis autant que lui.'],
          ],
        },
        tip: 'Después de *que* se usan los pronombres tónicos: *moi, toi, lui, elle, nous, vous, eux, elles*. → *Il est plus grand que **moi**.*',
      },
      {
        title: 'Bon y bien: los irregulares',
        body: 'Como "bueno → mejor" en español, *bon* (adjetivo) y *bien* (adverbio) son irregulares.',
        table: {
          head: ['', 'Comparativo', 'Superlativo'],
          rows: [
            ['bon / bonne (bueno)', '`meilleur(e)` (mejor)', '`le / la meilleur(e)` (el / la mejor)'],
            ['bien (bien)', '`mieux` (mejor)', '`le mieux` (lo mejor)'],
          ],
        },
        examples: [
          ex('Ce gâteau est meilleur que l\'autre.', 'Este pastel es mejor que el otro.'),
          ex('Elle chante mieux que moi.', 'Ella canta mejor que yo.'),
        ],
        tip: 'Nunca digas *plus bon*. Se dice ***meilleur***.',
      },
      {
        title: 'El superlativo',
        body: '*le / la / les* + **plus** o **moins** + adjetivo. El complemento va con **de**: *la ville la plus belle **du** monde*.',
        points: [
          'Si el adjetivo va detrás del sustantivo, el artículo se repite: *le restaurant **le plus** cher*.',
          'Si va delante (BAGS), solo un artículo: ***la plus** belle ville*.',
        ],
        examples: [
          ex('Paris est la ville la plus visitée du monde.', 'París es la ciudad más visitada del mundo.'),
          ex("C'est le meilleur film de l'année.", 'Es la mejor película del año.'),
          ex("C'est l'hôtel le moins cher.", 'Es el hotel más barato (el menos caro).'),
        ],
      },
    ],
    vocab: vocab(`
      plus | más | Plus grand que moi.
      moins | menos | Moins cher que l'autre.
      aussi | tan | Aussi beau que toi.
      autant | tanto | Autant de travail.
      meilleur | mejor (adjetivo) | Le meilleur restaurant.
      mieux | mejor (adverbio) | Il parle mieux.
      pire | peor | C'est pire!
      cher | caro | C'est trop cher.
      rapide | rápido | Le train est plus rapide.
      lent | lento | Le bus est lent.
      fort | fuerte | Il est très fort.
      intelligent | inteligente | Elle est intelligente.
      le monde | el mundo | Le plus grand du monde.
      ancien | antiguo | Une ville ancienne.
    `),
    practice: [
      mc('Le train est ___ rapide que le bus.', ['plus', 'plus de', 'le plus', 'meilleur']),
      mc('Ce restaurant est ___ que l\'autre. (mejor)', ['meilleur', 'mieux', 'plus bon', 'bon']),
      mc('Elle danse ___ que moi. (mejor)', ['mieux', 'meilleur', 'meilleure', 'plus bien']),
      fill('Il est aussi grand ___ son père.', 'que'),
      fill("J'ai plus ___ livres que toi.", 'de'),
      fill('Tu es plus fort que ___ . (yo)', 'moi'),
      fill("C'est la ville la plus belle ___ monde.", 'du'),
      match([
        ['cher', 'caro'],
        ['rapide', 'rápido'],
        ['lent', 'lento'],
        ['pire', 'peor'],
      ]),
      order('Elle chante mieux que moi.', 'Ella canta mejor que yo.'),
      listen("C'est le meilleur film de l'année."),
    ],
    exam: [
      mc('Ma sœur est ___ âgée que moi. (menos)', ['moins', 'moins de', 'aussi', 'plus']),
      mc('Tengo tanto trabajo como tú =', ["J'ai autant de travail que toi.", "J'ai aussi travail que toi.", "J'ai autant travail que toi.", "J'ai aussi de travail que toi."]),
      mc("C'est l'hôtel ___ cher. (el más)", ['le plus', 'plus', 'la plus', 'le meilleur']),
      mc('¿Cuál es incorrecto?', ['plus bon', 'meilleur', 'mieux', 'moins bon']),
      fill('Elle est ___ meilleure élève de la classe.', 'la'),
      fill('Il parle ___ que moi. (mejor)', 'mieux'),
      fill('Ils sont plus riches que ___ . (nosotros)', 'nous'),
      fill('Paris est plus grand ___ Lyon.', 'que'),
      fill('Ce film est ___ que le livre. (peor)', 'pire'),
      order('Le train est plus rapide que le bus.', 'El tren es más rápido que el autobús.'),
      match([
        ['meilleur', 'mejor (adjetivo)'],
        ['mieux', 'mejor (adverbio)'],
        ['autant', 'tanto'],
        ['aussi', 'tan'],
      ]),
      listen('Paris est la plus belle ville du monde.'),
    ],
  },
  {
    id: 'fr-a2-shopping',
    level: 'A2',
    title: 'Les courses, les vêtements et les démonstratifs',
    titleEs: 'De compras: la ropa, las tallas y los demostrativos (ce, cette)',
    category: 'vocabulary',
    summary: 'Ropa, tallas, precios, ce / cet / cette / ces, celui-ci y frases en la tienda',
    goal: 'Comprar ropa y otras cosas en una tienda y señalar lo que quieres.',
    keywords: ['compras', 'ropa', 'tienda', 'tallas', 'precio', 'demostrativos', 'este', 'ese', 'probador'],
    lesson: [
      {
        title: 'Los demostrativos',
        table: {
          head: ['', 'Singular', 'Plural'],
          rows: [
            ['masculino', '`ce` pull', '`ces` pulls'],
            ['masculino + vocal o h', '`cet` anorak, `cet` homme', '`ces` hommes'],
            ['femenino', '`cette` robe', '`ces` robes'],
          ],
        },
        body: 'Para distinguir "este" de "ese / aquel" se añade *-ci* o *-là*: *ce pull-**ci*** (este) / *ce pull-**là*** (aquel). Para no repetir el sustantivo: ***celui-ci*** (este), ***celle-là*** (aquella), ***ceux-ci***, ***celles-là***.',
        examples: [
          ex('Je préfère cette veste.', 'Prefiero esta chaqueta.'),
          ex('Quelle robe? — Celle-ci ou celle-là?', '¿Qué vestido? ¿Este o aquel?'),
        ],
      },
      {
        title: 'La ropa',
        points: [
          '*le pantalon* (el pantalón, ¡en singular!), *le jean*, *la jupe* (la falda), *la robe* (el vestido), *la chemise* (la camisa).',
          '*le tee-shirt*, *le pull* (el suéter), *la veste* (la chaqueta), *le manteau* (el abrigo).',
          '*les chaussures* (los zapatos), *les baskets* (los tenis), *le chapeau* (el sombrero), *le sac* (la bolsa).',
          'Verbos: *porter* (llevar puesto), *essayer* (probarse), *mettre* (ponerse).',
        ],
      },
      {
        title: 'En la tienda',
        examples: [
          ex('Je peux vous aider? — Non merci, je regarde.', '¿Le ayudo? No, gracias, solo estoy viendo.'),
          ex('Je peux essayer ce pantalon?', '¿Puedo probarme este pantalón?'),
          ex('Vous faites quelle taille? — Je fais du 38.', '¿Qué talla usa? Uso la 38.'),
          ex("C'est trop grand. Vous l'avez en plus petit?", 'Es muy grande. ¿Lo tiene más pequeño?'),
          ex('Ça coûte combien? / Ça fait combien?', '¿Cuánto cuesta? / ¿Cuánto es?'),
          ex('Je paie par carte.', 'Pago con tarjeta.'),
        ],
        tip: '*La taille* es la talla de ropa; para zapatos se dice *la pointure*: *Quelle est votre pointure?*',
      },
    ],
    vocab: vocab(`
      le magasin | la tienda | Le magasin ouvre à dix heures.
      les vêtements | la ropa | J'achète des vêtements.
      le pantalon | el pantalón | Un pantalon noir.
      la jupe | la falda | Une jupe courte.
      la robe | el vestido | Une belle robe.
      la chemise | la camisa | Une chemise blanche.
      le pull | el suéter | Un pull chaud.
      la veste | la chaqueta | Cette veste est jolie.
      le manteau | el abrigo | Un manteau d'hiver.
      les chaussures | los zapatos | Des chaussures neuves.
      la taille | la talla | Quelle taille?
      essayer | probarse | Je peux essayer?
      porter | llevar puesto | Elle porte une robe.
      la cabine d'essayage | el probador | La cabine est là.
      payer | pagar | Je paie en espèces.
      la carte | la tarjeta | Par carte, s'il vous plaît.
      les soldes | las rebajas | C'est les soldes!
    `),
    practice: [
      mc('Je voudrais ___ robe.', ['cette', 'ce', 'cet', 'ces']),
      mc('J\'aime ___ anorak.', ['cet', 'ce', 'cette', 'ces']),
      mc('Quelle veste? — ___ -ci.', ['Celle', 'Celui', 'Cette', 'Ceux']),
      mc('Para zapatos, la talla es…', ['la pointure', 'la taille', 'la mesure', 'le numéro']),
      fill('Je peux ___ ce pull? (probarme)', 'essayer'),
      fill('___ chaussures sont trop petites. (estos)', 'Ces'),
      fill('Ça ___ combien? (cuesta)', 'coûte'),
      match([
        ['la jupe', 'la falda'],
        ['la robe', 'el vestido'],
        ['le manteau', 'el abrigo'],
        ['la chemise', 'la camisa'],
      ]),
      order('Je peux essayer ce pantalon?', '¿Puedo probarme este pantalón?'),
      listen('Je paie par carte.'),
    ],
    exam: [
      mc('___ homme est mon oncle.', ['Cet', 'Ce', 'Cette', 'Ces']),
      mc('Quel pull? — ___ -là.', ['Celui', 'Celle', 'Ce', 'Ceux']),
      mc('Solo estoy viendo =', ['Je regarde.', 'Je vois seulement.', 'Je cherche rien.', 'Je regarde seulement les.']),
      mc('*le pantalon* va…', ['en singular', 'siempre en plural', 'con artículo femenino', 'sin artículo']),
      fill('Vous faites quelle ___? (talla de ropa)', 'taille'),
      fill("C'est trop grand. Vous l'avez en plus ___?", 'petit'),
      fill('Elle ___ une robe rouge. (lleva puesto)', 'porte'),
      fill('Ces chaussures-ci ou ___ -là? (aquellas)', 'celles'),
      fill('En janvier, il y a les ___. (rebajas)', 'soldes'),
      order('Vous faites quelle taille?', '¿Qué talla usa?'),
      match([
        ['payer', 'pagar'],
        ['le magasin', 'la tienda'],
        ['les vêtements', 'la ropa'],
        ['la veste', 'la chaqueta'],
      ]),
      listen('Ça fait combien?'),
    ],
  },
  {
    id: 'fr-a2-voyage',
    level: 'A2',
    title: 'Voyager: transports et hôtel',
    titleEs: 'De viaje: transportes, la estación, el aeropuerto y el hotel',
    category: 'skills',
    summary: 'Medios de transporte (en / à), comprar un billete, reservar y quejarse en el hotel',
    goal: 'Moverte por un país francófono: comprar billetes, preguntar el camino y hospedarte.',
    keywords: ['viaje', 'viajar', 'transporte', 'hotel', 'billete', 'boleto', 'tren', 'avión', 'reserva', 'direcciones'],
    lesson: [
      {
        title: 'Los transportes: en o à',
        body: 'Si vas **dentro** del vehículo: **en**. Si vas **encima** o con tu cuerpo: **à**.',
        table: {
          head: ['en', 'à'],
          rows: [
            ['en voiture, en bus, en taxi', 'à pied (a pie)'],
            ['en train, en métro, en avion', 'à vélo, à moto'],
            ['en bateau', 'à cheval'],
          ],
        },
      },
      {
        title: 'En la estación y el aeropuerto',
        examples: [
          ex('Un aller simple pour Lyon, s\'il vous plaît.', 'Un boleto sencillo a Lyon, por favor.'),
          ex('Un aller-retour en deuxième classe.', 'Un boleto de ida y vuelta en segunda clase.'),
          ex('Le train part de quel quai?', '¿De qué andén sale el tren?'),
          ex('Le vol est en retard.', 'El vuelo está retrasado.'),
          ex("Où est la porte d'embarquement?", '¿Dónde está la puerta de embarque?'),
        ],
        points: [
          '*le billet* (el boleto), *le quai* (el andén), *la voie* (la vía), *le vol* (el vuelo), *les bagages* (el equipaje).',
          'En Francia hay que **composter** (validar) algunos billetes de tren antes de subir.',
        ],
      },
      {
        title: 'En el hotel',
        examples: [
          ex("J'ai réservé une chambre au nom de García.", 'Reservé una habitación a nombre de García.'),
          ex('Une chambre double pour trois nuits.', 'Una habitación doble para tres noches.'),
          ex('Le petit-déjeuner est compris?', '¿El desayuno está incluido?'),
          ex('La climatisation ne marche pas.', 'El aire acondicionado no funciona.'),
          ex('À quelle heure faut-il libérer la chambre?', '¿A qué hora hay que dejar la habitación?'),
        ],
      },
      {
        title: 'Preguntar el camino',
        points: [
          '*Excusez-moi, pour aller à la gare, s\'il vous plaît?* (Disculpe, ¿para ir a la estación?)',
          '*Allez tout droit* (siga derecho), *tournez à gauche / à droite* (gire a la izquierda / derecha), *prenez la deuxième rue* (tome la segunda calle).',
          '*C\'est loin?* — *Non, c\'est à cinq minutes à pied.*',
        ],
      },
    ],
    vocab: vocab(`
      le voyage | el viaje | Bon voyage!
      le billet | el boleto | J'ai acheté les billets.
      l'aller simple | el boleto sencillo | Un aller simple, s'il vous plaît.
      l'aller-retour | ida y vuelta | Un aller-retour pour Paris.
      le quai | el andén | Le train part du quai 3.
      le vol | el vuelo | Le vol est annulé.
      les bagages | el equipaje | Où sont mes bagages?
      la valise | la maleta | Ma valise est lourde.
      en retard | retrasado | Le train est en retard.
      à l'heure | a tiempo | Le vol est à l'heure.
      réserver | reservar | J'ai réservé une chambre.
      la clé | la llave | Voici votre clé.
      compris | incluido | Le petit-déjeuner est compris.
      marcher | funcionar / caminar | La douche ne marche pas.
      tout droit | todo derecho | Allez tout droit.
      tourner | girar | Tournez à gauche.
      à pied | a pie | On y va à pied.
    `),
    practice: [
      mc('Je vais au travail ___ bus.', ['en', 'à', 'au', 'par']),
      mc('On y va ___ pied.', ['à', 'en', 'par', 'au']),
      mc('Boleto de ida y vuelta =', ['un aller-retour', 'un aller simple', 'un billet double', 'un retour simple']),
      fill('Le train part de quel ___? (andén)', 'quai'),
      fill('Le vol est en ___. (retrasado)', 'retard'),
      fill('Le petit-déjeuner est ___? (incluido)', 'compris'),
      fill('Tournez à ___. (izquierda)', 'gauche'),
      match([
        ['la valise', 'la maleta'],
        ['le vol', 'el vuelo'],
        ['la clé', 'la llave'],
        ['le billet', 'el boleto'],
      ]),
      order("J'ai réservé une chambre double.", 'Reservé una habitación doble.'),
      listen('Allez tout droit, puis tournez à droite.'),
    ],
    exam: [
      mc('Elle voyage ___ avion.', ['en', 'à', 'par', 'dans']),
      mc('Il va à l\'école ___ vélo.', ['à', 'en', 'au', 'sur']),
      mc('El aire acondicionado no funciona =', ['La climatisation ne marche pas.', 'La climatisation ne va pas.', "La climatisation n'est pas marche.", 'La climatisation ne court pas.']),
      mc('¿Qué significa *Le vol est à l\'heure*?', ['El vuelo llega a tiempo.', 'El vuelo sale en una hora.', 'El vuelo dura una hora.', 'El vuelo está retrasado una hora.']),
      fill('Un aller ___ pour Nice. (sencillo)', 'simple'),
      fill('Ma ___ est très lourde. (maleta)', 'valise'),
      fill('Allez tout ___. (derecho)', 'droit'),
      fill("C'est à dix minutes à ___. (a pie)", 'pied'),
      fill("J'ai ___ une chambre pour deux nuits. (reservado)", 'réservé'),
      order('Où est la porte d\'embarquement?', '¿Dónde está la puerta de embarque?'),
      match([
        ['les bagages', 'el equipaje'],
        ['en retard', 'retrasado'],
        ['tourner', 'girar'],
        ['réserver', 'reservar'],
      ]),
      listen('Un aller-retour pour Paris, s\'il vous plaît.'),
    ],
  },
];
