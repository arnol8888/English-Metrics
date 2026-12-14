import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

/** The very first topic of the French course: the alphabet, the accents and spelling aloud. */
export const alphabet: Unit = {
  id: 'fr-a1-alphabet',
  level: 'A1',
  title: "L'alphabet: les lettres et l'épellation",
  titleEs: 'El abecedario en francés: letras, acentos y deletreo',
  category: 'skills',
  summary: 'Las 26 letras y cómo se llaman, las vocales, los acentos al deletrear y dictar un correo',
  goal: 'Decir cada letra en francés, deletrear tu nombre con sus acentos y entender un correo dictado.',
  keywords: ['abecedario', 'alfabeto', 'letras', 'letra', 'deletrear', 'deletreo', 'vocales', 'acentos', 'alphabet', 'épeler', 'abc', 'arroba', 'correo', 'email'],
  lesson: [
    {
      title: 'Las 26 letras',
      body: 'En francés las letras se llaman casi como en español, pero **algunas cambian mucho**: la E, la G, la J, la H, la Q, la R, la U y la W. Toca una ficha para oír su nombre y una palabra que empieza con ella, o pulsa **Escuchar todas**.',
      alphabet: [
      { letter: 'A', name: 'a', ipa: 'a', word: 'Ami', wordEs: 'amigo', say: 'La lettre A. Ami.' },
      { letter: 'B', name: 'be', ipa: 'be', word: 'Bateau', wordEs: 'barco', say: 'La lettre B. Bateau.' },
      { letter: 'C', name: 'se', ipa: 'se', word: 'Café', wordEs: 'café', say: 'La lettre C. Café.' },
      { letter: 'D', name: 'de', ipa: 'de', word: 'Deux', wordEs: 'dos', say: 'La lettre D. Deux.' },
      { letter: 'E', name: 'ö', ipa: 'ə', word: 'Elle', wordEs: 'ella', say: 'La lettre E. Elle.', tricky: 'La E se dice «ö»: una e con los labios redondos, casi como un suspiro. No es la e española.' },
      { letter: 'F', name: 'ef', ipa: 'ɛf', word: 'Fille', wordEs: 'niña', say: 'La lettre F. Fille.' },
      { letter: 'G', name: 'zhe', ipa: 'ʒe', word: 'Gâteau', wordEs: 'pastel', say: 'La lettre G. Gâteau.', tricky: 'La G se dice «zhe», como una sh con voz. Ojo: la J se dice «zhi». Es justo al revés de lo que parece.' },
      { letter: 'H', name: 'ash', ipa: 'aʃ', word: 'Hôtel', wordEs: 'hotel', say: 'La lettre H. Hôtel.', tricky: 'Se dice «ash», y dentro de las palabras casi nunca suena: hôtel = «otél».' },
      { letter: 'I', name: 'i', ipa: 'i', word: 'Île', wordEs: 'isla', say: 'La lettre I. Île.' },
      { letter: 'J', name: 'zhi', ipa: 'ʒi', word: 'Jour', wordEs: 'día', say: 'La lettre J. Jour.', tricky: 'La J se dice «zhi». No la confundas con la G («zhe») ni con la jota española.' },
      { letter: 'K', name: 'ka', ipa: 'ka', word: 'Kilo', wordEs: 'kilo', say: 'La lettre K. Kilo.' },
      { letter: 'L', name: 'el', ipa: 'ɛl', word: 'Lune', wordEs: 'luna', say: 'La lettre L. Lune.' },
      { letter: 'M', name: 'em', ipa: 'ɛm', word: 'Maison', wordEs: 'casa', say: 'La lettre M. Maison.' },
      { letter: 'N', name: 'en', ipa: 'ɛn', word: 'Nuit', wordEs: 'noche', say: 'La lettre N. Nuit.' },
      { letter: 'O', name: 'o', ipa: 'o', word: 'Orange', wordEs: 'naranja', say: 'La lettre O. Orange.' },
      { letter: 'P', name: 'pe', ipa: 'pe', word: 'Pain', wordEs: 'pan', say: 'La lettre P. Pain.' },
      { letter: 'Q', name: 'kü', ipa: 'ky', word: 'Quatre', wordEs: 'cuatro', say: 'La lettre Q. Quatre.', tricky: 'La Q se dice «kü»: di «ki» con los labios de «u». En las palabras va con u y suena k: quatre = «katr».' },
      { letter: 'R', name: 'er', ipa: 'ɛʁ', word: 'Rouge', wordEs: 'rojo', say: 'La lettre R. Rouge.', tricky: 'Se dice «er», pero la r se hace en la garganta, como una j suave, sin que vibre la lengua.' },
      { letter: 'S', name: 'es', ipa: 'ɛs', word: 'Soleil', wordEs: 'sol', say: 'La lettre S. Soleil.' },
      { letter: 'T', name: 'te', ipa: 'te', word: 'Table', wordEs: 'mesa', say: 'La lettre T. Table.' },
      { letter: 'U', name: 'ü', ipa: 'y', word: 'Une', wordEs: 'una', say: 'La lettre U. Une.', tricky: 'La U se dice «ü»: labios de «u» diciendo «i». Es distinta de ou, que suena como nuestra u.' },
      { letter: 'V', name: 've', ipa: 've', word: 'Vélo', wordEs: 'bici', say: 'La lettre V. Vélo.', tricky: 'Se dice «ve» y no suena como la B: los dientes de arriba tocan el labio de abajo.' },
      { letter: 'W', name: 'dubl-ve', ipa: 'dubləve', word: 'Wagon', wordEs: 'vagón', say: 'La lettre W. Wagon.', tricky: 'La W se dice «dubl-ve», o sea «doble v». Casi solo aparece en palabras de otros idiomas.' },
      { letter: 'X', name: 'iks', ipa: 'iks', word: 'Taxi', wordEs: 'taxi', say: 'La lettre X. Taxi.' },
      { letter: 'Y', name: 'i grek', ipa: 'iɡʁɛk', word: 'Yaourt', wordEs: 'yogur', say: 'La lettre Y. Yaourt.' },
      { letter: 'Z', name: 'zed', ipa: 'zɛd', word: 'Zéro', wordEs: 'cero', say: 'La lettre Z. Zéro.', tricky: 'Se dice «zed», y suena como una s que zumba, nunca como la z de España.' },
      ],
      tip: 'Las fichas con **¡ojo!** son las que más confunden a quien habla español. El truco de oro: **G = «zhe»** y **J = «zhi»**.',
    },
    {
      title: 'Las vocales',
      body: 'Las vocales son **a, e, i, o, u** y también **y**. La a, la i y la o suenan como en español, pero hay tres sonidos nuevos que conviene dominar desde el principio:',
      points: [
        '**e** sin acento suena «ö» (*le, je, de*), y al final de la palabra no suena: *table* = «tabl».',
        '**u** suena «ü»: labios de «u» diciendo «i» (*tu, une, rue*).',
        '**ou**, dos letras juntas, suena como nuestra u (*vous, rouge*).',
      ],
      examples: [
        ex('le, je, de', 'el, yo, de'),
        ex('tu, une, rue', 'tú, una, calle'),
        ex('vous, nous, rouge', 'usted, nosotros, rojo'),
        ex('tu, tout', 'tú, todo (escucha la diferencia)'),
      ],
      tip: 'Si dices *tout* («tu») cuando quieres decir *tu* («tü»), cambias la palabra. Practica la pareja **tu / tout** en voz alta.',
    },
    {
      title: 'Los acentos al deletrear',
      body: 'Al deletrear en francés hay que decir **también el acento**, justo después de la letra. Un nombre sin su acento está mal escrito.',
      table: {
        head: ['Se escribe', 'Al deletrear se dice', 'Ejemplo'],
        rows: [
          ['**é**', '*e accent aigu* («ö aksã tegü»)', '`café`'],
          ['**è**', '*e accent grave* («ö aksã grav»)', '`mère`'],
          ['**ê**', '*e accent circonflexe*', '`forêt`'],
          ['**ç**', '*c cédille* («se sedíi»)', '`ça`'],
          ['**ë**, **ï**', '*e tréma*, *i tréma*', '`Noël`'],
        ],
      },
      examples: [
        ex('Café: C, A, F, E accent aigu.', 'Café se deletrea con E y acento agudo.'),
        ex("C'est avec un accent?", '¿Es con acento?'),
      ],
      tip: 'Las mayúsculas también llevan acento en francés: *ÉCOLE*, *Élodie*.',
    },
    {
      title: "Deletrear: Comment ça s'écrit?",
      body: "Para pedir que alguien deletree se dice **Comment ça s'écrit?** (¿Cómo se escribe?) o **Vous pouvez épeler?** (¿Puede deletrear?). Para una letra repetida se dice **deux**: *Anne* = A, **deux N**, E. Pulsa el altavoz de cada nombre y mira cómo se encienden las letras.",
      spell: [
        { word: 'Lucie', parts: ['L', 'U', 'C', 'I', 'E'], say: 'Lucie. L, U, C, I, E.', es: 'un nombre' },
        { word: 'Anne', parts: ['A', 'deux N', 'E'], say: 'Anne. A, deux N, E.', es: 'un nombre con letra doble' },
        { word: 'Gérard', parts: ['G', 'E accent aigu', 'R', 'A', 'R', 'D'], say: 'Gérard. G, E accent aigu, R, A, R, D.', es: 'un nombre con acento' },
        { word: 'Jacques', parts: ['J', 'A', 'C', 'Q', 'U', 'E', 'S'], say: 'Jacques. J, A, C, Q, U, E, S.', es: 'un nombre con J y Q' },
      ],
      examples: [
        ex('Quel est votre nom?', '¿Cuál es su apellido?'),
        ex("Comment ça s'écrit?", '¿Cómo se escribe?'),
        ex('Vous pouvez épeler votre prénom?', '¿Puede deletrear su nombre?'),
        ex('Avec deux L?', '¿Con dos L?'),
      ],
      tip: '**majuscule** = mayúscula; **minuscule** = minúscula.',
    },
    {
      title: 'Correos: arobase y point',
      body: 'Al dictar un correo o una página web, los símbolos también tienen nombre.',
      table: {
        head: ['Símbolo', 'Se dice', 'Suena'],
        rows: [
          ['**@**', '`arobase`', '«arobás»'],
          ['**.**', '`point`', '«puẽ»'],
          ['**_**', '`tiret bas`', '«tiré ba»'],
          ['**-**', '`tiret`', '«tiré»'],
          ['**/**', '`slash`', '«slash»'],
        ],
      },
      examples: [
        ex("C'est lucie arobase mail point fr.", 'Es lucie@mail.fr'),
        ex('Tout en minuscules.', 'Todo en minúsculas.'),
      ],
      tip: 'En francés la arroba se llama **arobase**, no «arroba».',
    },
  ],
  vocab: vocab(`
    la lettre | la letra | Comment s'écrit cette lettre?
    l'alphabet | el abecedario | L'alphabet a vingt-six lettres.
    épeler | deletrear | Vous pouvez épeler votre nom?
    la voyelle | la vocal | E est une voyelle.
    la consonne | la consonante | B et C sont des consonnes.
    la majuscule | la letra mayúscula | Un nom commence par une majuscule.
    la minuscule | la letra minúscula | Mon e-mail est en minuscules.
    l'accent | el acento | Il y a un accent sur le e.
    arobase | arroba (@) | lucie arobase mail point fr
    le point | el punto | mail point fr
    le nom | el apellido | Quel est votre nom?
    le prénom | el nombre de pila | Mon prénom est Lucie.
    s'écrire | escribirse | Comment ça s'écrit?
  `),
  practice: [
    mc('¿Cómo se llama la letra **G** en francés?', ['«zhe»', '«zhi»', '«ge»', '«je»']),
    mc('¿Cómo se llama la letra **J** en francés?', ['«zhi»', '«zhe»', '«jota»', '«ye»']),
    match(
      [
        ['E', '«ö»'],
        ['U', '«ü»'],
        ['H', '«ash»'],
        ['R', '«er» en la garganta'],
      ],
      'Une cada letra con su nombre en francés',
    ),
    mc('¿Qué letra se dice «kü»?', ['Q', 'K', 'U', 'C']),
    mc('La letra **W** se dice…', ['«dubl-ve»', '«doble u»', '«ve»', '«uve»']),
    fill('Vous pouvez ___ votre nom? (deletrear)', ['épeler', 'epeler']),
    fill('Anne = A, ___ N, E.', 'deux'),
    mc('Al deletrear, la **é** se dice…', ['e accent aigu', 'e accent grave', 'e cédille', 'e tréma']),
    order("Comment ça s'écrit?", '¿Cómo se escribe?'),
    listen('Vous pouvez épeler?'),
  ],
  exam: [
    mc('¿Qué letra se dice «zhi»?', ['J', 'G', 'I', 'Y']),
    mc('¿Qué letra se dice «ash»?', ['H', 'A', 'S', 'X']),
    mc('¿Cómo se llama la **Y** en francés?', ['«i grek»', '«uái»', '«ye»', '«i»']),
    mc('Alguien deletrea: «el, ü, se, i, ö». ¿Qué nombre es?', ['Lucie', 'Lucia', 'Luisa', 'Lucas']),
    mc('Alguien deletrea: «zhe, a, be, er, i, ö, el». ¿Qué nombre es?', ['Gabriel', 'Jabriel', 'Gabriela', 'Gabrielle']),
    mc('Al deletrear, la **ç** se dice…', ['c cédille', 'c accent', 'c tréma', 'c aigu']),
    fill('Mon e-mail: lucie ___ mail point fr (@)', 'arobase'),
    fill('lucie@mail.fr = lucie arobase mail ___ fr', 'point'),
    fill('Philippe = P, H, I, L, I, ___ P, E.', 'deux'),
    match([
      ['é', 'accent aigu'],
      ['è', 'accent grave'],
      ['ç', 'cédille'],
      ['ë', 'tréma'],
    ]),
    order('Vous pouvez épeler votre nom?', '¿Puede deletrear su apellido?'),
    listen('Mon prénom est Lucie.'),
  ],
};
