import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part2: Unit[] = [
  {
    id: 'fr-a1-verbes-er',
    level: 'A1',
    title: 'Les verbes en -er au présent',
    titleEs: 'Los verbos en -er en presente (parler, aimer, habiter…)',
    category: 'grammar',
    summary: 'El grupo de verbos más grande: terminaciones, pronunciación y verbos con cambios',
    goal: 'Conjugar en presente los verbos regulares en -er y hablar de lo que haces y lo que te gusta.',
    keywords: ['presente', 'conjugar', 'verbos regulares', 'gustar', 'aimer', 'parler', 'hablar'],
    lesson: [
      {
        title: 'La conjugación',
        body: 'El 90 % de los verbos franceses terminan en **-er**. Se quita *-er* y se añade la terminación. ¡Lo mejor: cuatro de las seis formas **suenan igual**!',
        table: {
          head: ['parler (hablar)', 'Terminación', 'Se pronuncia'],
          rows: [
            ['je parl**e**', '-e', '"parl"'],
            ['tu parl**es**', '-es', '"parl"'],
            ['il / elle / on parl**e**', '-e', '"parl"'],
            ['nous parl**ons**', '-ons', '"parlõ"'],
            ['vous parl**ez**', '-ez', '"parle"'],
            ['ils / elles parl**ent**', '-ent', '"parl" (¡la -ent no suena!)'],
          ],
        },
        tip: 'Delante de vocal, *je* se convierte en *j\'*: *j\'aime*, *j\'habite*, *j\'écoute*.',
      },
      {
        title: 'Verbos útiles en -er',
        points: [
          '*parler* (hablar), *habiter* (vivir en un lugar), *travailler* (trabajar), *étudier* (estudiar).',
          '*aimer* (amar, gustar), *adorer* (encantar), *détester* (odiar), *préférer* (preferir).',
          '*écouter* (escuchar), *regarder* (mirar, ver), *jouer* (jugar, tocar), *chanter* (cantar), *danser* (bailar).',
          '*manger* (comer), *cuisiner* (cocinar), *acheter* (comprar), *chercher* (buscar), *donner* (dar).',
        ],
        examples: [
          ex("J'habite à Monterrey.", 'Vivo en Monterrey.'),
          ex('Tu parles anglais?', '¿Hablas inglés?'),
          ex('Nous travaillons le samedi.', 'Trabajamos los sábados.'),
          ex('Ils regardent un film.', 'Ven una película.'),
        ],
      },
      {
        title: 'Gustos: aimer + infinitivo o + artículo',
        body: 'Con *aimer, adorer, détester, préférer* el sustantivo lleva **artículo definido** (le, la, les), aunque en español a veces no: *J\'aime **le** chocolat* (me gusta el chocolate). Para decir que te gusta **hacer** algo, pon el verbo en infinitivo: *J\'aime danser.*',
        points: [
          'Algunos verbos cambian un poco para conservar el sonido: *nous mangeons* (con e), *nous commençons* (con ç).',
          '*acheter* y *préférer* cambian el acento en las formas que suenan igual: *j\'achète*, *je préfère*, pero *nous achetons*, *nous préférons*.',
        ],
        examples: [
          ex("J'aime le café.", 'Me gusta el café.'),
          ex('Elle adore danser.', 'A ella le encanta bailar.'),
          ex('Je préfère le thé.', 'Prefiero el té.'),
        ],
        tip: 'En francés **no** se dice "me gusta" con el objeto como sujeto: se dice "yo amo": *J\'aime la musique* = Me gusta la música.',
      },
    ],
    vocab: vocab(`
      parler | hablar | Je parle espagnol.
      habiter | vivir (en) | J'habite à Lyon.
      travailler | trabajar | Tu travailles où?
      étudier | estudiar | Nous étudions le français.
      aimer | amar / gustar | J'aime la musique.
      adorer | encantar | Elle adore le cinéma.
      détester | odiar | Je déteste le froid.
      préférer | preferir | Je préfère le thé.
      écouter | escuchar | Il écoute la radio.
      regarder | mirar / ver | On regarde la télé.
      jouer | jugar / tocar | Ils jouent au foot.
      manger | comer | Nous mangeons à midi.
      acheter | comprar | J'achète du pain.
      chercher | buscar | Je cherche mes clés.
      la musique | la música | La musique classique.
      la télé | la tele | Je regarde la télé.
    `),
    practice: [
      mc('Nous ___ français.', ['parlons', 'parlez', 'parlent', 'parle']),
      mc('Ils ___ à Paris.', ['habitent', 'habitons', 'habitez', 'habites']),
      mc('¿Cómo suena *ils parlent*?', ['"il parl"', '"il parlent"', '"il parlan"', '"il parlé"']),
      fill('Tu ___ la radio? (écouter)', 'écoutes'),
      fill('Vous ___ beaucoup! (travailler)', 'travaillez'),
      fill("J'___ le chocolat. (aimer)", 'aime'),
      fill('Nous ___ à midi. (manger)', 'mangeons', 'Con *manger*, la forma de *nous* lleva una e: *mangeons*.'),
      match([
        ['écouter', 'escuchar'],
        ['regarder', 'mirar'],
        ['chercher', 'buscar'],
        ['acheter', 'comprar'],
      ]),
      order("J'habite à Monterrey.", 'Vivo en Monterrey.'),
      listen('Elle aime danser.'),
    ],
    exam: [
      mc('Je ___ espagnol et anglais.', ['parle', 'parles', 'parlons', 'parlez']),
      mc('Elles ___ au tennis.', ['jouent', 'joue', 'jouons', 'jouez']),
      mc('Me gusta el café =', ["J'aime le café.", "J'aime café.", 'Je aime le café.', 'Le café me aime.']),
      mc('¿Qué forma lleva **ç**?', ['nous commençons', 'je commençe', 'vous commençez', 'ils commençent']),
      fill('Il ___ un film. (regarder)', 'regarde'),
      fill('Vous ___ où? (habiter)', 'habitez'),
      fill("J'___ du pain. (acheter)", 'achète'),
      fill('Je ___ le thé. (préférer)', 'préfère'),
      fill('Tu ___ quoi? (chercher)', 'cherches'),
      order('Nous étudions le français.', 'Estudiamos francés.'),
      match([
        ['adorer', 'encantar'],
        ['détester', 'odiar'],
        ['préférer', 'preferir'],
        ['travailler', 'trabajar'],
      ]),
      listen('Ils regardent la télé.'),
    ],
  },
  {
    id: 'fr-a1-negation-questions',
    level: 'A1',
    title: 'La négation et les questions',
    titleEs: 'La negación (ne… pas) y cómo hacer preguntas',
    category: 'grammar',
    summary: 'ne… pas, est-ce que, la entonación, la inversión y las palabras interrogativas',
    goal: 'Decir que no y hacer preguntas de tres maneras, de la más informal a la más formal.',
    keywords: ['negación', 'no', 'preguntar', 'pregunta', 'qué', 'dónde', 'cuándo', 'por qué', 'cómo'],
    lesson: [
      {
        title: 'La negación: ne… pas',
        body: 'La negación tiene **dos partes** que rodean al verbo: *ne* antes y *pas* después. *Ne* se convierte en *n\'* delante de vocal.',
        examples: [
          ex('Je ne parle pas allemand.', 'No hablo alemán.'),
          ex("Il n'aime pas le café.", 'No le gusta el café.'),
          ex("Nous ne sommes pas fatigués.", 'No estamos cansados.'),
          ex("Je n'ai pas de voiture.", 'No tengo coche.'),
        ],
        points: [
          'Después de la negación, **un, une, des** se convierten en **de** (o *d\'*): *J\'ai un chat* → *Je n\'ai pas **de** chat*.',
          'Hablando rápido, los franceses a menudo se comen el *ne*: *Je sais pas*. En el examen, ¡escríbelo!',
          'Otras negaciones: *ne… jamais* (nunca), *ne… plus* (ya no), *ne… rien* (nada).',
        ],
      },
      {
        title: 'Tres formas de preguntar',
        table: {
          head: ['Forma', 'Ejemplo', 'Registro'],
          rows: [
            ['Entonación (sube la voz)', '`Tu parles français?`', 'informal, la más común al hablar'],
            ['Est-ce que + frase', '`Est-ce que tu parles français?`', 'neutro, sirve siempre'],
            ['Inversión verbo-sujeto', '`Parles-tu français?`', 'formal, escrito'],
          ],
        },
        tip: 'Con la inversión, si el verbo acaba en vocal y el sujeto es *il/elle/on*, se mete una **-t-** para que suene bien: *Parle-**t**-il français?*',
      },
      {
        title: 'Las palabras interrogativas',
        table: {
          head: ['Francés', 'Español', 'Ejemplo'],
          rows: [
            ['`qui`', 'quién', 'Qui est-ce?'],
            ['`que / qu\'est-ce que` / `quoi`', 'qué', "Qu'est-ce que tu fais? / Tu fais quoi?"],
            ['`où`', 'dónde', 'Où est la gare?'],
            ['`quand`', 'cuándo', 'Tu pars quand?'],
            ['`comment`', 'cómo', 'Comment ça va?'],
            ['`pourquoi`', 'por qué', 'Pourquoi tu ris?'],
            ['`combien`', 'cuánto', "Combien ça coûte?"],
            ['`quel / quelle`', 'qué, cuál (+ sustantivo)', 'Quelle heure est-il?'],
          ],
        },
        body: 'La respuesta a *pourquoi* empieza con *parce que* (porque). Para responder **sí** a una pregunta negativa se usa **si**: *Tu n\'aimes pas le café? — **Si**, j\'adore!*',
      },
    ],
    vocab: vocab(`
      ne… pas | no | Je ne sais pas.
      jamais | nunca | Je ne fume jamais.
      rien | nada | Je ne comprends rien.
      qui | quién | Qui est-ce?
      où | dónde | Où habites-tu?
      quand | cuándo | Quand est-ce que tu arrives?
      comment | cómo | Comment ça va?
      pourquoi | por qué | Pourquoi tu pleures?
      parce que | porque | Parce que je suis triste.
      combien | cuánto | Combien ça coûte?
      quel | qué / cuál | Quel âge as-tu?
      est-ce que | partícula de pregunta | Est-ce que tu viens?
      si | sí (tras pregunta negativa) | Si, je viens!
      la question | la pregunta | J'ai une question.
      la réponse | la respuesta | Quelle est la réponse?
    `),
    practice: [
      mc('Je ___ parle pas russe.', ['ne', 'pas', 'non', 'n\'']),
      mc("Il n'___ pas le fromage.", ['aime', 'aimes', 'aimer', 'aimez']),
      mc('Negación de *J\'ai une voiture*:', ["Je n'ai pas de voiture.", "Je n'ai pas une voiture.", "Je ne ai pas de voiture.", "J'ai pas voiture."]),
      fill('___ est la gare? (¿Dónde?)', 'Où'),
      fill('___-ce que tu parles anglais?', 'Est'),
      fill('Pourquoi? — ___ que je suis fatigué.', 'Parce'),
      match([
        ['qui', 'quién'],
        ['quand', 'cuándo'],
        ['comment', 'cómo'],
        ['combien', 'cuánto'],
      ]),
      order("Je ne parle pas allemand.", 'No hablo alemán.'),
      mc('*Tu n\'aimes pas le chocolat?* Te encanta. Respondes:', ["Si, j'adore!", "Oui, j'adore!", 'Non, j\'adore!', 'Pas, j\'adore!']),
      listen("Je n'ai pas de chat."),
    ],
    exam: [
      mc('Nous ___ sommes pas en retard.', ['ne', "n'", 'pas', 'non']),
      mc('¿Cuál es la pregunta más formal?', ['Habitez-vous à Paris?', 'Vous habitez à Paris?', 'Est-ce que vous habitez à Paris?', 'Vous habitez où?']),
      mc('Parle-___-il français?', ['t', 's', 'il', 'e']),
      mc('Nunca =', ['ne… jamais', 'ne… plus', 'ne… rien', 'ne… pas']),
      fill('___ ça coûte? (¿Cuánto?)', 'Combien'),
      fill('___ âge as-tu? (¿Qué?)', 'Quel'),
      fill("Je n'ai pas ___ frère. (no tengo hermano)", 'de'),
      fill('Tu arrives ___? (¿cuándo?)', 'quand'),
      fill("Il ___ travaille pas le lundi.", 'ne'),
      order('Est-ce que tu aimes le café?', '¿Te gusta el café?'),
      match([
        ['pourquoi', 'por qué'],
        ['où', 'dónde'],
        ['rien', 'nada'],
        ['jamais', 'nunca'],
      ]),
      listen('Où est-ce que tu habites?'),
    ],
  },
  {
    id: 'fr-a1-famille',
    level: 'A1',
    title: 'La famille et les possessifs',
    titleEs: 'La familia y los posesivos (mon, ma, mes…)',
    category: 'vocabulary',
    summary: 'Los miembros de la familia, los adjetivos posesivos y c\'est / il est',
    goal: 'Presentar a tu familia y decir de quién es cada cosa.',
    keywords: ['familia', 'posesivos', 'mi', 'tu', 'su', 'padres', 'hermanos', 'hijos'],
    lesson: [
      {
        title: 'La familia',
        table: {
          head: ['Masculino', 'Femenino', 'Español'],
          rows: [
            ['le père', 'la mère', 'el padre / la madre'],
            ['le frère', 'la sœur', 'el hermano / la hermana'],
            ['le fils', 'la fille', 'el hijo / la hija'],
            ['le grand-père', 'la grand-mère', 'el abuelo / la abuela'],
            ["l'oncle", 'la tante', 'el tío / la tía'],
            ['le cousin', 'la cousine', 'el primo / la prima'],
            ['le mari', 'la femme', 'el esposo / la esposa'],
          ],
        },
        points: [
          '*les parents* = los padres (y también "los parientes"). *Les grands-parents* = los abuelos.',
          '*la femme* significa "la mujer" y también "la esposa". *la fille* es "la chica" y "la hija".',
          'En *fils* (hijo) la s **sí** se pronuncia y la l no: "fis".',
        ],
      },
      {
        title: 'Los posesivos',
        body: 'El posesivo concuerda con **la cosa poseída**, no con el dueño: *sa mère* puede ser "la madre de él" o "la madre de ella".',
        table: {
          head: ['', 'Masculino', 'Femenino', 'Plural'],
          rows: [
            ['mi', '`mon` père', '`ma` mère', '`mes` parents'],
            ['tu', '`ton` frère', '`ta` sœur', '`tes` amis'],
            ['su (de él/ella)', '`son` fils', '`sa` fille', '`ses` enfants'],
            ['nuestro', '`notre` oncle', '`notre` tante', '`nos` cousins'],
            ['su (de ustedes)', '`votre` père', '`votre` mère', '`vos` enfants'],
            ['su (de ellos)', '`leur` fils', '`leur` fille', '`leurs` enfants'],
          ],
        },
        tip: 'Delante de una palabra femenina que empieza por vocal se usa **mon, ton, son**: *mon amie*, *son école*. ¡Es por el sonido!',
      },
      {
        title: "C'est / Il est",
        body: 'Para presentar a alguien usa **c\'est** + nombre o artículo: *C\'est mon frère.* Para describirlo usa **il est / elle est** + adjetivo o profesión sin artículo: *Il est médecin. Elle est sympa.*',
        examples: [
          ex("C'est ma sœur, Julie.", 'Es mi hermana, Julie.'),
          ex('Elle est étudiante.', 'Es estudiante.'),
          ex("Ce sont mes parents.", 'Son mis padres.'),
          ex("J'ai deux frères et une sœur.", 'Tengo dos hermanos y una hermana.'),
        ],
      },
    ],
    vocab: vocab(`
      la famille | la familia | Ma famille est grande.
      le père | el padre | Mon père travaille.
      la mère | la madre | Ma mère est professeur.
      les parents | los padres | Mes parents habitent à Lyon.
      le frère | el hermano | J'ai un frère.
      la sœur | la hermana | Ta sœur est sympa.
      le fils | el hijo | Leur fils a dix ans.
      la fille | la hija / la chica | Sa fille s'appelle Léa.
      le grand-père | el abuelo | Mon grand-père a quatre-vingts ans.
      la grand-mère | la abuela | Ma grand-mère cuisine bien.
      l'oncle | el tío | Mon oncle habite au Canada.
      la tante | la tía | Ma tante est drôle.
      le cousin | el primo | Mon cousin joue au foot.
      le mari | el esposo | Son mari est français.
      l'enfant unique | el hijo único / la hija única | Je suis enfant unique.
      marié | casado | Il est marié.
    `),
    practice: [
      mc('___ mère s\'appelle Ana. (mi)', ['Ma', 'Mon', 'Mes', 'Me']),
      mc('___ parents sont gentils. (mis)', ['Mes', 'Mon', 'Ma', 'Moi']),
      mc('___ amie est italienne. (mi)', ['Mon', 'Ma', 'Mes', "M'"]),
      mc('Paul habla de la hermana de Marie: *C\'est ___ sœur.*', ['sa', 'son', 'ses', 'leur']),
      fill('C\'est ___ frère? (tu)', 'ton'),
      fill('Nous aimons ___ grand-mère. (nuestra)', 'notre'),
      fill('Ils adorent ___ enfants. (sus, de ellos)', 'leurs'),
      match([
        ['le père', 'el padre'],
        ['la tante', 'la tía'],
        ['le fils', 'el hijo'],
        ['la sœur', 'la hermana'],
      ]),
      order("C'est ma sœur, Julie.", 'Es mi hermana, Julie.'),
      listen("J'ai deux frères."),
    ],
    exam: [
      mc('Elle est ___ . (Es médica)', ['médecin', 'un médecin', 'la médecin', 'de médecin']),
      mc('___ mon oncle. (Es mi tío)', ["C'est", 'Il est', 'Elle est', 'Ce sont']),
      mc('*Sa mère* significa…', ['su madre (de él o de ella)', 'su madre, solo de ella', 'su madre, solo de él', 'sus madres']),
      mc('El padre de mi padre es mi…', ['grand-père', 'oncle', 'cousin', 'frère']),
      fill('___ école est grande. (Su, de él)', 'Son'),
      fill('C\'est ___ voiture? (de ustedes)', 'votre'),
      fill('Ce sont ___ cousins. (nuestros)', 'nos'),
      fill('Mon ___ et ma femme. (esposo)', 'mari'),
      fill('Les parents de mes parents sont mes ___.', 'grands-parents'),
      order('Ce sont mes parents.', 'Son mis padres.'),
      match([
        ['la cousine', 'la prima'],
        ["l'oncle", 'el tío'],
        ['la grand-mère', 'la abuela'],
        ['la fille', 'la hija'],
      ]),
      listen("Mon frère est marié."),
    ],
  },
  {
    id: 'fr-a1-adjectifs',
    level: 'A1',
    title: 'Les adjectifs et les couleurs',
    titleEs: 'Los adjetivos: concordancia, posición y colores',
    category: 'grammar',
    summary: 'Masculino, femenino y plural de los adjetivos; dónde se colocan; describir personas',
    goal: 'Describir personas y cosas con adjetivos bien concordados.',
    keywords: ['adjetivos', 'describir', 'colores', 'femenino', 'concordancia', 'descripción física', 'carácter'],
    lesson: [
      {
        title: 'Concordancia: masculino y femenino',
        body: 'El adjetivo concuerda con el sustantivo. Normalmente el femenino añade **-e**, y a menudo eso hace sonar la consonante final: *petit* ("peti") → *petite* ("petit").',
        table: {
          head: ['Regla', 'Masculino', 'Femenino'],
          rows: [
            ['+ e', 'grand, petit, content', 'grande, petite, contente'],
            ['ya acaba en -e: no cambia', 'jeune, rouge, sympathique', 'jeune, rouge, sympathique'],
            ['-eux → -euse', 'heureux', 'heureuse'],
            ['-if → -ive', 'sportif', 'sportive'],
            ['-on / -en → -onne / -enne', 'bon, italien', 'bonne, italienne'],
            ['-er → -ère', 'cher', 'chère'],
            ['irregulares', 'beau, nouveau, vieux, blanc', 'belle, nouvelle, vieille, blanche'],
          ],
        },
        tip: 'En plural se añade **-s** (que no suena): *des amis sympas*. Los que acaban en -eux o -s no cambian: *heureux, gris*.',
      },
      {
        title: 'La posición',
        body: 'Casi todos los adjetivos van **después** del sustantivo, como en español: *une voiture rouge*. Pero un grupo de adjetivos cortos y muy usados va **antes**: recuérdalos con **BAGS** (Beauty, Age, Goodness, Size).',
        points: [
          'Belleza: *beau, joli* → *une jolie maison*.',
          'Edad: *jeune, vieux, nouveau* → *un nouveau livre*.',
          'Bondad: *bon, mauvais* → *un bon restaurant*.',
          'Tamaño: *grand, petit, gros* → *un petit chien*.',
          'Delante de vocal, *beau, nouveau, vieux* se convierten en *bel, nouvel, vieil*: *un bel homme*.',
        ],
      },
      {
        title: 'Colores y descripciones',
        body: 'Los colores van después del sustantivo: *rouge, bleu, vert, jaune, noir, blanc, gris, rose, violet*. *Orange* y *marron* **no cambian** nunca: *des chaussures marron*.',
        examples: [
          ex('Elle a les yeux bleus.', 'Tiene los ojos azules.'),
          ex('Il a les cheveux noirs.', 'Tiene el pelo negro.'),
          ex('Ma sœur est grande et sportive.', 'Mi hermana es alta y deportista.'),
          ex("C'est une petite maison blanche.", 'Es una casa pequeña y blanca.'),
        ],
        tip: 'En francés se dice *avoir les cheveux* (pelo, siempre plural) y *avoir les yeux* (ojos).',
      },
    ],
    vocab: vocab(`
      grand | alto / grande | Il est grand.
      petit | pequeño / bajo | Un petit chien.
      jeune | joven | Elle est jeune.
      vieux | viejo | Un vieux château.
      beau | guapo / bonito | Il fait beau.
      joli | bonito | Une jolie robe.
      bon | bueno | Un bon film.
      gentil | amable | Elle est gentille.
      sympa | simpático | Tes amis sont sympas.
      heureux | feliz | Je suis heureux.
      sportif | deportista | Mon frère est sportif.
      bleu | azul | Le ciel est bleu.
      vert | verde | Une pomme verte.
      noir | negro | Un chat noir.
      blanc | blanco | Une chemise blanche.
      les cheveux | el pelo | Elle a les cheveux longs.
      les yeux | los ojos | Il a les yeux verts.
    `),
    practice: [
      mc('Ma mère est ___.', ['petite', 'petit', 'petits', 'petites']),
      mc('Femenino de *heureux*:', ['heureuse', 'heureuxe', 'heureuze', 'heureuses']),
      mc('Femenino de *blanc*:', ['blanche', 'blance', 'blanque', 'blanc']),
      mc('¿Cuál está bien colocado?', ['un petit chien', 'un chien petit', 'un chien petite', 'une petit chien']),
      fill('Elle est très ___. (sportif)', 'sportive'),
      fill('Une ___ idée! (bon)', 'bonne'),
      fill('Elle a les yeux ___. (azules)', 'bleus'),
      match([
        ['vert', 'verde'],
        ['noir', 'negro'],
        ['jaune', 'amarillo'],
        ['gris', 'gris'],
      ]),
      order('Il a les cheveux noirs.', 'Tiene el pelo negro.'),
      listen('Ma sœur est très gentille.'),
    ],
    exam: [
      mc('Mes amies sont ___.', ['italiennes', 'italiens', 'italienne', 'italien']),
      mc('un ___ homme (bello)', ['bel', 'beau', 'belle', 'beaux']),
      mc('des chaussures ___ (marrones)', ['marron', 'marrons', 'marronnes', 'marronne']),
      mc('¿Cuál va **antes** del sustantivo?', ['nouveau', 'rouge', 'français', 'sympathique']),
      fill('Une ___ maison. (viejo)', 'vieille'),
      fill('C\'est une voiture ___. (nuevo)', 'neuve', 'Para cosas recién fabricadas se usa *neuf / neuve*, detrás del sustantivo.'),
      fill('Une ___ idée. (nuevo, "otra distinta")', 'nouvelle'),
      fill('Elle a les cheveux ___. (largos)', 'longs'),
      fill('Des chats ___. (negros)', 'noirs'),
      order("C'est une jolie maison.", 'Es una casa bonita.'),
      match([
        ['gentil', 'amable'],
        ['jeune', 'joven'],
        ['grand', 'alto'],
        ['heureux', 'feliz'],
      ]),
      listen('Il a les yeux verts.'),
    ],
  },
  {
    id: 'fr-a1-routine',
    level: 'A1',
    title: "La routine, les verbes pronominaux et l'heure",
    titleEs: 'La rutina diaria, los verbos reflexivos y la hora',
    category: 'grammar',
    summary: 'se lever, se laver…; decir y preguntar la hora; expresiones de frecuencia',
    goal: 'Contar tu día a día y decir a qué hora haces cada cosa.',
    keywords: ['rutina', 'reflexivos', 'pronominales', 'hora', 'reloj', 'qué hora es', 'levantarse', 'día'],
    lesson: [
      {
        title: 'Los verbos pronominales',
        body: 'Como en español ("me levanto"), estos verbos llevan un pronombre: **me, te, se, nous, vous, se**. Delante de vocal: *m\', t\', s\'*.',
        table: {
          head: ['se lever (levantarse)', 'se laver (lavarse)'],
          rows: [
            ['je **me** lève', 'je **me** lave'],
            ['tu **te** lèves', 'tu **te** laves'],
            ['il / elle **se** lève', 'il / elle **se** lave'],
            ['nous **nous** levons', 'nous **nous** lavons'],
            ['vous **vous** levez', 'vous **vous** lavez'],
            ['ils / elles **se** lèvent', 'ils / elles **se** lavent'],
          ],
        },
        points: [
          'Otros: *se réveiller* (despertarse), *se doucher* (ducharse), *s\'habiller* (vestirse), *se coucher* (acostarse), *se brosser les dents* (lavarse los dientes).',
          'Negación: el *ne* va antes del pronombre: *Je **ne** me lève **pas** tôt.*',
        ],
      },
      {
        title: 'La hora',
        body: 'Se pregunta *Quelle heure est-il?* y se responde *Il est… heure(s)*. La palabra **heure** siempre aparece. En horarios oficiales (trenes, tiendas) se usa el reloj de 24 horas.',
        table: {
          head: ['Hora', 'Francés'],
          rows: [
            ['1:00', 'Il est une heure.'],
            ['3:05', 'Il est trois heures cinq.'],
            ['3:15', 'Il est trois heures et quart.'],
            ['3:30', 'Il est trois heures et demie.'],
            ['3:45', 'Il est quatre heures moins le quart.'],
            ['3:50', 'Il est quatre heures moins dix.'],
            ['12:00', 'Il est midi. / Il est minuit.'],
            ['20:30 (oficial)', 'Il est vingt heures trente.'],
          ],
        },
        tip: 'Para decir **a** qué hora haces algo usa **à**: *Je me lève **à** sept heures.*',
      },
      {
        title: 'Un día normal',
        examples: [
          ex('Je me réveille à six heures et demie.', 'Me despierto a las seis y media.'),
          ex('Je prends le petit-déjeuner.', 'Desayuno.'),
          ex('Je vais au travail en bus.', 'Voy al trabajo en autobús.'),
          ex("D'habitude, je déjeune à midi.", 'Normalmente, como a mediodía.'),
          ex('Le soir, je dîne et je me couche.', 'Por la noche, ceno y me acuesto.'),
        ],
        points: [
          'Frecuencia: *toujours* (siempre), *souvent* (a menudo), *parfois* (a veces), *rarement* (rara vez), *ne… jamais* (nunca).',
          'Partes del día: *le matin* (la mañana), *l\'après-midi* (la tarde), *le soir* (la noche, al anochecer).',
          'Comidas: *le petit-déjeuner* (desayuno), *le déjeuner* (comida), *le dîner* (cena).',
        ],
      },
    ],
    vocab: vocab(`
      se réveiller | despertarse | Je me réveille tôt.
      se lever | levantarse | Il se lève à sept heures.
      se doucher | ducharse | Tu te douches le matin?
      s'habiller | vestirse | Elle s'habille vite.
      se coucher | acostarse | Nous nous couchons tard.
      l'heure | la hora | Quelle heure est-il?
      midi | mediodía | Il est midi.
      minuit | medianoche | Il est minuit.
      le matin | la mañana | Le matin, je travaille.
      le soir | la noche (al anochecer) | Le soir, je lis.
      le petit-déjeuner | el desayuno | Le petit-déjeuner est prêt.
      le déjeuner | la comida | Le déjeuner est à midi.
      le dîner | la cena | Le dîner est servi.
      tôt | temprano | Je me lève tôt.
      tard | tarde | Il rentre tard.
      toujours | siempre | Je suis toujours en retard.
      souvent | a menudo | On mange souvent ici.
      parfois | a veces | Parfois, je cuisine.
    `),
    practice: [
      mc('Je ___ lève à sept heures.', ['me', 'se', 'te', 'm\'']),
      mc('Elle ___ habille.', ["s'", 'se', "m'", 'te']),
      mc('3:30 =', ['trois heures et demie', 'trois heures et quart', 'trois heures moins le quart', 'trois heures trente-cinq']),
      fill('Nous ___ couchons tard.', 'nous'),
      fill('Quelle ___ est-il?', 'heure'),
      fill('Il est sept heures et ___. (7:15)', 'quart'),
      fill('Je me lève ___ six heures.', 'à'),
      match([
        ['le matin', 'la mañana'],
        ['le soir', 'la noche'],
        ['midi', 'mediodía'],
        ['souvent', 'a menudo'],
      ]),
      order('Je me douche le matin.', 'Me ducho por la mañana.'),
      listen('Il est huit heures et demie.'),
    ],
    exam: [
      mc('Tu ___ réveilles tôt?', ['te', 'se', 'me', 'tu']),
      mc('Ils ___ lèvent tard.', ['se', 'les', 'leur', 'ils']),
      mc('4:45 =', ['cinq heures moins le quart', 'quatre heures et quart', 'quatre heures moins le quart', 'cinq heures et quart']),
      mc('Negación de *Je me lève tôt*:', ['Je ne me lève pas tôt.', 'Je me ne lève pas tôt.', 'Je ne lève me pas tôt.', 'Ne je me lève pas tôt.']),
      fill('Il est ___. (12:00 de la noche)', 'minuit'),
      fill('Le ___, je prends un café. (desayuno)', ['petit-déjeuner', 'petit déjeuner']),
      fill('Vous ___ levez à quelle heure?', 'vous'),
      fill('Je ne regarde ___ la télé. (nunca)', 'jamais'),
      fill('Il est dix heures ___ cinq. (9:55)', 'moins'),
      order('Nous nous couchons à minuit.', 'Nos acostamos a medianoche.'),
      match([
        ['se doucher', 'ducharse'],
        ["s'habiller", 'vestirse'],
        ['se coucher', 'acostarse'],
        ['se réveiller', 'despertarse'],
      ]),
      listen('Je me réveille à six heures.'),
    ],
  },
];
