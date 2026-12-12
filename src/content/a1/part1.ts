import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part1: Unit[] = [
  {
    id: 'a1-hello',
    level: 'A1',
    title: 'Hello! Greetings and the alphabet',
    titleEs: 'Saludos, presentaciones y el abecedario',
    category: 'skills',
    summary: 'Saludar, despedirse, presentarse y deletrear',
    goal: 'Saludar, decir tu nombre, preguntar cómo está alguien y deletrear palabras.',
    lesson: [
      {
        title: 'Saludar y despedirse',
        body: 'En inglés hay saludos **formales** e **informales**. *Hi* y *Hey* son informales; *Good morning* es más formal. Para despedirte usa *Goodbye* o, de forma informal, *Bye* y *See you*.',
        table: {
          head: ['Momento', 'Saludo', 'Uso'],
          rows: [
            ['Cualquier momento', '`Hello` / `Hi`', 'neutro / informal'],
            ['Mañana (hasta 12:00)', '`Good morning`', 'formal'],
            ['Tarde (12:00–18:00)', '`Good afternoon`', 'formal'],
            ['Noche (al llegar)', '`Good evening`', 'formal'],
            ['Noche (al irte o dormir)', '`Good night`', 'despedida'],
          ],
        },
        tip: '*Good night* **no** es un saludo: solo se usa para despedirse por la noche o antes de dormir.',
      },
      {
        title: 'Presentarte',
        body: 'Para decir tu nombre usa *My name is…* o *I\'m…*. Para preguntar el nombre de alguien: *What\'s your name?*. Cuando conoces a alguien se dice *Nice to meet you*, y se responde *Nice to meet you too*.',
        examples: [
          ex("Hi! I'm Laura.", '¡Hola! Soy Laura.'),
          ex("What's your name?", '¿Cómo te llamas?'),
          ex('My name is Daniel.', 'Me llamo Daniel.'),
          ex('Nice to meet you.', 'Mucho gusto.'),
          ex('How are you? — I\'m fine, thanks. And you?', '¿Cómo estás? — Bien, gracias. ¿Y tú?'),
        ],
      },
      {
        title: 'El abecedario',
        body: 'Las letras en inglés se pronuncian distinto que en español. Practica las más difíciles: **A** /ei/, **E** /i:/, **I** /ai/, **G** /dʒi:/, **J** /dʒei/, **H** /eitʃ/, **R** /a:r/, **W** /ˈdʌbəlju:/, **Y** /wai/, **Z** /zi:/ (EE. UU.) o /zed/ (Reino Unido).',
        points: [
          'Para pedir que deletreen: *How do you spell that?*',
          'Para letras dobles se dice *double*: *Anna* = A, double N, A.',
          'La **@** se dice *at* y el punto **.** se dice *dot* en correos electrónicos.',
        ],
        tip: 'Error típico: confundir **E** (se dice /i:/) con **I** (se dice /ai/). ¡Son al revés que en español!',
      },
    ],
    vocab: vocab(`
      hello | hola | Hello, how are you?
      goodbye | adiós | Goodbye, see you tomorrow.
      good morning | buenos días | Good morning, everyone!
      good afternoon | buenas tardes | Good afternoon, Mr. Smith.
      good evening | buenas noches (al llegar) | Good evening, welcome to the hotel.
      good night | buenas noches (al irse) | Good night, sleep well.
      name | nombre | My name is Ana.
      nice to meet you | mucho gusto | Nice to meet you, Tom.
      please | por favor | Can you repeat, please?
      thank you / thanks | gracias | Thank you very much.
      sorry | perdón / lo siento | Sorry, I don't understand.
      excuse me | disculpe | Excuse me, what's your name?
      see you later | hasta luego | See you later, Mike!
      spell | deletrear | How do you spell your name?
      fine | bien | I'm fine, thanks.
    `),
    practice: [
      mc('It is 9:00 a.m. You arrive at work. You say:', ['Good morning', 'Good night', 'Good evening', 'Goodbye']),
      mc('Someone says: *Nice to meet you.* You answer:', ['Nice to meet you too.', 'Good night.', "I'm 20.", 'Yes, please.']),
      mc('¿Cómo se pregunta "¿Cómo te llamas?"', ["What's your name?", 'How are you?', 'Where are you from?', 'How old are you?']),
      fill("Hi! My ___ is Carlos.", 'name'),
      fill('How ___ you? — Fine, thanks.', 'are'),
      fill("— How do you ___ your name? (deletreas) — M-A-R-I-A.", 'spell'),
      match([
        ['Hello', 'Hola'],
        ['Goodbye', 'Adiós'],
        ['Thank you', 'Gracias'],
        ['Please', 'Por favor'],
        ['Sorry', 'Lo siento'],
      ]),
      order("What's your name?", '¿Cómo te llamas?'),
      mc('La letra **E** en inglés suena como la letra española…', ['i (como en "sí")', 'ai (como en "hay")', 'e (como en "mesa")', 'ei (como en "rey")']),
      listen('Nice to meet you.'),
    ],
    exam: [
      mc('It is 10:00 p.m. and you are going to bed. You say:', ['Good night', 'Good evening', 'Good afternoon', 'Good morning']),
      mc('It is 3:00 p.m. You meet your teacher. You say:', ['Good afternoon', 'Good morning', 'Good night', 'Good evening']),
      mc('— How are you? — …', ["I'm fine, thanks.", "I'm Laura.", 'Nice to meet you.', 'My name is Laura.']),
      mc('¿Cuál es el saludo más **informal**?', ['Hi', 'Good morning', 'Good evening', 'Good afternoon']),
      fill("Hi, ___ Pedro. (= I am)", ["I'm", 'I am']),
      fill('Nice to ___ you.', 'meet'),
      fill('Thank ___ very much!', 'you'),
      fill('___ me, where is the bank? (Disculpe)', 'Excuse'),
      order('My name is Sofia.', 'Me llamo Sofía.'),
      match([
        ['Good morning', 'Buenos días'],
        ['See you later', 'Hasta luego'],
        ['Excuse me', 'Disculpe'],
        ['Nice to meet you', 'Mucho gusto'],
      ]),
      mc('¿Cómo se deletrea "Anna" en inglés?', ['A, double N, A', 'A, N, A', 'A, two N, A', 'A, N, N, A, double']),
      listen('How are you today?'),
    ],
  },
  {
    id: 'a1-numbers',
    level: 'A1',
    title: 'Numbers, days, months and dates',
    titleEs: 'Números, días, meses y fechas',
    category: 'vocabulary',
    summary: 'Números del 0 al 1000, días de la semana, meses y edades',
    goal: 'Decir números, tu edad, tu teléfono y las fechas del calendario.',
    lesson: [
      {
        title: 'Números del 0 al 20',
        body: '0 *zero*, 1 *one*, 2 *two*, 3 *three*, 4 *four*, 5 *five*, 6 *six*, 7 *seven*, 8 *eight*, 9 *nine*, 10 *ten*, 11 *eleven*, 12 *twelve*, 13 *thirteen*, 14 *fourteen*, 15 *fifteen*, 16 *sixteen*, 17 *seventeen*, 18 *eighteen*, 19 *nineteen*, 20 *twenty*.',
        tip: 'Cuidado con **-teen** y **-ty**: *thirteen* (13) se acentúa al final: thir-**TEEN**; *thirty* (30) al principio: **THIR**-ty.',
      },
      {
        title: 'Decenas, centenas y miles',
        points: [
          '20 *twenty*, 30 *thirty*, 40 *forty* (¡sin u!), 50 *fifty*, 60 *sixty*, 70 *seventy*, 80 *eighty*, 90 *ninety*.',
          'Los compuestos llevan guion: 21 *twenty-one*, 45 *forty-five*, 99 *ninety-nine*.',
          '100 *a/one hundred*, 250 *two hundred **and** fifty* (en inglés británico se dice *and*).',
          '1,000 *a/one thousand*. En inglés los miles se separan con **coma** y los decimales con **punto**: 1,500.75.',
          'Para teléfonos se dicen los dígitos uno a uno, y el 0 se dice *oh* o *zero*.',
        ],
      },
      {
        title: 'Días y meses',
        body: 'Los días y los meses se escriben **siempre con mayúscula** en inglés.',
        table: {
          head: ['Días', 'Meses'],
          rows: [
            ['Monday (lunes)', 'January, February, March'],
            ['Tuesday (martes)', 'April, May, June'],
            ['Wednesday (miércoles)', 'July, August, September'],
            ['Thursday (jueves)', 'October, November, December'],
            ['Friday (viernes)', ''],
            ['Saturday / Sunday (sábado / domingo)', ''],
          ],
        },
      },
      {
        title: 'La edad y las fechas',
        body: 'La edad se dice con el verbo **be**, no con "tener": *I am 25 (years old)*. Para fechas se usan los números **ordinales**: *first, second, third, fourth, fifth… twentieth, twenty-first*.',
        examples: [
          ex("I'm twenty-five years old.", 'Tengo veinticinco años.'),
          ex('How old are you?', '¿Cuántos años tienes?'),
          ex('My birthday is on May 3rd.', 'Mi cumpleaños es el 3 de mayo.'),
          ex("Today is Monday, the first of June.", 'Hoy es lunes, primero de junio.'),
        ],
        tip: 'Nunca digas *I have 25 years*. Lo correcto es *I am 25*.',
      },
    ],
    vocab: vocab(`
      Monday | lunes
      Tuesday | martes
      Wednesday | miércoles
      Thursday | jueves
      Friday | viernes
      Saturday | sábado
      Sunday | domingo
      week | semana | There are seven days in a week.
      month | mes | My favourite month is July.
      year | año | Happy new year!
      today | hoy | Today is Friday.
      tomorrow | mañana | See you tomorrow.
      yesterday | ayer | Yesterday was Sunday.
      birthday | cumpleaños | When is your birthday?
      weekend | fin de semana | I love the weekend.
      first | primero | January is the first month.
    `),
    practice: [
      mc('15 se escribe:', ['fifteen', 'fifty', 'fiveteen', 'fivety']),
      mc('40 se escribe:', ['forty', 'fourty', 'fourteen', 'fortee']),
      mc('¿Qué día va después de *Tuesday*?', ['Wednesday', 'Thursday', 'Monday', 'Friday']),
      mc('¿Cómo dices "Tengo 30 años"?', ["I'm thirty years old.", 'I have thirty years.', 'I have thirty years old.', 'I am thirty years.']),
      fill('How ___ are you? — I\'m 18.', 'old'),
      mc('December is the ___ month of the year. (12.º)', ['twelfth', 'twelve', 'twentieth', 'twoth']),
      fill('Saturday and Sunday are the ___. (fin de semana)', 'weekend'),
      match([
        ['12', 'twelve'],
        ['20', 'twenty'],
        ['13', 'thirteen'],
        ['30', 'thirty'],
        ['100', 'one hundred'],
      ]),
      order('My birthday is in April.', 'Mi cumpleaños es en abril.'),
      listen('Today is Wednesday.'),
    ],
    exam: [
      mc('19 se escribe:', ['nineteen', 'ninety', 'nineten', 'ninteen']),
      mc('80 se escribe:', ['eighty', 'eightty', 'eighteen', 'aighty']),
      mc('¿Qué mes va antes de *March*?', ['February', 'April', 'January', 'May']),
      mc('3.º en inglés es…', ['third', 'three', 'threeth', 'thirth']),
      mc('¿Cuál está bien escrito?', ['Monday', 'monday', 'MONDAY day', 'Mondey']),
      fill("I ___ 40 years old.", ['am', "'m"]),
      fill('The day after Thursday is ___.', 'Friday'),
      fill('There are seven days in a ___. (semana)', 'week'),
      fill('65 = sixty-___', 'five'),
      match([
        ['first', '1st'],
        ['second', '2nd'],
        ['third', '3rd'],
        ['fifth', '5th'],
      ]),
      order('How old is your brother?', '¿Cuántos años tiene tu hermano?'),
      listen('My birthday is in July.'),
    ],
  },
  {
    id: 'a1-to-be',
    level: 'A1',
    title: 'The verb "to be" and subject pronouns',
    titleEs: 'El verbo "to be" y los pronombres personales',
    category: 'grammar',
    summary: 'I am, you are, he is… forma afirmativa y contracciones',
    goal: 'Decir quién eres, cómo eres, de dónde eres y cómo te sientes.',
    lesson: [
      {
        title: 'Los pronombres personales',
        body: 'En inglés **siempre** hay que poner el sujeto: no se puede decir solo *is happy*, hay que decir *She is happy*.',
        table: {
          head: ['Inglés', 'Español'],
          rows: [
            ['I', 'yo (siempre con mayúscula)'],
            ['you', 'tú / usted / ustedes'],
            ['he', 'él'],
            ['she', 'ella'],
            ['it', 'eso / ello (cosas y animales)'],
            ['we', 'nosotros / nosotras'],
            ['they', 'ellos / ellas'],
          ],
        },
      },
      {
        title: 'To be = ser y estar',
        body: 'El verbo **to be** significa **ser** y **estar** a la vez. Tiene tres formas en presente: **am**, **is** y **are**.',
        table: {
          head: ['Forma completa', 'Contracción'],
          rows: [
            ['I **am**', "I'm"],
            ['You **are**', "You're"],
            ['He / She / It **is**', "He's / She's / It's"],
            ['We **are**', "We're"],
            ['They **are**', "They're"],
          ],
        },
        examples: [
          ex("I'm a student.", 'Soy estudiante.'),
          ex('She is tired.', 'Ella está cansada.'),
          ex("We're from Mexico.", 'Somos de México.'),
          ex("It's cold today.", 'Hace frío hoy.'),
          ex("They're my friends.", 'Son mis amigos.'),
        ],
      },
      {
        title: 'Usos de "to be"',
        points: [
          'Nombre y profesión: *I am Ana. I am a doctor.*',
          'Nacionalidad y origen: *He is Spanish. He is from Madrid.*',
          'Edad: *She is 12.*',
          'Estados y sentimientos: *We are hungry. They are happy.*',
          'Descripción: *The house is big.*',
          'Tiempo y clima: *It is sunny.*',
        ],
        tip: 'Con profesiones en singular se usa **a/an**: *She is **a** teacher*, no *She is teacher*.',
      },
    ],
    vocab: vocab(`
      student | estudiante | I'm a student.
      teacher | profesor/a | She is a teacher.
      friend | amigo/a | He is my friend.
      happy | feliz / contento | We are happy.
      sad | triste | Why are you sad?
      tired | cansado | I'm very tired.
      hungry | hambriento | Are you hungry?
      thirsty | sediento | The dog is thirsty.
      cold | frío | It's cold today.
      hot | caliente / calor | It's very hot in summer.
      married | casado | They are married.
      single | soltero | I'm single.
      busy | ocupado | She is busy now.
      late | tarde / retrasado | You are late!
    `),
    practice: [
      mc('I ___ a student.', ['am', 'is', 'are', 'be']),
      mc('She ___ from Colombia.', ['is', 'am', 'are', 'be']),
      mc('They ___ my parents.', ['are', 'is', 'am', 'be']),
      mc('¿Qué pronombre usas para hablar de un perro?', ['it', 'he', 'they', 'we']),
      fill('We ___ hungry.', ['are', "'re"]),
      fill('My brother ___ 15 years old.', ['is', "'s"]),
      fill('___ is a doctor. (Ella)', 'She'),
      match([
        ['I am', "I'm"],
        ['you are', "you're"],
        ['she is', "she's"],
        ['they are', "they're"],
        ['it is', "it's"],
      ]),
      order('She is a good teacher.', 'Ella es una buena maestra.'),
      listen("We're very happy today."),
    ],
    exam: [
      mc('You ___ late!', ['are', 'is', 'am', 'be']),
      mc('It ___ cold today.', ['is', 'are', 'am', 'be']),
      mc('Elige la frase correcta:', ['He is a doctor.', 'He is doctor.', 'Is a doctor.', 'He are a doctor.']),
      mc('Elige la frase correcta:', ['I am 20 years old.', 'I have 20 years.', 'I am 20 years.', 'I has 20 years old.']),
      mc('"Nosotros estamos cansados" =', ['We are tired.', 'We is tired.', 'Are tired.', 'They are tired.']),
      fill('My friends ___ from Peru.', ['are', "'re"]),
      fill('I ___ very busy today.', ['am', "'m"]),
      fill('The book ___ on the table.', ['is', "'s"]),
      fill('Tom and I ___ married.', ['are', "'re"]),
      match([
        ['we', 'nosotros'],
        ['they', 'ellos'],
        ['she', 'ella'],
        ['he', 'él'],
      ]),
      order('They are my best friends.', 'Son mis mejores amigos.'),
      listen('He is a teacher.'),
    ],
  },
  {
    id: 'a1-to-be-questions',
    level: 'A1',
    title: '"To be": negatives and questions',
    titleEs: '"To be": negaciones y preguntas',
    category: 'grammar',
    summary: "I'm not, Is she…?, respuestas cortas y preguntas con Wh-",
    goal: 'Hacer preguntas personales y responder en negativo con el verbo "to be".',
    lesson: [
      {
        title: 'La negación',
        body: 'Para negar se añade **not** después de *am / is / are*. Es muy común usar contracciones.',
        table: {
          head: ['Completa', 'Contracción'],
          rows: [
            ['I am not', "I'm not"],
            ['You are not', "You aren't / You're not"],
            ['He is not', "He isn't / He's not"],
            ['We are not', "We aren't / We're not"],
            ['They are not', "They aren't / They're not"],
          ],
        },
        tip: 'No existe *I amn\'t*. Lo correcto es **I\'m not**.',
      },
      {
        title: 'Preguntas: el verbo va primero',
        body: 'Para preguntar se **invierte** el orden: el verbo va antes que el sujeto.',
        examples: [
          ex('You are Mexican. → Are you Mexican?', 'Eres mexicano. → ¿Eres mexicano?'),
          ex('Is she your sister?', '¿Es ella tu hermana?'),
          ex('Are they at home?', '¿Están en casa?'),
          ex('Am I late?', '¿Llego tarde?'),
        ],
      },
      {
        title: 'Respuestas cortas',
        body: 'En inglés es natural contestar con respuestas cortas. En la respuesta **afirmativa no se contrae**: *Yes, I am* (no *Yes, I\'m*).',
        table: {
          head: ['Pregunta', 'Sí', 'No'],
          rows: [
            ['Are you tired?', 'Yes, I am.', "No, I'm not."],
            ['Is he a student?', 'Yes, he is.', "No, he isn't."],
            ['Are they friends?', 'Yes, they are.', "No, they aren't."],
          ],
        },
      },
      {
        title: 'Preguntas con palabras interrogativas',
        body: 'La palabra interrogativa va al principio: **Wh- + be + sujeto**.',
        examples: [
          ex('Where are you from?', '¿De dónde eres?'),
          ex('What is your job?', '¿Cuál es tu trabajo?'),
          ex('How old is your son?', '¿Cuántos años tiene tu hijo?'),
          ex('Who is that man?', '¿Quién es ese hombre?'),
        ],
      },
    ],
    vocab: vocab(`
      where | dónde | Where are you from?
      what | qué / cuál | What is your phone number?
      who | quién | Who is she?
      how | cómo | How are you?
      how old | cuántos años | How old are you?
      from | de (origen) | I'm from Chile.
      job | trabajo | What's your job?
      phone number | número de teléfono | What's your phone number?
      address | dirección | What's your address?
      email address | correo electrónico | My email address is ana@mail.com.
      at home | en casa | Are you at home?
      at work | en el trabajo | She isn't at work today.
    `),
    practice: [
      mc('___ you a teacher?', ['Are', 'Is', 'Am', 'Do']),
      mc('— Is she your sister? — Yes, ___.', ['she is', "she's", 'is she', 'she are']),
      mc('He ___ at home. He is at work.', ["isn't", "aren't", "amn't", 'not']),
      mc('¿Cuál es la negación correcta de *I am*?', ["I'm not", "I amn't", "I isn't", "I aren't"]),
      fill('___ is your name? (Cuál)', 'What'),
      fill('Where ___ they from?', 'are'),
      fill("— Are you tired? — No, I ___.", ["'m not", 'am not']),
      order('Where are you from?', '¿De dónde eres?'),
      match([
        ['Where', 'Dónde'],
        ['Who', 'Quién'],
        ['What', 'Qué'],
        ['How', 'Cómo'],
      ]),
      listen('Is he your brother?'),
    ],
    exam: [
      mc('___ he from Canada?', ['Is', 'Are', 'Am', 'Be']),
      mc('— Are you students? — Yes, ___.', ['we are', "we're", 'are we', 'we is']),
      mc('They ___ married. They are single.', ["aren't", "isn't", "amn't", "don't"]),
      mc('___ old is your daughter?', ['How', 'What', 'Who', 'Where']),
      mc('Elige la pregunta correcta:', ['Is your father a doctor?', 'Your father is a doctor?', 'Is a doctor your father is?', 'Are your father a doctor?']),
      fill('— Is it cold today? — No, it ___.', ["isn't", 'is not']),
      fill('___ is that woman? — She is my teacher.', 'Who'),
      fill('I ___ hungry. I just ate. (negativo)', ["'m not", 'am not']),
      fill('___ you at home now?', 'Are'),
      order('What is your phone number?', '¿Cuál es tu número de teléfono?'),
      match([
        ['Are you OK?', 'Yes, I am.'],
        ['Is she here?', "No, she isn't."],
        ['Where is he from?', "He's from Italy."],
        ['How old are you?', "I'm 22."],
      ]),
      listen('Where is your office?'),
    ],
  },
  {
    id: 'a1-countries',
    level: 'A1',
    title: 'Countries, nationalities and languages',
    titleEs: 'Países, nacionalidades e idiomas',
    category: 'vocabulary',
    summary: 'Mexico/Mexican, Spain/Spanish… y hablar de tu origen',
    goal: 'Decir de dónde eres, tu nacionalidad y qué idiomas hablas.',
    lesson: [
      {
        title: 'País y nacionalidad',
        body: 'En inglés los países, las nacionalidades y los idiomas se escriben **siempre con mayúscula**: *Mexico, Mexican, Spanish*.',
        table: {
          head: ['País', 'Nacionalidad', 'Idioma'],
          rows: [
            ['Mexico', 'Mexican', 'Spanish'],
            ['Spain', 'Spanish', 'Spanish'],
            ['the United States (USA)', 'American', 'English'],
            ['the United Kingdom (UK)', 'British', 'English'],
            ['Brazil', 'Brazilian', 'Portuguese'],
            ['France', 'French', 'French'],
            ['Germany', 'German', 'German'],
            ['Italy', 'Italian', 'Italian'],
            ['China', 'Chinese', 'Chinese (Mandarin)'],
            ['Japan', 'Japanese', 'Japanese'],
          ],
        },
      },
      {
        title: 'Patrones de nacionalidades',
        points: [
          '**-an / -ian**: Mexican, American, Colombian, Brazilian, Italian, Canadian, Argentinian.',
          '**-ish**: Spanish, British, English, Irish, Turkish, Polish.',
          '**-ese**: Chinese, Japanese, Portuguese, Vietnamese.',
          'Irregulares: French, Greek, Dutch (Países Bajos), Swiss.',
        ],
      },
      {
        title: 'Hablar de tu origen',
        examples: [
          ex("I'm from Argentina. I'm Argentinian.", 'Soy de Argentina. Soy argentino.'),
          ex('Where are you from?', '¿De dónde eres?'),
          ex('She speaks English and French.', 'Ella habla inglés y francés.'),
          ex('What languages do you speak?', '¿Qué idiomas hablas?'),
        ],
        tip: 'Algunos países llevan **the**: *the United States, the United Kingdom, the Netherlands, the Philippines*.',
      },
    ],
    vocab: vocab(`
      country | país | Mexico is a big country.
      nationality | nacionalidad | What's your nationality?
      language | idioma | English is an international language.
      speak | hablar (un idioma) | I speak Spanish.
      city | ciudad | Monterrey is a big city.
      capital | capital | Paris is the capital of France.
      Mexican | mexicano
      American | estadounidense
      British | británico
      Spanish | español (nacionalidad e idioma)
      French | francés
      German | alemán
      Japanese | japonés
      Brazilian | brasileño
      Canadian | canadiense
    `),
    practice: [
      mc('Pedro is from Mexico. He is ___.', ['Mexican', 'Mexico', 'Mexicano', 'Mexish']),
      mc('Yuki is from Japan. She is ___.', ['Japanese', 'Japan', 'Japanish', 'Japanian']),
      mc('In Brazil they speak ___.', ['Portuguese', 'Brazilian', 'Spanish', 'Brazilish']),
      mc('¿Cuál está bien escrito?', ['I speak English.', 'I speak english.', 'i speak English.', 'I speak inglish.']),
      fill('Hans is from Germany. He is ___.', 'German'),
      fill('Marie is from France. She speaks ___.', 'French'),
      fill('— Where are you ___? — I\'m from Peru.', 'from'),
      match([
        ['Italy', 'Italian'],
        ['China', 'Chinese'],
        ['Spain', 'Spanish'],
        ['Canada', 'Canadian'],
        ['the UK', 'British'],
      ]),
      order('What languages do you speak?', '¿Qué idiomas hablas?'),
      listen("I'm from Mexico. I'm Mexican."),
    ],
    exam: [
      mc('John is from the USA. He is ___.', ['American', 'USA', 'United', 'Americish']),
      mc('In Argentina people speak ___.', ['Spanish', 'Argentinian', 'English', 'Argentinish']),
      mc('Luca is from Italy. He is ___.', ['Italian', 'Italish', 'Italy', 'Italese']),
      mc('¿Cuál lleva *the*?', ['the United Kingdom', 'the Mexico', 'the Japan', 'the France']),
      mc('Elige la frase correcta:', ['She is Brazilian.', 'She is brazilian.', 'She is Brazil.', 'She is a Brazil.']),
      fill('Li is from China. He speaks ___.', ['Chinese', 'Mandarin']),
      fill('Emma is from the UK. She is ___.', ['British', 'English']),
      fill('Paris is the ___ of France.', 'capital'),
      fill('My ___ is Colombian. (nacionalidad)', 'nationality'),
      match([
        ['Japan', 'Japanese'],
        ['Germany', 'German'],
        ['France', 'French'],
        ['Brazil', 'Brazilian'],
      ]),
      order('Where is your teacher from?', '¿De dónde es tu profesor?'),
      listen('She speaks English and Spanish.'),
    ],
  },
];
