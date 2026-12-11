import type { Unit } from '../types';
import { fill, listen, match, mc, order, vocab } from '../helpers';

export const part4: Unit[] = [
  {
    id: 'c1-idioms-phrasal',
    level: 'C1',
    title: 'Idioms and advanced phrasal verbs',
    titleEs: 'Modismos y phrasal verbs avanzados',
    category: 'vocabulary',
    summary: 'get to the bottom of, play it by ear, back down, iron out, live up to',
    goal: 'Comprender el inglés natural de conversaciones, series y reuniones.',
    lesson: [
      {
        title: 'Modismos de trabajo y decisiones',
        table: {
          head: ['Modismo', 'Significado'],
          rows: [
            ['get to the bottom of sth', 'llegar al fondo de algo'],
            ['play it by ear', 'improvisar sobre la marcha'],
            ['think outside the box', 'pensar de forma creativa'],
            ['cut corners', 'hacer algo mal para ahorrar'],
            ['the ball is in your court', 'ahora te toca a ti decidir'],
            ['go back to the drawing board', 'empezar de cero'],
            ['a blessing in disguise', 'no hay mal que por bien no venga'],
            ['sit on the fence', 'no tomar partido'],
            ['bite off more than you can chew', 'abarcar más de lo que puedes'],
            ['keep sb in the loop', 'mantener a alguien informado'],
          ],
        },
      },
      {
        title: 'Phrasal verbs avanzados',
        table: {
          head: ['Phrasal verb', 'Significado', 'Ejemplo'],
          rows: [
            ['back down', 'echarse atrás, ceder', 'Neither side would **back down**.'],
            ['iron out', 'resolver (detalles, problemas)', "We need to **iron out** a few issues."],
            ['live up to', 'estar a la altura de', "The film didn't **live up to** expectations."],
            ['come across', 'dar una impresión / encontrar por casualidad', 'He **comes across** as arrogant.'],
            ['brush up on', 'repasar, refrescar', 'I need to **brush up on** my French.'],
            ['stand out', 'destacar', 'Her work really **stands out**.'],
            ['rule out', 'descartar', "We can't **rule out** the possibility."],
            ['bring about', 'provocar, causar', 'The war **brought about** huge changes.'],
            ['wind down', 'relajarse / ir terminando', 'I read to **wind down** before bed.'],
            ['follow up on', 'dar seguimiento', "I'll **follow up on** that email."],
          ],
        },
      },
    ],
    vocab: vocab(`
      play it by ear | improvisar
      cut corners | hacer las cosas a medias
      sit on the fence | no tomar partido
      a blessing in disguise | no hay mal que por bien no venga
      keep in the loop | mantener informado
      back down | echarse atrás
      iron out | resolver
      live up to | estar a la altura de
      come across as | dar la impresión de
      brush up on | repasar
      stand out | destacar
      rule out | descartar
      bring about | provocar
      wind down | relajarse
    `),
    practice: [
      mc("Let's not plan everything. We can play it by ___.", ['ear', 'eye', 'heart', 'hand']),
      mc("The hotel didn't live up ___ our expectations.", ['to', 'with', 'for', 'at']),
      mc("I need to ___ up on my grammar before the exam.", ['brush', 'clean', 'wash', 'wipe']),
      mc("The police haven't ___ out the possibility of murder.", ['ruled', 'taken', 'cut', 'put']),
      fill("Losing that job was a blessing in ___. I found a better one.", 'disguise'),
      fill("Please keep me in the ___ about the project.", 'loop'),
      fill('We still need to iron ___ some details.', 'out'),
      match([
        ['back down', 'echarse atrás'],
        ['stand out', 'destacar'],
        ['bring about', 'provocar'],
        ['wind down', 'relajarse'],
      ]),
      order("We need to get to the bottom of this problem.", 'Tenemos que llegar al fondo de este problema.'),
      listen("I've made my offer. The ball is in your court now."),
    ],
    exam: [
      mc('He always ___ the fence and never gives his opinion.', ['sits on', 'stands on', 'jumps over', 'sits by']),
      mc("Don't cut ___. Do the job properly.", ['corners', 'edges', 'lines', 'sides']),
      mc('In the interview, she came ___ as very confident.', ['across', 'over to', 'up', 'out of']),
      mc("The plan failed. We'll have to go back to the drawing ___.", ['board', 'table', 'paper', 'room']),
      mc("He's taken on three jobs. I think he's bitten off more than he can ___.", ['chew', 'eat', 'swallow', 'bite']),
      fill('Her red dress really made her stand ___.', 'out'),
      fill("The new law will bring ___ important changes.", 'about'),
      fill("I'll follow ___ on your request tomorrow.", 'up'),
      fill('The union refused to back ___.', 'down'),
      match([
        ['think outside the box', 'pensar de forma creativa'],
        ['the ball is in your court', 'te toca decidir'],
        ['rule out', 'descartar'],
        ['live up to', 'estar a la altura de'],
      ]),
      order('I like to read a book to wind down at night.', 'Me gusta leer un libro para relajarme por la noche.'),
      listen('We managed to iron out all the problems.'),
    ],
  },
  {
    id: 'c1-cohesion',
    level: 'C1',
    title: 'Cohesion: reference, advanced linkers and paragraphing',
    titleEs: 'Cohesión: referencia, conectores avanzados y párrafos',
    category: 'skills',
    summary: 'the former / the latter, notwithstanding, insofar as, given that, thereby',
    goal: 'Escribir textos largos bien conectados y fáciles de seguir.',
    lesson: [
      {
        title: 'Referencia',
        points: [
          '**the former / the latter**: el primero / el segundo (de dos mencionados): *I like tea and coffee, but I prefer **the latter**.*',
          '**this / these / such + sustantivo resumen**: *Prices rose by 30%. **This increase**… / **Such measures**…*',
          '**the above / the following**: lo anterior / lo siguiente.',
          '**respectively**: respectivamente: *Ana and Luis are 20 and 25, **respectively**.*',
        ],
      },
      {
        title: 'Conectores avanzados',
        table: {
          head: ['Conector', 'Significado', 'Ejemplo'],
          rows: [
            ['given that', 'dado que', '**Given that** time is short, we must act now.'],
            ['notwithstanding', 'no obstante, a pesar de', '**Notwithstanding** the risks, they continued.'],
            ['insofar as', 'en la medida en que', 'The plan worked **insofar as** costs fell.'],
            ['thereby', 'de ese modo', 'They cut costs, **thereby** saving jobs.'],
            ['hence', 'de ahí, por eso', 'The roads were icy, **hence** the delay.'],
            ['whereby', 'por el cual', 'a system **whereby** workers can vote'],
            ['albeit', 'aunque (con adjetivo / frase corta)', 'a slow, **albeit** steady, improvement'],
            ['in light of', 'a la luz de', '**In light of** recent events, …'],
          ],
        },
        tip: '*hence* suele ir seguido de un sustantivo o frase corta, no de una frase completa con verbo.',
      },
      {
        title: 'Párrafos bien construidos',
        points: [
          'Una **oración temática** (topic sentence) al inicio que dice de qué trata el párrafo.',
          '**Desarrollo**: explicación, ejemplos, datos.',
          '**Transición**: frase final que conecte con el siguiente párrafo.',
        ],
      },
    ],
    vocab: vocab(`
      the former | el primero (de dos)
      the latter | el segundo (de dos)
      respectively | respectivamente
      given that | dado que
      notwithstanding | no obstante
      insofar as | en la medida en que
      thereby | de ese modo
      hence | de ahí
      whereby | por el cual
      albeit | aunque
      in light of | a la luz de
      topic sentence | oración temática
      coherent | coherente
    `),
    practice: [
      mc('I was offered jobs in Monterrey and Madrid. I chose ___ because I wanted to live abroad.', ['the latter', 'the former', 'the last', 'the second one of']),
      mc('___ that we have little time, let\'s focus on the main points.', ['Given', 'Hence', 'Thereby', 'Albeit']),
      mc('The bridge was closed, ___ the traffic jam.', ['hence', 'whereby', 'albeit', 'insofar']),
      mc('It was a successful, ___ expensive, project.', ['albeit', 'hence', 'given', 'whereby']),
      fill('In ___ of the new evidence, the case was reopened.', 'light'),
      fill('Carlos and Ana scored 8 and 9, ___. (respectivamente)', 'respectively'),
      fill('They introduced a system ___ employees could work from home. (por el cual)', 'whereby'),
      match([
        ['the former', 'el primero'],
        ['the latter', 'el segundo'],
        ['hence', 'de ahí'],
        ['thereby', 'de ese modo'],
      ]),
      order('Given that prices are rising, we should save more.', 'Dado que los precios suben, deberíamos ahorrar más.'),
      listen('Notwithstanding the difficulties, the team succeeded.'),
    ],
    exam: [
      mc('The company reduced waste, ___ lowering its costs.', ['thereby', 'whereby', 'albeit', 'given']),
      mc('The policy was effective ___ it reduced crime, but it was very costly.', ['insofar as', 'whereby', 'hence', 'albeit']),
      mc('Elige la oración temática más clara:', ['There are three main reasons why remote work is popular.', 'And so on.', 'Also, some other things.', 'Many things happen.']),
      mc('___ the bad weather, the event went ahead. (no obstante / a pesar de)', ['Notwithstanding', 'Insofar as', 'Whereby', 'Hence']),
      mc('Both cats and dogs are popular, but ___ need more attention.', ['the latter', 'the latters', 'the lasts', 'latter ones of']),
      fill('Prices rose sharply. ___ increase affected the poor most. (Este)', 'This'),
      fill('Please read the ___ instructions carefully. (siguientes)', 'following'),
      fill('His speech was ___, well organised and easy to follow. (coherente)', 'coherent'),
      fill('___ that he has no experience, he did very well. (dado que)', 'Given'),
      match([
        ['albeit', 'aunque'],
        ['whereby', 'por el cual'],
        ['in light of', 'a la luz de'],
        ['insofar as', 'en la medida en que'],
      ]),
      order('In light of these results, we must change our strategy.', 'A la luz de estos resultados, debemos cambiar nuestra estrategia.'),
      listen('The roads were flooded, hence the delay.'),
    ],
  },
  {
    id: 'c1-word-formation',
    level: 'C1',
    title: 'Advanced word formation',
    titleEs: 'Formación de palabras avanzada',
    category: 'vocabulary',
    summary: 'over-/under-, mis-, counter-, -wise, -proof, -ish, compound adjectives',
    goal: 'Ampliar tu vocabulario creando y reconociendo palabras complejas.',
    lesson: [
      {
        title: 'Prefijos con significado',
        table: {
          head: ['Prefijo', 'Significado', 'Ejemplos'],
          rows: [
            ['over-', 'demasiado', 'overcrowded, overpriced, overestimate, oversleep'],
            ['under-', 'insuficiente', 'underpaid, underestimate, underrated'],
            ['mis-', 'mal, erróneamente', 'misunderstand, mislead, misplace, misspell'],
            ['counter-', 'contra', 'counterproductive, counterattack'],
            ['out-', 'superar', 'outnumber, outperform, outlive'],
            ['co-', 'junto con', 'co-worker, cooperate, co-author'],
            ['self-', 'auto-', 'self-confident, self-employed, self-sufficient'],
          ],
        },
      },
      {
        title: 'Sufijos útiles',
        points: [
          '**-proof**: resistente a: *waterproof, bulletproof, childproof*',
          '**-wise**: en cuanto a (informal): *money-wise, time-wise*',
          '**-ish**: más o menos: *thirty-ish, reddish, at sevenish*',
          '**-ify / -ise**: hacer: *simplify, clarify, modernise*',
          '**-hood / -ship**: estado / relación: *childhood, friendship, leadership*',
        ],
      },
      {
        title: 'Adjetivos compuestos',
        body: 'Se forman con guion y son muy expresivos: *well-known, open-minded, self-made, time-consuming, world-famous, long-lasting, broken-hearted, last-minute, a five-star hotel, a ten-year-old boy*.',
        tip: 'Con números, el sustantivo va en **singular**: *a ten-**year**-old boy* (no *ten-years-old*).',
      },
    ],
    vocab: vocab(`
      overpriced | demasiado caro
      underestimate | subestimar
      misunderstand | malinterpretar
      mislead | engañar / inducir a error
      counterproductive | contraproducente
      outnumber | superar en número
      self-sufficient | autosuficiente
      waterproof | impermeable
      time-consuming | que consume mucho tiempo
      open-minded | de mente abierta
      well-known | muy conocido
      long-lasting | duradero
      clarify | aclarar
      leadership | liderazgo
    `),
    practice: [
      mc('That restaurant is ___. The food is not worth the price.', ['overpriced', 'underpriced', 'mispriced', 'outpriced']),
      mc("Don't ___ him. He's smarter than he looks.", ['underestimate', 'overestimate', 'misestimate', 'outestimate']),
      mc('I think you ___ what I said. That\'s not what I meant.', ['misunderstood', 'overunderstood', 'outunderstood', 'counterunderstood']),
      mc('We need a ___ jacket. It\'s going to rain.', ['waterproof', 'waterwise', 'waterish', 'waterful']),
      fill('Shouting at children can be ___. They stop listening. (contraproducente)', 'counterproductive'),
      fill("He's a ten-___-old boy. (year)", 'year'),
      fill('Could you ___ what you mean? (clear → verbo)', 'clarify'),
      match([
        ['over-', 'demasiado'],
        ['under-', 'insuficiente'],
        ['mis-', 'mal / erróneamente'],
        ['out-', 'superar'],
        ['co-', 'junto con'],
      ]),
      order('Writing a thesis is very time-consuming.', 'Escribir una tesis consume mucho tiempo.'),
      listen('She is a well-known and open-minded journalist.'),
    ],
    exam: [
      mc('Elige la correcta:', ['a five-star hotel', 'a five-stars hotel', 'a hotel five-stars', 'a five stars hotel']),
      mc('Women ___ men in this profession. There are more women.', ['outnumber', 'overnumber', 'undernumber', 'misnumber']),
      mc("Let's meet at seven-___. Around seven.", ['ish', 'wise', 'proof', 'hood']),
      mc('The advert was ___. The product was nothing like the picture.', ['misleading', 'outleading', 'overleading', 'self-leading']),
      mc('___, the plan is fine, but it will cost too much. (en cuanto al tiempo)', ['Time-wise', 'Timeish', 'Timeproof', 'Timehood']),
      fill("She doesn't have a boss. She's ___. (trabaja por su cuenta)", 'self-employed'),
      fill('Teachers are often ___ for the work they do. (paid insuficientemente)', 'underpaid'),
      fill('Her ___ skills helped the team succeed. (lead)', 'leadership'),
      fill('I had a happy ___ in the countryside. (child)', 'childhood'),
      match([
        ['long-lasting', 'duradero'],
        ['self-sufficient', 'autosuficiente'],
        ['open-minded', 'de mente abierta'],
        ['bulletproof', 'a prueba de balas'],
      ]),
      order('The city centre is always overcrowded at weekends.', 'El centro siempre está abarrotado los fines de semana.'),
      listen("Money-wise, it's not a good time to buy a car."),
    ],
  },
];
