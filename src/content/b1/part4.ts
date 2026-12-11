import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part4: Unit[] = [
  {
    id: 'b1-so-such-too-enough',
    level: 'B1',
    title: 'So, such, too and enough',
    titleEs: 'So, such, too y enough',
    category: 'grammar',
    summary: "It was so hot that…; such a nice day; too young to; old enough to",
    goal: 'Intensificar y expresar exceso o suficiencia.',
    lesson: [
      {
        title: 'so y such (tan / tanto)',
        table: {
          head: ['Estructura', 'Ejemplo'],
          rows: [
            ['**so** + adjetivo / adverbio', 'The film was **so** boring.'],
            ['**such (a/an)** + (adjetivo) + sustantivo', "It was **such a** boring film. They're **such** nice people."],
            ['so / such … **that** (resultado)', 'It was **so** cold **that** we stayed inside.'],
            ['**so much / so many** + sustantivo', "There were **so many** people!"],
          ],
        },
        tip: '*such a nice day* ✓ / *a such nice day* ✗ / *so nice day* ✗.',
      },
      {
        title: 'too y enough',
        points: [
          '**too** + adjetivo = demasiado (problema): *This coffee is **too hot** to drink.*',
          'adjetivo + **enough** = suficientemente: *He isn\'t **old enough** to drive.*',
          '**enough** + sustantivo: *We don\'t have **enough money**.*',
          'Con persona: *too difficult **for me** to understand*.',
        ],
        examples: [
          ex("I'm too tired to go out.", 'Estoy demasiado cansado para salir.'),
          ex("The room isn't big enough for a party.", 'La habitación no es lo bastante grande para una fiesta.'),
          ex('She speaks too fast for me to understand.', 'Habla demasiado rápido para que yo la entienda.'),
        ],
        tip: 'Posición: **enough** va **después** del adjetivo (*tall enough*) pero **antes** del sustantivo (*enough time*).',
      },
    ],
    vocab: vocab(`
      so | tan
      such | tal / tan
      too | demasiado
      enough | suficiente
      crowded | abarrotado
      spicy | picante
      tight | apretado
      loose | flojo / holgado
      mature | maduro
      complicated | complicado
      awful | horrible
      amazing | increíble
    `),
    practice: [
      mc('It was ___ a beautiful day that we went to the beach.', ['such', 'so', 'too', 'very']),
      mc('This salsa is ___ spicy for me!', ['too', 'enough', 'such', 'so much']),
      mc("She isn't ___ to watch that film. She's only 10.", ['old enough', 'enough old', 'too old', 'so old']),
      mc("We don't have ___ for everyone.", ['enough chairs', 'chairs enough', 'too chairs', 'so chairs']),
      fill('The exam was ___ difficult that nobody passed.', 'so'),
      fill("They're ___ nice people. I really like them.", 'such'),
      fill("There were so ___ people that we couldn't move.", 'many'),
      match([
        ['too', 'demasiado'],
        ['enough', 'suficiente'],
        ['so', 'tan'],
        ['such a', 'un(a) … tan'],
      ]),
      order("I'm too tired to go to the party.", 'Estoy demasiado cansado para ir a la fiesta.'),
      listen('It was such an amazing concert!'),
    ],
    exam: [
      mc('Elige la correcta:', ["It's such a good book.", "It's a such good book.", "It's so good book.", "It's such good a book."]),
      mc("These jeans are too ___. I can't breathe!", ['tight', 'loose', 'enough', 'big']),
      mc('He drives ___ fast that I get scared.', ['so', 'such', 'too much', 'enough']),
      mc("The box was too heavy ___ to lift.", ['for me', 'to me', 'for I', 'me']),
      mc('Elige la correcta:', ["He isn't tall enough to play basketball.", "He isn't enough tall to play basketball.", "He isn't too tall enough to play basketball.", "He isn't so tall to play basketball."]),
      fill('I had ___ much homework that I went to bed at midnight.', 'so'),
      fill("Is the water warm ___ to swim?", 'enough'),
      fill("It was ___ an awful day.", 'such'),
      fill("You're ___ young to get married! You're 16! (demasiado)", 'too'),
      match([
        ['crowded', 'abarrotado'],
        ['spicy', 'picante'],
        ['loose', 'holgado'],
        ['mature', 'maduro'],
      ]),
      order("We didn't have enough time to finish.", 'No tuvimos suficiente tiempo para terminar.'),
      listen('The music was so loud that I got a headache.'),
    ],
  },
  {
    id: 'b1-articles',
    level: 'B1',
    title: 'Articles: a / an, the, no article',
    titleEs: 'Artículos: a / an, the, sin artículo',
    category: 'grammar',
    summary: 'I love music (no the); the Amazon, the USA; go to bed / school',
    goal: 'Usar los artículos como un hablante nativo.',
    lesson: [
      {
        title: 'a / an',
        points: [
          'Mencionar algo **por primera vez** o uno cualquiera: *I saw **a** dog.*',
          'Profesiones: *She\'s **an** architect.*',
          'Frecuencia y precio: *twice **a** week, 50 pesos **a** kilo*.',
          '**an** delante de sonido vocal: *an hour, an umbrella*, pero *a university, a European* (suena /ju/).',
        ],
      },
      {
        title: 'the',
        points: [
          'Algo ya mencionado o conocido: *I saw a dog. **The** dog was black.*',
          'Cosas únicas: *the sun, the moon, the world, the internet*.',
          'Superlativos y ordinales: *the best, the first*.',
          'Ríos, mares, cordilleras, países plurales o con "Republic/States/Kingdom": *the Amazon, the Pacific, the Andes, the USA, the UK*.',
          'Instrumentos: *play **the** guitar*.',
        ],
      },
      {
        title: 'Sin artículo (gran diferencia con el español)',
        body: 'Cuando hablamos **en general** con incontables o plurales, **no** se usa artículo (en español sí).',
        examples: [
          ex('I love music.', 'Me encanta **la** música.'),
          ex('Dogs are loyal animals.', '**Los** perros son animales leales.'),
          ex('Life is short.', '**La** vida es corta.'),
        ],
        points: [
          'Tampoco con: comidas (*have breakfast*), idiomas (*speak English*), deportes (*play tennis*), la mayoría de países y ciudades (*Mexico, Paris*), y en *go to bed / school / work / university / hospital / church* (cuando se va por su función principal).',
          '*at home, at night, by bus, next week, last year*',
        ],
        tip: '*The life is beautiful* ✗ → *Life is beautiful* ✓. *I like the cats* solo si hablas de unos gatos concretos.',
      },
    ],
    vocab: vocab(`
      general | general
      specific | específico
      unique | único
      ocean | océano
      river | río
      mountain range | cordillera
      island | isla
      musical instrument | instrumento musical
      article | artículo
      society | sociedad
      nature | naturaleza
      history | historia
      go to bed | irse a dormir
    `),
    practice: [
      mc('I love ___ chocolate.', ['—', 'the', 'a', 'an']),
      mc('She plays ___ piano very well.', ['the', 'a', '—', 'an']),
      mc('It takes ___ hour to get there.', ['an', 'a', 'the', '—']),
      mc('___ Pacific Ocean is the largest ocean.', ['The', 'A', '—', 'An']),
      fill("I go to the gym three times ___ week.", 'a'),
      fill("She's ___ engineer at Pemex.", 'an'),
      fill('What time do you usually go to ___? (cama)', 'bed'),
      match([
        ['the Amazon', 'río'],
        ['the Andes', 'cordillera'],
        ['the Atlantic', 'océano'],
        ['the USA', 'país con nombre plural'],
      ]),
      order('Children need a lot of love.', 'Los niños necesitan mucho amor.'),
      listen('I usually have breakfast at home.'),
    ],
    exam: [
      mc('Elige la correcta:', ['History is my favourite subject.', 'The history is my favourite subject.', 'A history is my favourite subject.', 'History are my favourite subject.']),
      mc('He studies at ___ university in Monterrey.', ['a', 'an', '—', 'the a']),
      mc('Elige la correcta:', ['I speak English and French.', 'I speak the English and the French.', 'I speak an English and French.', 'I speak English and the French.']),
      mc('We went to ___ United Kingdom last year.', ['the', '—', 'a', 'an']),
      mc("___ moon looks beautiful tonight.", ['The', 'A', '—', 'An']),
      fill("I bought a shirt and a hat. ___ shirt was blue.", 'The'),
      fill('This is ___ best restaurant in town.', 'the'),
      fill("He's ___ honest man. (an/a)", 'an'),
      fill('Mangoes cost 40 pesos ___ kilo.', 'a'),
      match([
        ['Life is short.', 'La vida es corta.'],
        ['I hate exams.', 'Odio los exámenes.'],
        ['Cats are independent.', 'Los gatos son independientes.'],
        ['Money is important.', 'El dinero es importante.'],
      ]),
      order('My father goes to work by bus.', 'Mi papá va al trabajo en autobús.'),
      listen('The sun rises in the east.'),
    ],
  },
  {
    id: 'b1-linking-words',
    level: 'B1',
    title: 'Linking words: although, however, despite, so that',
    titleEs: 'Conectores: although, however, despite, so that',
    category: 'skills',
    summary: 'contrast, reason, result and purpose',
    goal: 'Unir ideas para escribir y hablar con más fluidez.',
    lesson: [
      {
        title: 'Contraste',
        table: {
          head: ['Conector', 'Estructura', 'Ejemplo'],
          rows: [
            ['but', 'une dos frases', "It was cold, **but** we went out."],
            ['although / even though', '+ frase (sujeto + verbo)', "**Although** it was cold, we went out."],
            ['however', 'inicio de frase, con coma', "It was cold. **However**, we went out."],
            ['despite / in spite of', '+ sustantivo o -ing', "**Despite** the cold, we went out. **Despite being** tired, he worked."],
          ],
        },
        tip: '*Despite it was cold* ✗ → *Despite **the cold*** ✓ o *Despite **the fact that** it was cold* ✓.',
      },
      {
        title: 'Causa y resultado',
        points: [
          '**because** + frase / **because of** + sustantivo: *because it rained / because of the rain*',
          '**as / since** (ya que) al inicio: *As it was late, we took a taxi.*',
          '**so** (así que) / **therefore** (por lo tanto, formal): *I was tired, so I went to bed.*',
        ],
      },
      {
        title: 'Propósito',
        points: [
          '**to / in order to** + infinitivo: *I saved money to buy a car.*',
          '**so that** + frase (con *can/could/will/would*): *I spoke slowly so that they could understand.*',
        ],
      },
      {
        title: 'Añadir y ordenar ideas',
        points: ['*also, as well, too, in addition, moreover (formal)*', '*Firstly, Secondly, Finally, In conclusion*'],
      },
    ],
    vocab: vocab(`
      although | aunque
      even though | aun cuando
      however | sin embargo
      despite | a pesar de
      in spite of | a pesar de
      because of | debido a
      therefore | por lo tanto
      as a result | como resultado
      in order to | con el fin de
      so that | para que
      moreover | además (formal)
      in conclusion | en conclusión
      on the other hand | por otro lado
    `),
    practice: [
      mc('___ it was raining, we played football.', ['Although', 'Despite', 'However', 'Because of']),
      mc('___ the traffic, we arrived on time.', ['Despite', 'Although', 'However', 'Even though']),
      mc("I wanted to go. ___, I didn't have time.", ['However', 'Although', 'Despite', 'Because']),
      mc('The flight was delayed ___ the storm.', ['because of', 'because', 'although', 'so that']),
      fill('I took a jacket so ___ I wouldn\'t be cold.', 'that'),
      fill('She studied hard in ___ to pass the exam.', 'order'),
      fill("I was hungry, ___ I made a sandwich. (así que)", 'so'),
      match([
        ['however', 'sin embargo'],
        ['therefore', 'por lo tanto'],
        ['despite', 'a pesar de'],
        ['moreover', 'además'],
      ]),
      order('Despite being tired, she finished the project.', 'A pesar de estar cansada, terminó el proyecto.'),
      listen('Although he is rich, he is not happy.'),
    ],
    exam: [
      mc('Elige la correcta:', ['Despite the rain, we had a great time.', 'Despite it rained, we had a great time.', 'Despite of the rain, we had a great time.', 'Although the rain, we had a great time.']),
      mc('I whispered ___ wake the baby.', ['so as not to', 'so that not', 'in order not', 'despite']),
      mc('He was ill. ___, he went to work.', ['Nevertheless', 'Although', 'Despite', 'Because of']),
      mc('___ it was late, we decided to take a taxi.', ['As', 'Despite', 'However', 'In spite of']),
      mc('Elige la correcta:', ['In spite of feeling sick, she came to class.', 'In spite feeling sick, she came to class.', 'In spite of she felt sick, she came to class.', 'In spite to feel sick, she came to class.']),
      fill("Even ___ he's 80, he still runs every day.", 'though'),
      fill('The roads were icy. As a ___, there were many accidents.', 'result'),
      fill('On the ___ hand, living in a city is expensive.', 'other'),
      fill("I'm learning English ___ that I can work abroad.", 'so'),
      match([
        ['although', 'aunque'],
        ['because of', 'debido a'],
        ['in order to', 'con el fin de'],
        ['in conclusion', 'en conclusión'],
      ]),
      order('She saved money in order to travel.', 'Ahorró dinero para poder viajar.'),
      listen('However, there are some disadvantages.'),
    ],
  },
  {
    id: 'b1-word-formation-emails',
    level: 'B1',
    title: 'Word formation and writing informal emails',
    titleEs: 'Formación de palabras y correos informales',
    category: 'skills',
    summary: 'happy → unhappy → happiness; Hi Ana, Thanks for your email…',
    goal: 'Crear palabras con prefijos y sufijos y escribir un correo informal.',
    lesson: [
      {
        title: 'Prefijos negativos',
        table: {
          head: ['Prefijo', 'Ejemplos'],
          rows: [
            ['un-', 'unhappy, unfriendly, unusual, unemployed'],
            ['dis-', 'dislike, disagree, dishonest, disappear'],
            ['im- (antes de p/m)', 'impossible, impatient, impolite'],
            ['in-', 'incorrect, independent, informal'],
            ['il- / ir-', 'illegal, irregular, irresponsible'],
            ['re- (otra vez)', 'redo, rewrite, rebuild'],
          ],
        },
      },
      {
        title: 'Sufijos',
        table: {
          head: ['Sufijo', 'Forma', 'Ejemplos'],
          rows: [
            ['-ness, -ment, -tion, -ity', 'sustantivos', 'happiness, government, information, ability'],
            ['-er / -or / -ist', 'personas', 'teacher, actor, scientist'],
            ['-ful / -less', 'adjetivos (con / sin)', 'useful / useless, careful / careless'],
            ['-able / -ous / -al / -ive', 'adjetivos', 'comfortable, dangerous, natural, creative'],
            ['-ly', 'adverbios', 'quickly, happily'],
          ],
        },
      },
      {
        title: 'Correo informal',
        points: [
          '**Saludo**: *Hi / Hello / Dear + nombre,*',
          '**Inicio**: *Thanks for your email. / It was great to hear from you. / Sorry I haven\'t written for a while.*',
          '**Cuerpo**: *Guess what? / By the way, … / Anyway, …*',
          '**Cierre**: *Write back soon. / Can\'t wait to see you. / Give my love to…*',
          '**Despedida**: *Love, / Best wishes, / See you soon, / Take care,*',
        ],
        examples: [
          ex("Hi Sam, Thanks for your email. It was great to hear from you!", 'Hola Sam, gracias por tu correo. ¡Qué gusto saber de ti!'),
          ex('Anyway, I have to go now. Write back soon! Love, Ana', 'Bueno, me tengo que ir. ¡Escríbeme pronto! Con cariño, Ana'),
        ],
      },
    ],
    vocab: vocab(`
      prefix | prefijo
      suffix | sufijo
      useful | útil
      useless | inútil
      careless | descuidado
      dishonest | deshonesto
      impatient | impaciente
      illegal | ilegal
      unusual | inusual
      happiness | felicidad
      ability | habilidad
      hear from | saber de (alguien)
      by the way | por cierto
      best wishes | saludos cordiales
    `),
    practice: [
      mc('The opposite of "possible" is ___.', ['impossible', 'unpossible', 'inpossible', 'dispossible']),
      mc('The opposite of "agree" is ___.', ['disagree', 'unagree', 'inagree', 'misagree']),
      mc('A person who works in science is a ___.', ['scientist', 'sciencer', 'sciencist', 'scientor']),
      mc('This phone is ___. It doesn\'t work.', ['useless', 'useful', 'unuseful', 'disuseful']),
      fill('Money doesn\'t always bring ___. (happy)', 'happiness'),
      fill('It is ___ to drive without a licence. (legal)', 'illegal'),
      fill('It was great to hear ___ you!', 'from'),
      match([
        ['careful', 'careless'],
        ['honest', 'dishonest'],
        ['patient', 'impatient'],
        ['responsible', 'irresponsible'],
      ]),
      order('Thanks for your email and sorry for the late reply.', 'Gracias por tu correo y perdón por la respuesta tardía.'),
      listen('Write back soon and give my love to your family.'),
    ],
    exam: [
      mc('The opposite of "regular" is ___.', ['irregular', 'unregular', 'inregular', 'disregular']),
      mc('Elige el sustantivo de "improve":', ['improvement', 'improvation', 'improveness', 'improvity']),
      mc('Elige un buen inicio para un correo informal:', ['It was great to hear from you!', 'Dear Sir or Madam,', 'I am writing to complain about…', 'To whom it may concern,']),
      mc('Elige una despedida informal:', ['Take care,', 'Yours faithfully,', 'Yours sincerely,', 'Regards from the management,']),
      mc('He\'s very ___. He creates amazing things.', ['creative', 'creation', 'creator', 'creating']),
      fill('Be ___! The floor is wet. (care)', 'careful'),
      fill('She has the ___ to learn languages quickly. (able)', 'ability'),
      fill('I need to ___ this essay. It has too many mistakes. (write otra vez)', 'rewrite'),
      fill('It\'s very ___ to see snow in Monterrey. (usual)', 'unusual'),
      match([
        ['un-', 'unfriendly'],
        ['dis-', 'disappear'],
        ['im-', 'impolite'],
        ['re-', 'rebuild'],
      ]),
      order('Sorry I have not written for a while.', 'Perdón por no haber escrito en un tiempo.'),
      listen("By the way, guess what happened last weekend!"),
    ],
  },
];
