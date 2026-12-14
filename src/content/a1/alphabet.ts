import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

/** The very first topic of the English course: the alphabet, letter by letter, and spelling aloud. */
export const alphabet: Unit = {
  id: 'a1-alphabet',
  level: 'A1',
  title: 'The alphabet: letters and spelling',
  titleEs: 'El abecedario en inglés: letras, vocales y deletreo',
  category: 'skills',
  summary: 'Las 26 letras y cómo se llaman, las vocales, deletrear tu nombre y dictar un correo',
  goal: 'Decir cada letra en inglés, deletrear tu nombre y entender un correo dictado.',
  keywords: ['abecedario', 'alfabeto', 'letras', 'letra', 'deletrear', 'deletreo', 'vocales', 'alphabet', 'spell', 'spelling', 'abc', 'arroba', 'correo', 'email'],
  lesson: [
    {
      title: 'Las 26 letras',
      body: 'En inglés cada letra tiene un **nombre** que casi nunca coincide con el español. Toca una ficha para oír su nombre y una palabra que empieza con ella, o pulsa **Escuchar todas** para recorrer el abecedario completo.',
      alphabet: [
      { letter: 'A', name: 'éi', ipa: 'eɪ', word: 'Apple', wordEs: 'manzana', say: 'The letter A. Apple.', tricky: 'Se dice «éi», no «a». Es la letra que más se confunde con la E.' },
      { letter: 'B', name: 'bi', ipa: 'biː', word: 'Bus', wordEs: 'autobús', say: 'The letter B. Bus.' },
      { letter: 'C', name: 'si', ipa: 'siː', word: 'Cat', wordEs: 'gato', say: 'The letter C. Cat.' },
      { letter: 'D', name: 'di', ipa: 'diː', word: 'Dog', wordEs: 'perro', say: 'The letter D. Dog.' },
      { letter: 'E', name: 'i', ipa: 'iː', word: 'Egg', wordEs: 'huevo', say: 'The letter E. Egg.', tricky: 'La E se dice «i». Es al revés que en español, por eso la E y la I se confunden tanto.' },
      { letter: 'F', name: 'ef', ipa: 'ɛf', word: 'Fish', wordEs: 'pez', say: 'The letter F. Fish.' },
      { letter: 'G', name: 'yi', ipa: 'dʒiː', word: 'Girl', wordEs: 'niña', say: 'The letter G. Girl.', tricky: 'La G se dice «yi», con una y fuerte. No la confundas con la J, que se dice «yéi».' },
      { letter: 'H', name: 'éich', ipa: 'eɪtʃ', word: 'House', wordEs: 'casa', say: 'The letter H. House.', tricky: 'Se dice «éich». Y dentro de las palabras la h sí suena, como una j suave: house = «jáus».' },
      { letter: 'I', name: 'ái', ipa: 'aɪ', word: 'Ice cream', wordEs: 'helado', say: 'The letter I. Ice cream.', tricky: 'La I se dice «ái», como en «hay». Igual que la palabra I (yo).' },
      { letter: 'J', name: 'yéi', ipa: 'dʒeɪ', word: 'Juice', wordEs: 'jugo', say: 'The letter J. Juice.', tricky: 'La J se dice «yéi», y en las palabras suena como una y fuerte: juice = «yus». Nunca como la j española.' },
      { letter: 'K', name: 'kéi', ipa: 'keɪ', word: 'Key', wordEs: 'llave', say: 'The letter K. Key.' },
      { letter: 'L', name: 'el', ipa: 'ɛl', word: 'Lion', wordEs: 'león', say: 'The letter L. Lion.' },
      { letter: 'M', name: 'em', ipa: 'ɛm', word: 'Milk', wordEs: 'leche', say: 'The letter M. Milk.' },
      { letter: 'N', name: 'en', ipa: 'ɛn', word: 'Nose', wordEs: 'nariz', say: 'The letter N. Nose.' },
      { letter: 'O', name: 'óu', ipa: 'oʊ', word: 'Orange', wordEs: 'naranja', say: 'The letter O. Orange.', tricky: 'Se dice «óu», como en «oh». No es una o corta.' },
      { letter: 'P', name: 'pi', ipa: 'piː', word: 'Pen', wordEs: 'pluma', say: 'The letter P. Pen.' },
      { letter: 'Q', name: 'kiu', ipa: 'kjuː', word: 'Queen', wordEs: 'reina', say: 'The letter Q. Queen.', tricky: 'La Q se dice «kiu», como la palabra cue. Casi siempre va con u: queen, question.' },
      { letter: 'R', name: 'ar', ipa: 'ɑːr', word: 'Red', wordEs: 'rojo', say: 'The letter R. Red.', tricky: 'La R se dice «ar». Y en inglés no vibra: la lengua no toca el paladar.' },
      { letter: 'S', name: 'es', ipa: 'ɛs', word: 'Sun', wordEs: 'sol', say: 'The letter S. Sun.' },
      { letter: 'T', name: 'ti', ipa: 'tiː', word: 'Tea', wordEs: 'té', say: 'The letter T. Tea.' },
      { letter: 'U', name: 'yu', ipa: 'juː', word: 'Umbrella', wordEs: 'paraguas', say: 'The letter U. Umbrella.', tricky: 'La U se dice «yu», igual que you (tú).' },
      { letter: 'V', name: 'vi', ipa: 'viː', word: 'Van', wordEs: 'camioneta', say: 'The letter V. Van.', tricky: 'La V se dice «vi» y no suena como la B: los dientes de arriba tocan el labio de abajo.' },
      { letter: 'W', name: 'dábel-yu', ipa: 'ˈdʌbəljuː', word: 'Water', wordEs: 'agua', say: 'The letter W. Water.', tricky: 'W se dice «dábel-yu», o sea «doble u». Es la única letra con tres sílabas.' },
      { letter: 'X', name: 'eks', ipa: 'ɛks', word: 'Fox', wordEs: 'zorro', say: 'The letter X. Fox.' },
      { letter: 'Y', name: 'uái', ipa: 'waɪ', word: 'Yellow', wordEs: 'amarillo', say: 'The letter Y. Yellow.', tricky: 'La Y se dice «uái», igual que why (por qué).' },
      { letter: 'Z', name: 'zi', ipa: 'ziː', word: 'Zoo', wordEs: 'zoológico', say: 'The letter Z. Zoo.', tricky: 'En Estados Unidos se dice «zi» y en Reino Unido «zed». La z inglesa zumba como una abeja.' },
      ],
      tip: 'Las fichas con **¡ojo!** son las que más confunden a quien habla español. Con la pestaña **¡Ojo!** puedes practicar solo esas.',
    },
    {
      title: 'Familias de sonidos',
      body: 'Un truco para memorizarlas: agrupa las letras que **riman**. Si sabes cómo suena una, ya sabes las demás de su familia.',
      table: {
        head: ['Suenan como…', 'Letras'],
        rows: [
          ['«éi», como en *rey*', '**A · H · J · K**'],
          ['«i», como en *sí*', '**B · C · D · E · G · P · T · V · Z** (EE. UU.)'],
          ['«e», como en *mesa*', '**F · L · M · N · S · X · Z** (Reino Unido)'],
          ['«ái», como en *hay*', '**I · Y**'],
          ['«yu», como en *you*', '**Q · U · W**'],
          ['«óu», como en *show*', '**O**'],
          ['«ar»', '**R**'],
        ],
      },
      tip: 'Error típico: confundir **E** («i») con **I** («ái»), y **G** («yi») con **J** («yéi»). Repite en voz alta *E, I… G, J…* hasta que salga solo.',
    },
    {
      title: 'Las vocales: su nombre y su sonido',
      body: 'Hay cinco vocales (**vowels**): A, E, I, O, U. Cada una tiene su **nombre** y, dentro de las palabras, casi siempre un sonido **corto**. Cuando la palabra termina en una **e que no se pronuncia**, la vocal suele decir su nombre.',
      table: {
        head: ['Vocal', 'Sonido corto', 'Dice su nombre'],
        rows: [
          ['**A** «éi»', '`cat` (gato)', '`cake` (pastel)'],
          ['**E** «i»', '`pet` (mascota)', '`these` (estos)'],
          ['**I** «ái»', '`sit` (sentarse)', '`bike` (bici)'],
          ['**O** «óu»', '`hot` (caliente)', '`home` (casa)'],
          ['**U** «yu»', '`cup` (taza)', '`cute` (lindo)'],
        ],
      },
      examples: [
        ex('cat, cake', 'gato, pastel'),
        ex('sit, bike', 'sentarse, bici'),
        ex('hot, home', 'caliente, casa'),
        ex('cup, cute', 'taza, lindo'),
      ],
      tip: 'Las otras 21 letras son **consonantes** (*consonants*). La **Y** a veces hace de vocal: *my* («mái»), *happy* («jápi»).',
    },
    {
      title: 'Deletrear: How do you spell…?',
      body: 'En inglés se deletrea muchísimo: tu nombre, tu apellido, tu correo. Para pedirlo se dice **How do you spell…?** Para una letra repetida se dice **double**: *Bell* = B, E, **double L**. Pulsa el altavoz de cada nombre y mira cómo se van encendiendo las letras.',
      spell: [
        { word: 'Kevin', parts: ['K', 'E', 'V', 'I', 'N'], say: 'Kevin. K, E, V, I, N.', es: 'un nombre' },
        { word: 'Bell', parts: ['B', 'E', 'double L'], say: 'Bell. B, E, double L.', es: 'un apellido' },
        { word: 'Jessica', parts: ['J', 'E', 'double S', 'I', 'C', 'A'], say: 'Jessica. J, E, double S, I, C, A.', es: 'un nombre con letras que confunden' },
        { word: 'Gray', parts: ['G', 'R', 'A', 'Y'], say: 'Gray. G, R, A, Y.', es: 'un apellido' },
      ],
      examples: [
        ex("What's your name? — It's Kevin.", '¿Cómo te llamas? — Kevin.'),
        ex('How do you spell that?', '¿Cómo se escribe eso?'),
        ex('Can you spell your surname, please?', '¿Puedes deletrear tu apellido, por favor?'),
        ex('Is that with a capital G?', '¿Es con G mayúscula?'),
      ],
      tip: '**capital letter** = mayúscula; **small letter** o **lower case** = minúscula.',
    },
    {
      title: 'Correos y páginas web',
      body: 'Al dictar un correo o una página web, los símbolos también tienen nombre.',
      table: {
        head: ['Símbolo', 'Se dice', 'Suena'],
        rows: [
          ['**@**', '`at`', '«at»'],
          ['**.**', '`dot`', '«dot»'],
          ['**_**', '`underscore`', '«ánder-skor»'],
          ['**-**', '`dash`', '«dash»'],
          ['**/**', '`slash`', '«slash»'],
        ],
      },
      examples: [
        ex("It's kevin at mail dot com.", 'Es kevin@mail.com'),
        ex('My email is tom underscore bell at mail dot com.', 'Mi correo es tom_bell@mail.com'),
        ex("It's all lower case.", 'Va todo en minúsculas.'),
      ],
      tip: 'Nunca digas «arroba» ni «punto» en inglés: di *at* y *dot*.',
    },
  ],
  vocab: vocab(`
    letter | letra | B is a letter.
    alphabet | abecedario / alfabeto | The English alphabet has 26 letters.
    spell | deletrear | How do you spell your name?
    vowel | vocal | E is a vowel.
    consonant | consonante | B and C are consonants.
    capital letter | letra mayúscula | Names start with a capital letter.
    lower case | minúsculas | My email is all lower case.
    double | doble | Bell has a double L.
    at | arroba (@) | It's tom at mail dot com.
    dot | punto (en correos y webs) | It's mail dot com.
    underscore | guion bajo (_) | tom underscore bell
    surname | apellido | My surname is Bell.
    word | palabra | How do you spell this word?
  `),
  practice: [
    mc('¿Cómo se dice la letra **E** en inglés?', ['«i»', '«e»', '«ái»', '«éi»']),
    mc('¿Cómo se dice la letra **I** en inglés?', ['«ái»', '«i»', '«éi»', '«e»']),
    match(
      [
        ['A', '«éi»'],
        ['E', '«i»'],
        ['I', '«ái»'],
        ['O', '«óu»'],
        ['U', '«yu»'],
      ],
      'Une cada vocal con su nombre en inglés',
    ),
    mc('La letra **G** se dice…', ['«yi»', '«yéi»', '«gue»', '«je»']),
    mc('¿Qué letra se dice «uái»?', ['Y', 'W', 'I', 'E']),
    fill('How do you ___ your name? (deletrear)', 'spell'),
    fill('Bell = B, E, ___ L.', 'double'),
    mc('En un correo, **@** se dice…', ['at', 'dot', 'and', 'arroba']),
    order('How do you spell your name?', '¿Cómo se deletrea tu nombre?'),
    listen('How do you spell that?'),
  ],
  exam: [
    mc('¿Qué letra se dice «yéi»?', ['J', 'G', 'Y', 'H']),
    mc('¿Qué letra se dice «éi»?', ['A', 'E', 'I', 'H']),
    mc('La letra **R** en inglés se dice…', ['«ar»', '«erre»', '«er»', '«ri»']),
    mc('¿Qué letra **no** rima con B («bi»)?', ['F', 'C', 'D', 'P']),
    mc('Alguien deletrea: «kéi, i, vi, ái, en». ¿Qué nombre es?', ['Kevin', 'Kivan', 'Keven', 'Cavin']),
    mc('Alguien deletrea: «yéi, éi, en, i». ¿Qué nombre es?', ['Jane', 'Gina', 'Jean', 'Jena']),
    fill('Jessica = J, E, ___ S, I, C, A.', 'double'),
    fill('My email is ana ___ mail dot com. (@)', 'at'),
    fill('tom@mail.com = tom at mail ___ com', 'dot'),
    match(
      [
        ['W', '«dábel-yu»'],
        ['Y', '«uái»'],
        ['Q', '«kiu»'],
        ['H', '«éich»'],
      ],
      'Une cada letra con su nombre',
    ),
    order('Can you spell that, please?', '¿Puedes deletrearlo, por favor?'),
    listen('My surname is Bell.'),
  ],
};
