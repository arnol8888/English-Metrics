import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part1: Unit[] = [
  {
    id: 'fr-a1-bonjour',
    level: 'A1',
    title: 'Bonjour ! Saluer et se présenter',
    titleEs: 'Saludos, presentaciones, tu y vous',
    category: 'skills',
    summary: 'Saludar, despedirse, presentarse y elegir entre tu y vous',
    goal: 'Saludar, decir tu nombre, preguntar cómo está alguien y saber cuándo tratar de tú o de usted.',
    keywords: ['saludar', 'hola', 'adiós', 'presentarse', 'tutear'],
    lesson: [
      {
        title: 'Saludar y despedirse',
        body: 'El saludo más útil es *Bonjour*: sirve todo el día y con cualquier persona. Por la tarde-noche se dice *Bonsoir*. *Salut* es informal: solo con amigos y familia, y sirve para saludar y para despedirse.',
        table: {
          head: ['Momento', 'Francés', 'Registro'],
          rows: [
            ['Durante el día', '`Bonjour`', 'neutro, siempre correcto'],
            ['Desde las 18:00 más o menos', '`Bonsoir`', 'neutro'],
            ['Con amigos', '`Salut`', 'informal'],
            ['Al irte', '`Au revoir`', 'neutro'],
            ['Hasta luego / hasta pronto', '`À plus tard` / `À bientôt`', 'neutro'],
            ['Al irte a dormir', '`Bonne nuit`', 'despedida'],
          ],
        },
        tip: 'En Francia es de mala educación entrar a una tienda sin decir *Bonjour*. ¡Dilo siempre al entrar!',
      },
      {
        title: 'Presentarte',
        body: 'Para decir tu nombre usa *Je m\'appelle…* (literalmente "me llamo") o *Je suis…* ("soy"). Para preguntar el nombre: *Comment tu t\'appelles?* (informal) o *Comment vous appelez-vous?* (formal).',
        examples: [
          ex("Bonjour! Je m'appelle Lucas.", '¡Hola! Me llamo Lucas.'),
          ex("Comment tu t'appelles?", '¿Cómo te llamas?'),
          ex('Je suis Marie.', 'Soy Marie.'),
          ex('Enchanté.', 'Mucho gusto (lo dice un hombre).'),
          ex('Enchantée.', 'Mucho gusto (lo dice una mujer).'),
          ex('Ça va? Oui, ça va bien, merci.', '¿Qué tal? Sí, bien, gracias.'),
        ],
      },
      {
        title: 'Tu o vous',
        body: 'El francés tiene dos formas de decir "tú": **tu** (informal) y **vous** (formal, como "usted"). *Vous* también es el plural: "ustedes" o "vosotros".',
        points: [
          'Usa **tu** con amigos, familia, niños y compañeros de tu edad.',
          'Usa **vous** con desconocidos, en tiendas, con tu jefe, con personas mayores.',
          'Si dudas, usa **vous**. La otra persona te dirá *On peut se tutoyer* ("podemos tutearnos").',
          'Informal: *Ça va?* / *Et toi?* Formal: *Comment allez-vous?* / *Et vous?*',
        ],
        tip: 'Ojo: *Enchanté* lleva una **e** más cuando lo dice una mujer: *Enchantée*. Se pronuncia igual.',
      },
    ],
    vocab: vocab(`
      bonjour | buenos días / hola | Bonjour, madame!
      bonsoir | buenas tardes / buenas noches (al llegar) | Bonsoir, monsieur.
      salut | hola / adiós (informal) | Salut, Paul!
      au revoir | adiós | Au revoir et merci!
      à bientôt | hasta pronto | À bientôt, Julie!
      bonne nuit | buenas noches (al dormir) | Bonne nuit, les enfants.
      merci | gracias | Merci beaucoup!
      s'il vous plaît | por favor (formal) | Un café, s'il vous plaît.
      s'il te plaît | por favor (informal) | Aide-moi, s'il te plaît.
      pardon | perdón | Pardon, monsieur.
      excusez-moi | disculpe | Excusez-moi, où est la gare?
      enchanté | mucho gusto | Enchanté, je suis Hugo.
      madame | señora | Bonjour, madame.
      monsieur | señor | Merci, monsieur.
      oui | sí | Oui, ça va.
      non | no | Non, merci.
    `),
    practice: [
      mc('Son las 10 de la mañana y entras a una panadería. Dices:', ['Bonjour!', 'Bonsoir!', 'Bonne nuit!', 'Salut!']),
      mc('¿Cómo preguntas el nombre a un amigo?', ["Comment tu t'appelles?", 'Comment allez-vous?', 'Ça va?', 'Au revoir!']),
      mc('Una mujer dice "mucho gusto". Escribe…', ['Enchantée', 'Enchanté', 'Enchantés', 'Enchanter']),
      fill("Bonjour! Je m'___ Sophie.", 'appelle'),
      fill('Ça ___? Oui, très bien!', 'va'),
      fill('Un café, s\'il vous ___.', 'plaît', 'Fórmula fija: *s\'il vous plaît*.'),
      match([
        ['Bonjour', 'Hola / Buenos días'],
        ['Au revoir', 'Adiós'],
        ['Merci', 'Gracias'],
        ['Pardon', 'Perdón'],
        ['Oui', 'Sí'],
      ]),
      order("Comment tu t'appelles?", '¿Cómo te llamas?'),
      mc('Hablas con el director de la escuela por primera vez. Usas…', ['vous', 'tu', 'toi', 'salut']),
      listen('Bonjour, je suis Marie.'),
    ],
    exam: [
      mc('Son las 9 de la noche y llegas a una cena. Dices:', ['Bonsoir!', 'Bonjour!', 'Bonne nuit!', 'Au revoir!']),
      mc('Te vas a dormir. Le dices a tu familia:', ['Bonne nuit!', 'Bonsoir!', 'Bonjour!', 'Salut!']),
      mc('¿Cuál es el saludo más **informal**?', ['Salut', 'Bonjour', 'Bonsoir', 'Enchanté']),
      mc('— Comment allez-vous? — …', ['Très bien, merci. Et vous?', "Je m'appelle Marc.", 'Au revoir.', 'Enchantée, Marc.']),
      fill('Comment vous ___-vous? (¿Cómo se llama usted?)', 'appelez'),
      fill('Merci ___! (muchas gracias)', 'beaucoup'),
      fill('À ___! (hasta pronto)', 'bientôt'),
      fill('___-moi, où est la gare? (Disculpe)', 'Excusez'),
      order("Je m'appelle Thomas.", 'Me llamo Thomas.'),
      match([
        ['À bientôt', 'Hasta pronto'],
        ["S'il vous plaît", 'Por favor'],
        ['Excusez-moi', 'Disculpe'],
        ['Enchanté', 'Mucho gusto'],
      ]),
      mc('¿Con quién usas **tu**?', ['Con un amigo de tu edad', 'Con un policía', 'Con tu jefe', 'Con una vendedora']),
      listen('Ça va bien, merci.'),
    ],
  },
  {
    id: 'fr-a1-sons',
    level: 'A1',
    title: "L'alphabet et les sons du français",
    titleEs: 'El abecedario y los sonidos del francés',
    category: 'skills',
    summary: 'Letras, acentos, vocales nasales, letras mudas y el enlace',
    goal: 'Deletrear, reconocer los acentos y pronunciar los sonidos que no existen en español.',
    keywords: ['pronunciación', 'pronunciar', 'acentos', 'abecedario', 'alfabeto', 'liaison', 'enlace'],
    lesson: [
      {
        title: "L'alphabet",
        body: 'Las letras se llaman casi como en español, pero cambian algunas: **e** suena como una "e" muy cerrada, casi "ö"; **g** se dice "zhe"; **j** se dice "zhi"; **r** se pronuncia en la garganta; **u** se dice con los labios de "u" pero diciendo "i".',
        points: [
          'Para pedir que deletreen: *Comment ça s\'écrit?* (¿Cómo se escribe?)',
          'Para letras dobles se dice *deux*: *Anne* = A, deux N, E.',
          'La **@** se dice *arobase* y el punto **.** se dice *point*.',
        ],
      },
      {
        title: 'Los acentos',
        body: 'En francés los acentos **no marcan la sílaba fuerte**: cambian el sonido de la vocal o distinguen palabras.',
        table: {
          head: ['Acento', 'Ejemplo', 'Qué hace'],
          rows: [
            ['agudo ´ (solo en la e)', '`café`, `été`', 'é = e cerrada'],
            ['grave ` ', '`mère`, `là`, `où`', 'è = e abierta; en à y où distingue palabras'],
            ['circunflejo ^', '`forêt`, `hôtel`', 'a menudo marca una s antigua (forêt ≈ "floresta")'],
            ['diéresis ¨', '`Noël`', 'se pronuncian las dos vocales'],
            ['cedilla ¸', '`ça`, `français`', 'la c suena como s'],
          ],
        },
      },
      {
        title: 'Sonidos nuevos para un hispanohablante',
        points: [
          '**u** (*tu, rue*): pon los labios para decir "u" y di "i". Distinto de **ou** (*vous, rouge*), que es nuestra "u".',
          '**eu** (*deux, bleu*): labios redondos diciendo "e".',
          '**Vocales nasales**: *an/en* (*enfant*), *on* (*bonjour*), *in/ain/un* (*vin, pain*). El aire sale por la nariz y **no** se pronuncia la n.',
          '**oi** se dice "ua": *moi, trois*. **ai** se dice "e": *j\'ai, lait*. **au/eau** se dice "o": *beau, chaud*.',
          '**ch** suena "sh": *chat*. **j** y la **g** ante e/i suenan "zh", como una "sh" con voz: *je, rouge*.',
        ],
      },
      {
        title: 'Letras mudas y enlace (liaison)',
        body: 'Muchas consonantes finales **no se pronuncian**: *Paris* ("pari"), *petit* ("peti"), *ils parlent* ("il parl"). La **e** final tampoco suena: *table* ("tabl"). Pero si la palabra siguiente empieza por vocal, a veces la consonante se une a ella: es la **liaison**.',
        examples: [
          ex('les enfants', 'los niños (se dice "le-zanfan")'),
          ex('vous avez', 'usted tiene (se dice "vu-zave")'),
          ex('un ami', 'un amigo (se dice "e-nami")'),
          ex('ils parlent', 'ellos hablan (la terminación -ent no suena)'),
        ],
        tip: 'La terminación **-ent** de los verbos (*ils parlent*) es muda, pero en otras palabras sí suena: *le vent*, *souvent*.',
      },
    ],
    vocab: vocab(`
      la lettre | la letra | Comment s'écrit cette lettre?
      l'accent | el acento | Il y a un accent sur le e.
      épeler | deletrear | Vous pouvez épeler votre nom?
      la voyelle | la vocal | A, E, I, O, U sont des voyelles.
      le son | el sonido | Le son u est difficile.
      répéter | repetir | Répétez, s'il vous plaît.
      le café | el café | Un café, s'il vous plaît.
      le chat | el gato | Le chat est noir.
      la rue | la calle | J'habite rue Victor Hugo.
      rouge | rojo | Une voiture rouge.
      deux | dos | J'ai deux chats.
      le pain | el pan | Le pain est chaud.
      l'enfant | el niño / la niña | L'enfant joue.
      trois | tres | Trois croissants, s'il vous plaît.
    `),
    practice: [
      mc('En **ou** (*vous*), el sonido es como la… española', ['u', 'i', 'o', 'ü']),
      mc('¿Cómo suena **oi** en *moi*?', ['ua', 'oi', 'o', 'ui']),
      mc('¿Cómo suena **ch** en *chat*?', ['sh, como en "show"', 'ch, como en "chico"', 'k, como en "casa"', 'y, como en "yo"']),
      mc('En *Paris*, la **s** final…', ['no se pronuncia', 'suena como s', 'suena como z', 'suena como sh']),
      fill('Comment ça s\'___? (¿Cómo se escribe?)', 'écrit'),
      fill('La letra ç se llama c ___ (cedilla).', ['cédille', 'cedille']),
      match([
        ['au', 'suena "o"'],
        ['ai', 'suena "e"'],
        ['oi', 'suena "ua"'],
        ['ou', 'suena "u"'],
      ]),
      mc('¿En qué palabra hay una vocal **nasal**?', ['bonjour', 'café', 'rue', 'lettre']),
      order('Répétez, s\'il vous plaît.', 'Repita, por favor.'),
      listen('Le chat est rouge.'),
    ],
    exam: [
      mc('¿Qué marca el acento agudo en *café*?', ['El sonido de la e', 'La sílaba más fuerte', 'Que es plural', 'Que es femenino']),
      mc('En *ils parlent*, la terminación **-ent**…', ['no se pronuncia', 'suena "ent"', 'suena "an"', 'suena "e"']),
      mc('¿Cómo se dice *les enfants*?', ['le-zanfan', 'les-enfants', 'le-enfan', 'les-anfan']),
      mc('La **u** francesa (*tu*) se hace…', ['con labios de "u" diciendo "i"', 'igual que la u española', 'como "ou"', 'como "eu"']),
      mc('¿Qué palabra lleva **cedilla**?', ['français', 'forêt', 'Noël', 'mère']),
      fill('Anne se deletrea: A, ___ N, E.', 'deux'),
      fill('Le ___ est chaud. (el pan)', 'pain'),
      fill('J\'ai ___ chats. (dos)', 'deux'),
      match([
        ['é', 'acento agudo'],
        ['è', 'acento grave'],
        ['ê', 'acento circunflejo'],
        ['ë', 'diéresis'],
      ]),
      order('J\'habite dans cette rue.', 'Vivo en esta calle.'),
      mc('¿Cómo suena **eau** en *beau*?', ['o', 'eau', 'eo', 'u']),
      listen('Trois croissants, s\'il vous plaît.'),
    ],
  },
  {
    id: 'fr-a1-nombres',
    level: 'A1',
    title: 'Les nombres, les jours et la date',
    titleEs: 'Números, días, meses y fechas',
    category: 'vocabulary',
    summary: 'Números del 0 al 100, la edad, el teléfono, los días y los meses',
    goal: 'Decir números, tu edad, tu teléfono y la fecha.',
    keywords: ['números', 'contar', 'edad', 'fecha', 'días', 'meses', 'calendario', 'cumpleaños'],
    lesson: [
      {
        title: 'Del 0 al 20',
        body: '0 *zéro*, 1 *un*, 2 *deux*, 3 *trois*, 4 *quatre*, 5 *cinq*, 6 *six*, 7 *sept*, 8 *huit*, 9 *neuf*, 10 *dix*, 11 *onze*, 12 *douze*, 13 *treize*, 14 *quatorze*, 15 *quinze*, 16 *seize*, 17 *dix-sept*, 18 *dix-huit*, 19 *dix-neuf*, 20 *vingt*.',
        tip: 'En *vingt* (20) no suena ni la g ni la t: se dice "vẽ". En *sept* (7) no suena la p.',
      },
      {
        title: 'Del 20 al 100: la parte famosa',
        points: [
          '30 *trente*, 40 *quarante*, 50 *cinquante*, 60 *soixante*.',
          'El 21, 31, 41, 51, 61 llevan *et*: *vingt et un*, *trente et un*. Los demás llevan guion: *vingt-deux*.',
          '70 = 60 + 10: *soixante-dix*. 71 *soixante et onze*, 75 *soixante-quinze*.',
          '80 = 4 × 20: *quatre-vingts*. 81 *quatre-vingt-un* (sin *et* y sin s).',
          '90 = 4 × 20 + 10: *quatre-vingt-dix*. 99 *quatre-vingt-dix-neuf*. 100 *cent*.',
        ],
        tip: 'En Bélgica y Suiza dicen *septante* (70) y *nonante* (90); en Suiza también *huitante* (80).',
      },
      {
        title: 'La edad y el teléfono',
        body: 'La edad se dice con el verbo **avoir** (tener) y la palabra **ans**: *J\'ai vingt ans* (tengo 20 años). Los teléfonos franceses se dicen **de dos en dos**: 06 12 45 78 90 = *zéro six, douze, quarante-cinq, soixante-dix-huit, quatre-vingt-dix*.',
        examples: [
          ex('Tu as quel âge? J\'ai seize ans.', '¿Cuántos años tienes? Tengo dieciséis.'),
          ex('Mon numéro, c\'est le zéro six, douze, trente.', 'Mi número es el cero seis, doce, treinta.'),
        ],
      },
      {
        title: 'Días, meses y fecha',
        body: 'En francés los días y los meses se escriben **con minúscula**. La fecha lleva el artículo **le** y el número normal, salvo el día 1: *le premier*.',
        table: {
          head: ['Días', 'Meses'],
          rows: [
            ['lundi (lunes)', 'janvier, février, mars'],
            ['mardi (martes)', 'avril, mai, juin'],
            ['mercredi (miércoles)', 'juillet, août, septembre'],
            ['jeudi (jueves)', 'octobre, novembre, décembre'],
            ['vendredi (viernes)', ''],
            ['samedi (sábado) · dimanche (domingo)', ''],
          ],
        },
        examples: [
          ex("Aujourd'hui, c'est le quatorze juillet.", 'Hoy es el catorce de julio.'),
          ex('Mon anniversaire, c\'est le premier mai.', 'Mi cumpleaños es el primero de mayo.'),
          ex('Je travaille le lundi.', 'Trabajo los lunes.'),
        ],
      },
    ],
    vocab: vocab(`
      un | uno | J'ai un frère.
      deux | dos | Deux cafés, s'il vous plaît.
      dix | diez | Il est dix heures.
      vingt | veinte | J'ai vingt ans.
      trente | treinta | Le mois a trente jours.
      cinquante | cincuenta | Cinquante euros.
      soixante-dix | setenta | Il a soixante-dix ans.
      quatre-vingts | ochenta | Quatre-vingts personnes.
      cent | cien | Cent pour cent.
      l'âge | la edad | Quel âge as-tu?
      le jour | el día | Une semaine a sept jours.
      la semaine | la semana | La semaine prochaine.
      le mois | el mes | Le mois de juin.
      l'année | el año | Bonne année!
      lundi | lunes | Lundi, je travaille.
      dimanche | domingo | Le dimanche, je dors.
      aujourd'hui | hoy | Aujourd'hui, il fait beau.
      l'anniversaire | el cumpleaños | Joyeux anniversaire!
    `),
    practice: [
      mc('¿Cómo se dice **70**?', ['soixante-dix', 'septante-dix', 'sept-dix', 'soixante-sept']),
      mc('¿Cómo se dice **80**?', ['quatre-vingts', 'huit-dix', 'huitante-dix', 'quatre-dix']),
      mc('Para decir tu edad usas el verbo…', ['avoir: J\'ai 20 ans', 'être: Je suis 20 ans', 'faire: Je fais 20 ans', 'aller: Je vais 20 ans']),
      fill('J\'ai vingt ___. (tengo veinte años)', 'ans'),
      fill('Mon anniversaire, c\'est le ___ mai. (el 1 de mayo)', 'premier'),
      fill('21 = vingt ___ un', 'et'),
      match([
        ['lundi', 'lunes'],
        ['mercredi', 'miércoles'],
        ['vendredi', 'viernes'],
        ['dimanche', 'domingo'],
      ]),
      order('Aujourd\'hui, c\'est lundi.', 'Hoy es lunes.'),
      mc('En francés los meses se escriben…', ['con minúscula', 'con mayúscula', 'siempre abreviados', 'con artículo plural']),
      listen('J\'ai trente-deux ans.'),
    ],
    exam: [
      mc('¿Cuánto es **quatre-vingt-dix**?', ['90', '80', '94', '70']),
      mc('¿Cuánto es **soixante-quinze**?', ['75', '65', '60', '15']),
      mc('¿Cómo se dice **91**?', ['quatre-vingt-onze', 'quatre-vingt-dix-un', 'nonante-et-un', 'quatre-vingt et onze']),
      mc('¿Cuál es la fecha correcta?', ['le 3 mars', 'le trois de mars', 'la 3 mars', 'Le 3 Mars']),
      fill('Tu as quel ___? (¿Cuántos años tienes?)', 'âge'),
      fill('Il y a sept ___ dans une semaine. (días)', 'jours'),
      fill('Douze mois = une ___. (un año)', ['année', 'an']),
      fill('Le samedi et le ___, je ne travaille pas.', 'dimanche'),
      order('Mon anniversaire, c\'est le dix juin.', 'Mi cumpleaños es el diez de junio.'),
      match([
        ['janvier', 'enero'],
        ['avril', 'abril'],
        ['juillet', 'julio'],
        ['août', 'agosto'],
      ]),
      mc('Los teléfonos franceses se dicen…', ['de dos en dos cifras', 'cifra por cifra', 'de tres en tres', 'como un número entero']),
      listen('Aujourd\'hui, c\'est le premier mai.'),
    ],
  },
  {
    id: 'fr-a1-etre-avoir',
    level: 'A1',
    title: 'Les pronoms et les verbes être et avoir',
    titleEs: 'Los pronombres sujeto y los verbos être (ser/estar) y avoir (tener)',
    category: 'grammar',
    summary: 'je, tu, il, elle, on, nous, vous, ils, elles; être y avoir en presente',
    goal: 'Decir quién eres, de dónde eres, cómo estás y qué tienes.',
    keywords: ['ser', 'estar', 'tener', 'pronombres', 'nacionalidad'],
    lesson: [
      {
        title: 'Los pronombres sujeto',
        body: 'En francés el pronombre sujeto es **obligatorio**: no se puede decir solo "suis", hay que decir *je suis*. El verbo casi nunca basta para saber quién habla.',
        table: {
          head: ['Francés', 'Español', 'Nota'],
          rows: [
            ['`je` (`j\'` ante vocal)', 'yo', '*j\'ai*, *j\'habite*'],
            ['`tu`', 'tú', 'informal'],
            ['`il` / `elle`', 'él / ella', 'también para cosas: *la table → elle*'],
            ['`on`', 'nosotros (informal), uno, la gente', 'verbo en 3.ª persona: *on est*'],
            ['`nous`', 'nosotros', ''],
            ['`vous`', 'ustedes / usted / vosotros', 'formal o plural'],
            ['`ils` / `elles`', 'ellos / ellas', '*ils* si hay al menos un masculino'],
          ],
        },
        tip: 'En la conversación diaria, los franceses dicen casi siempre **on** en vez de *nous*: *On va au cinéma?* (¿Vamos al cine?).',
      },
      {
        title: 'Être = ser y estar',
        body: '*Être* sirve para "ser" y para "estar". Es irregular: apréndelo de memoria.',
        table: {
          head: ['être', '', 'avoir', ''],
          rows: [
            ['je suis', 'soy / estoy', "j'ai", 'tengo'],
            ['tu es', 'eres / estás', 'tu as', 'tienes'],
            ['il / elle / on est', 'es / está', 'il / elle / on a', 'tiene'],
            ['nous sommes', 'somos / estamos', 'nous avons', 'tenemos'],
            ['vous êtes', 'son / están', 'vous avez', 'tienen'],
            ['ils / elles sont', 'son / están', 'ils / elles ont', 'tienen'],
          ],
        },
        examples: [
          ex('Je suis mexicain.', 'Soy mexicano.'),
          ex('Elle est fatiguée.', 'Ella está cansada.'),
          ex('Nous sommes à Paris.', 'Estamos en París.'),
          ex('Ils ont deux enfants.', 'Ellos tienen dos hijos.'),
        ],
      },
      {
        title: 'Avoir: más usos que "tener"',
        body: 'Algunas expresiones que en español van con "tener" también van con *avoir* en francés, pero ¡la edad también! Y algunas que en español van con "ser" o "estar" van con *avoir*.',
        points: [
          '*avoir … ans*: tener … años. **J\'ai 30 ans** (nunca *je suis 30*).',
          '*avoir faim / soif*: tener hambre / sed.',
          '*avoir chaud / froid*: tener calor / frío.',
          '*avoir peur*: tener miedo. *avoir raison*: tener razón.',
        ],
        tip: 'Cuidado con la liaison: *nous avons* se dice "nu-zavõ", *vous avez* "vu-zave", *ils ont* "il-zõ". ¡Y no confundas *ils ont* (tienen, con z) con *ils sont* (son, con s)!',
      },
    ],
    vocab: vocab(`
      être | ser / estar | Je suis content.
      avoir | tener | J'ai un chien.
      fatigué | cansado | Je suis fatigué.
      content | contento | Elle est contente.
      mexicain | mexicano | Il est mexicain.
      français | francés | Elle est française.
      espagnol | español | Nous sommes espagnols.
      le professeur | el profesor / la profesora | Elle est professeur.
      l'étudiant | el estudiante | Je suis étudiant.
      le chien | el perro | Ils ont un chien.
      la voiture | el coche / el carro | Tu as une voiture?
      avoir faim | tener hambre | J'ai faim!
      avoir soif | tener sed | Tu as soif?
      avoir froid | tener frío | Nous avons froid.
      avoir raison | tener razón | Tu as raison.
    `),
    practice: [
      mc('Je ___ étudiant.', ['suis', 'es', 'est', 'ai']),
      mc('Nous ___ une maison.', ['avons', 'sommes', 'avez', 'ont']),
      mc('¿Cómo dices "tengo 25 años"?', ["J'ai vingt-cinq ans.", 'Je suis vingt-cinq ans.', "J'ai vingt-cinq années.", 'Je suis vingt-cinq.']),
      fill('Vous ___ français? (¿Son ustedes franceses?)', 'êtes'),
      fill('Elles ___ deux chats. (tienen)', 'ont'),
      fill('Tu ___ fatigué? (¿Estás cansado?)', 'es'),
      fill('J\'ai ___. (tengo hambre)', 'faim'),
      match([
        ['je suis', 'yo soy'],
        ['tu as', 'tú tienes'],
        ['ils sont', 'ellos son'],
        ['nous avons', 'nosotros tenemos'],
      ]),
      order('Elle est professeur.', 'Ella es profesora.'),
      listen('Nous sommes contents.'),
    ],
    exam: [
      mc('Ils ___ mexicains.', ['sont', 'ont', 'est', 'êtes']),
      mc('Vous ___ une voiture?', ['avez', 'êtes', 'avons', 'ont']),
      mc('Tengo frío =', ["J'ai froid.", 'Je suis froid.', "J'ai frio.", 'Je suis froide.']),
      mc('¿Cuál dice "ellos tienen"?', ['ils ont', 'ils sont', 'ils est', 'ils a']),
      mc('En la conversación diaria, "nosotros" suele decirse…', ['on', 'nous', 'vous', 'ils']),
      fill('Elle ___ dix-huit ans. (tiene)', 'a'),
      fill('Nous ___ à Lyon. (estamos)', 'sommes'),
      fill('Tu ___ raison! (tienes)', 'as'),
      fill('Je ___ contente. (estoy)', 'suis'),
      order('Nous avons deux enfants.', 'Tenemos dos hijos.'),
      match([
        ['avoir soif', 'tener sed'],
        ['avoir peur', 'tener miedo'],
        ['avoir chaud', 'tener calor'],
        ['avoir raison', 'tener razón'],
      ]),
      listen('Tu as quel âge?'),
    ],
  },
  {
    id: 'fr-a1-articles',
    level: 'A1',
    title: 'Le, la, les, un, une, des',
    titleEs: 'Los artículos, el género y el plural',
    category: 'grammar',
    summary: 'Artículos definidos e indefinidos, masculino y femenino, plurales',
    goal: 'Usar el artículo correcto y formar el plural de los sustantivos.',
    keywords: ['artículo', 'masculino', 'femenino', 'plural', 'género'],
    lesson: [
      {
        title: 'Artículos definidos e indefinidos',
        table: {
          head: ['', 'Masculino', 'Femenino', 'Plural'],
          rows: [
            ['Definido (el, la, los, las)', '`le` livre', '`la` table', '`les` livres / tables'],
            ['Ante vocal o h muda', "`l'`ami", "`l'`école", '`les` amis'],
            ['Indefinido (un, una, unos)', '`un` livre', '`une` table', '`des` livres / tables'],
          ],
        },
        body: '**le** y **la** se convierten en **l\'** delante de vocal o de h muda: *l\'homme*, *l\'eau*. En plural, *les* y *des* valen para los dos géneros.',
        tip: 'En español a veces no hay artículo plural ("tengo libros"), pero en francés casi siempre hay que ponerlo: *J\'ai **des** livres.*',
      },
      {
        title: 'El género: no siempre como en español',
        body: 'Casi todas las palabras tienen el mismo género que en español, pero hay excepciones importantes. Apréndelas siempre con su artículo.',
        points: [
          'Masculinas en francés: *le lait* (la leche), *le nez* (la nariz), *le sel* (la sal), *le sang* (la sangre), *le lit* (la cama).',
          'Femeninas en francés: *la mer* (el mar), *la voiture* (el coche), *la dent* (el diente), *la fleur* (la flor), *l\'équipe* (el equipo).',
          'Palabras en **-age** suelen ser masculinas: *le fromage*, *le voyage*. En **-tion** son femeninas: *la station*.',
        ],
      },
      {
        title: 'El plural',
        body: 'Normalmente se añade **-s**, que **no se pronuncia**: *un livre → des livres*. Por eso, en la lengua hablada, el plural se oye sobre todo en el artículo: *le livre* ("lö") / *les livres* ("le").',
        points: [
          '**-eau, -eu** → **-x**: *un gâteau → des gâteaux*, *un jeu → des jeux*.',
          '**-al** → **-aux**: *un journal → des journaux*, *un animal → des animaux*.',
          'Las que terminan en **-s, -x, -z** no cambian: *un pays → des pays*, *le prix → les prix*.',
          'Irregular: *un œil → des yeux* (ojo → ojos).',
        ],
        examples: [
          ex('le garçon, les garçons', 'el chico, los chicos'),
          ex('une fille, des filles', 'una chica, unas chicas'),
          ex("l'oiseau, les oiseaux", 'el pájaro, los pájaros'),
        ],
      },
    ],
    vocab: vocab(`
      le livre | el libro | Le livre est sur la table.
      la table | la mesa | Une grande table.
      l'homme | el hombre | L'homme est grand.
      la femme | la mujer | La femme est française.
      le garçon | el chico | Le garçon joue.
      la fille | la chica / la hija | La fille chante.
      l'ami | el amigo | C'est mon ami.
      l'école | la escuela | L'école est fermée.
      le lait | la leche | Le lait est froid.
      la mer | el mar | J'aime la mer.
      la fleur | la flor | Une fleur rouge.
      le gâteau | el pastel | Des gâteaux au chocolat.
      le journal | el periódico | Je lis le journal.
      l'animal | el animal | Les animaux du zoo.
      l'eau | el agua | L'eau est chaude.
    `),
    practice: [
      mc('___ école', ["l'", 'le', 'la', 'un']),
      mc('___ livres', ['des', 'un', 'une', 'le']),
      mc('¿Cuál es el plural de *un journal*?', ['des journaux', 'des journals', 'des journales', 'des journaus']),
      mc('*La mer* en español es…', ['el mar (masculino)', 'la mar (femenino)', 'el mar, y en francés también masculino', 'la mer']),
      fill('J\'ai ___ voiture. (un coche)', 'une'),
      fill('___ lait est froid. (La leche)', 'Le'),
      fill('un gâteau → des ___', 'gâteaux'),
      match([
        ['le', 'masculino singular'],
        ['la', 'femenino singular'],
        ["l'", 'ante vocal'],
        ['les', 'plural'],
      ]),
      order('Les enfants sont à l\'école.', 'Los niños están en la escuela.'),
      listen('J\'ai des livres.'),
    ],
    exam: [
      mc('___ homme', ["l'", 'le', 'la', 'les']),
      mc('Tengo amigos =', ["J'ai des amis.", "J'ai amis.", "J'ai les amis.", "J'ai un amis."]),
      mc('¿Qué palabra es **masculina** en francés?', ['le lait', 'la lait', 'la sel', 'la nez']),
      mc('El plural de *un œil* es…', ['des yeux', 'des œils', 'des œux', 'des yeus']),
      mc('En *les livres*, la -s final…', ['no se pronuncia', 'suena s', 'suena z', 'suena es']),
      fill('un animal → des ___', 'animaux'),
      fill('un pays → des ___', 'pays'),
      fill('C\'est ___ fleur. (una)', 'une'),
      fill('___ eau est chaude. (El agua)', "L'"),
      order('La fille a un chat.', 'La chica tiene un gato.'),
      match([
        ['la voiture', 'el coche'],
        ['la dent', 'el diente'],
        ['le nez', 'la nariz'],
        ['le lit', 'la cama'],
      ]),
      listen('Le livre est sur la table.'),
    ],
  },
];
