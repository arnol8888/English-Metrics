import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

export const part3: Unit[] = [
  {
    id: 'b2-verb-patterns-meaning',
    level: 'B2',
    title: 'Verbs that change meaning: remember, stop, try, forget, regret',
    titleEs: 'Verbos que cambian de significado: remember, stop, try…',
    category: 'grammar',
    summary: 'stop to smoke vs stop smoking; try doing vs try to do',
    goal: 'Dominar los verbos que cambian de significado con -ing o con to.',
    lesson: [
      {
        title: 'Los pares clave',
        table: {
          head: ['Verbo', '+ -ing', '+ to + infinitivo'],
          rows: [
            ['remember', 'recordar algo hecho: *I remember **meeting** her.*', 'acordarse de hacer: *Remember **to lock** the door.*'],
            ['forget', "olvidar algo vivido: *I'll never forget **seeing** the sea.*", "olvidar hacer: *I forgot **to call** you.*"],
            ['stop', 'dejar de: *He stopped **smoking**.*', 'parar para: *He stopped **to smoke**.*'],
            ['try', 'probar (a ver si funciona): *Try **restarting** the computer.*', 'intentar (es difícil): *I tried **to open** it, but I couldn\'t.*'],
            ['regret', 'arrepentirse de: *I regret **saying** that.*', 'lamentar informar (formal): *We regret **to inform** you…*'],
            ['go on', 'seguir haciendo lo mismo: *She went on **talking**.*', 'pasar a hacer otra cosa: *She went on **to become** president.*'],
            ['mean', 'implicar: *A new job means **moving**.*', 'tener intención: *I meant **to tell** you.*'],
          ],
        },
      },
      {
        title: 'Verbos de percepción',
        body: '*see, hear, watch, notice* + objeto + **-ing** (parte de la acción) o + **infinitivo sin to** (la acción completa).',
        examples: [
          ex('I saw him crossing the road.', 'Lo vi cruzando la calle (en el proceso).'),
          ex('I saw him cross the road.', 'Lo vi cruzar la calle (completa).'),
        ],
      },
      {
        title: 'like / love / hate / prefer / begin / start',
        body: 'Aceptan ambas formas casi sin cambio: *I started **learning** / **to learn** English.* Pero *would like* siempre **to**.',
      },
    ],
    vocab: vocab(`
      remember | recordar / acordarse
      forget | olvidar
      regret | arrepentirse / lamentar
      try | intentar / probar
      go on | continuar / pasar a
      mean | querer decir / tener intención
      restart | reiniciar
      inform | informar
      notice | notar
      lock | cerrar con llave
      on the way | en el camino
      unforgettable | inolvidable
    `),
    practice: [
      mc("Please remember ___ the lights when you leave.", ['to turn off', 'turning off', 'turn off', 'turned off']),
      mc("I don't remember ___ that. Are you sure?", ['saying', 'to say', 'say', 'said']),
      mc('He stopped ___ when the doctor told him it was dangerous.', ['smoking', 'to smoke', 'smoke', 'smoked']),
      mc("If you can't sleep, try ___ a glass of warm milk.", ['drinking', 'to drink', 'drink', 'drunk']),
      fill('We stopped ___ (buy) petrol on the way.', 'to buy'),
      fill("I'll never forget ___ (meet) you for the first time.", 'meeting'),
      fill('I meant ___ (call) you, but I forgot.', 'to call'),
      match([
        ['stop smoking', 'dejar de fumar'],
        ['stop to smoke', 'parar para fumar'],
        ['remember doing', 'recordar haber hecho'],
        ['remember to do', 'acordarse de hacer'],
      ]),
      order('I regret not studying harder at university.', 'Me arrepiento de no haber estudiado más en la universidad.'),
      listen('I tried to call you, but your phone was off.'),
    ],
    exam: [
      mc('"Did you post the letter?" — "Oh no! I forgot ___ it."', ['to post', 'posting', 'post', 'posted']),
      mc('We regret ___ you that the flight has been cancelled.', ['to inform', 'informing', 'inform', 'informed']),
      mc('After university, she went on ___ a famous lawyer.', ['to become', 'becoming', 'become', 'became']),
      mc('I tried ___ the window, but it was stuck.', ['to open', 'opening', 'open', 'opened']),
      mc('I heard someone ___ in the next room.', ['singing', 'to sing', 'sang', 'sung']),
      fill('Have you tried ___ (turn) it off and on again?', 'turning'),
      fill('He went on ___ (talk) even though nobody was listening.', 'talking'),
      fill('Taking the job would mean ___ (move) to another city.', 'moving'),
      fill('I regret ___ (lend) him money. He never paid me back.', 'lending'),
      match([
        ['try doing', 'probar a ver si funciona'],
        ['try to do', 'intentar (algo difícil)'],
        ['go on doing', 'seguir haciendo'],
        ['go on to do', 'pasar a hacer'],
      ]),
      order('Do you remember visiting this place as a child?', '¿Recuerdas haber visitado este lugar de niño?'),
      listen("Don't forget to lock the door when you leave."),
    ],
  },
  {
    id: 'b2-past-perfect-continuous',
    level: 'B2',
    title: 'Past perfect continuous and narrative style',
    titleEs: 'Pasado perfecto continuo y estilo narrativo',
    category: 'grammar',
    summary: "She had been crying; We'd been waiting for hours when…",
    goal: 'Narrar con precisión la duración de acciones anteriores a otra en el pasado.',
    lesson: [
      {
        title: 'Forma: had been + -ing',
        body: 'Expresa una actividad que **duró un tiempo antes** de otro momento pasado, a menudo con resultados visibles.',
        examples: [
          ex('Her eyes were red because she had been crying.', 'Tenía los ojos rojos porque había estado llorando.'),
          ex("We'd been waiting for two hours when the bus finally arrived.", 'Llevábamos dos horas esperando cuando por fin llegó el autobús.'),
          ex('How long had you been living there before you moved?', '¿Cuánto tiempo llevabas viviendo ahí antes de mudarte?'),
        ],
      },
      {
        title: 'Simple vs. continuo',
        table: {
          head: ['Past perfect simple', 'Past perfect continuous'],
          rows: [
            ['acción completada / cantidad: *She had written three letters.*', 'actividad / duración: *She had been writing all morning.*'],
            ['verbos de estado: *I had known him for years.*', '(no con verbos de estado)'],
          ],
        },
      },
      {
        title: 'Recursos para narrar',
        points: [
          'Adverbios que dan ritmo: *eventually* (finalmente), *gradually* (poco a poco), *immediately*, *all of a sudden*.',
          'Estructuras: *No sooner had…than…* (C1), *It wasn\'t until… that…* (no fue hasta…).',
          'Mezcla de tiempos: pasado simple (hechos), continuo (escena), perfecto (antes), perfecto continuo (duración antes).',
        ],
        tip: '*eventually* = finalmente, al final. ¡No significa "eventualmente" (= posiblemente)!',
      },
    ],
    vocab: vocab(`
      eventually | finalmente
      gradually | poco a poco
      all of a sudden | de repente
      immediately | inmediatamente
      exhausted | agotado
      soaked | empapado
      sweat | sudar
      queue | hacer fila
      plot | trama
      flashback | escena retrospectiva
      it wasn't until | no fue hasta que
      breathless | sin aliento
    `),
    practice: [
      mc("He was tired because he ___ all day.", ['had been working', 'has been working', 'was worked', 'had working']),
      mc("We ___ for an hour when the concert started.", ['had been queuing', 'have queued', 'were queue', 'had queue']),
      mc('She ___ him for ten years before they got married.', ['had known', 'had been knowing', 'has known', 'knew been']),
      mc('Her clothes were wet. She ___ in the rain.', ['had been walking', 'has walked', 'was walk', 'had walk']),
      fill('How long had you been ___ (wait) when they arrived?', 'waiting'),
      fill("___, after many attempts, he passed his driving test. (finalmente)", 'Eventually'),
      fill("It ___ until I moved abroad that I appreciated my family. (no fue)", "wasn't"),
      match([
        ['eventually', 'finalmente'],
        ['gradually', 'poco a poco'],
        ['soaked', 'empapado'],
        ['breathless', 'sin aliento'],
      ]),
      order('They had been arguing for hours before they agreed.', 'Llevaban horas discutiendo antes de ponerse de acuerdo.'),
      listen("I'd been feeling ill for days, so I went to the doctor."),
    ],
    exam: [
      mc('Elige la correcta:', ["His hands were dirty because he'd been repairing the car.", 'His hands were dirty because he has been repairing the car.', 'His hands were dirty because he had repair the car.', 'His hands were dirty because he was been repairing the car.']),
      mc("By the time she arrived, I ___ three chapters.", ['had read', 'had been reading three', 'have read', 'was read']),
      mc("___ of a sudden, the lights went out.", ['All', 'At', 'In', 'By']),
      mc('Elige el significado de "eventually":', ['al final', 'eventualmente', 'a veces', 'posiblemente']),
      mc('They ___ for a long time, so they were exhausted.', ['had been driving', 'had drove', 'have been driving', 'were driven']),
      fill('She was out of breath because she had ___ (run).', 'been running'),
      fill('We had been ___ (live) in Mexico for five years when our son was born.', 'living'),
      fill('The weather ___ improved during the day. (poco a poco)', 'gradually'),
      fill("When I got home, I was ___. I had forgotten my umbrella. (empapado)", 'soaked'),
      match([
        ['plot', 'trama'],
        ['flashback', 'escena retrospectiva'],
        ['immediately', 'inmediatamente'],
        ['exhausted', 'agotado'],
      ]),
      order('How long had you been studying English before the exam?', '¿Cuánto tiempo llevabas estudiando inglés antes del examen?'),
      listen('It had been snowing all night, and the roads were closed.'),
    ],
  },
  {
    id: 'b2-both-either-neither',
    level: 'B2',
    title: 'Both, either, neither, all, none, each, every',
    titleEs: 'Both, either, neither, all, none, each, every',
    category: 'grammar',
    summary: 'both of them, neither… nor, either… or, none of us, each / every',
    goal: 'Hablar de dos o más personas o cosas con precisión.',
    lesson: [
      {
        title: 'Para dos elementos',
        table: {
          head: ['Palabra', 'Significado', 'Ejemplo'],
          rows: [
            ['both (… and)', 'los dos', '**Both** my parents are teachers. She speaks **both** English **and** French.'],
            ['either (… or)', 'uno u otro / cualquiera', 'You can **either** call **or** email. I don\'t like **either** of them.'],
            ['neither (… nor)', 'ninguno de los dos', '**Neither** answer is correct. **Neither** Tom **nor** Ana came.'],
          ],
        },
        tip: '*neither* ya es negativo, así que va con verbo afirmativo: *Neither of them **knows*** (no *doesn\'t know*).',
      },
      {
        title: 'Para más de dos',
        points: [
          '**all (of)**: todos: *All (of) the students passed.*',
          '**none of**: ninguno: *None of my friends came.* (verbo afirmativo)',
          '**every** + singular: cada (vistos como grupo): *Every student has a book.*',
          '**each** + singular: cada uno (individualmente, también para dos): *Each child got a present.*',
          '**most / some / any / a few of**: *Most of us agree.*',
        ],
      },
      {
        title: 'Respuestas cortas',
        examples: [
          ex("— I don't like horror films. — Neither do I. / Me neither.", '— No me gustan las películas de terror. — A mí tampoco.'),
          ex('— I love Mexican food. — So do I. / Me too.', '— Me encanta la comida mexicana. — A mí también.'),
        ],
      },
    ],
    vocab: vocab(`
      both | ambos
      either | cualquiera (de dos)
      neither | ninguno (de dos)
      none | ninguno
      each | cada (uno)
      every | cada / todos
      whole | entero
      majority | mayoría
      minority | minoría
      equally | igualmente
      alike | parecidos
      option | opción
    `),
    practice: [
      mc('___ my sisters live in Monterrey.', ['Both', 'Either', 'Neither', 'Each']),
      mc("— I can't swim. — ___ can I.", ['Neither', 'Either', 'So', 'Too']),
      mc('You can pay ___ in cash or by card.', ['either', 'both', 'neither', 'each']),
      mc('___ of the students failed. They all passed!', ['None', 'Neither', 'All', 'Every']),
      fill("___ Juan nor Pedro knows the answer.", 'Neither'),
      fill('___ child in the class received a certificate. (cada uno)', ['Each', 'Every']),
      fill('— I love jazz. — So ___ I.', 'do'),
      match([
        ['both', 'los dos'],
        ['either', 'uno u otro'],
        ['neither', 'ninguno de los dos'],
        ['none', 'ninguno (de varios)'],
      ]),
      order('Neither of my brothers likes football.', 'A ninguno de mis hermanos le gusta el fútbol.'),
      listen('Both options are good, so choose either.'),
    ],
    exam: [
      mc('Elige la correcta:', ['Neither of them is coming.', "Neither of them isn't coming.", 'Neither of them are not coming.', "Either of them isn't coming."]),
      mc("There are two roads. ___ road will take you to the centre.", ['Either', 'Both', 'All', 'None']),
      mc('Elige la correcta:', ['Every student has to wear a uniform.', 'Every students have to wear a uniform.', 'Every of the students has to wear a uniform.', 'Each students has to wear a uniform.']),
      mc("— I've never been to Europe. — ___ have I.", ['Neither', 'So', 'Either', 'Too']),
      mc('I invited ten friends but ___ came. I was alone!', ['none of them', 'neither of them', 'all of them', 'either of them']),
      fill('She speaks ___ Spanish and English fluently.', 'both'),
      fill("I don't like ___ of these dresses. I'll keep looking.", 'either'),
      fill('The ___ of people voted yes. (mayoría)', 'majority'),
      fill('I spent the ___ day studying. (entero)', 'whole'),
      match([
        ['So do I.', 'A mí también.'],
        ['Neither do I.', 'A mí tampoco.'],
        ['majority', 'mayoría'],
        ['alike', 'parecidos'],
      ]),
      order('You can either stay here or come with us.', 'Puedes quedarte aquí o venir con nosotros.'),
      listen('None of us knew what to say.'),
    ],
  },
  {
    id: 'b2-collocations',
    level: 'B2',
    title: 'Collocations: make, do, have, take, get',
    titleEs: 'Colocaciones: make, do, have, take, get',
    category: 'vocabulary',
    summary: 'make a decision, do homework, take a photo, have a go, get the chance',
    goal: 'Combinar verbos y sustantivos como un hablante nativo.',
    lesson: [
      {
        title: 'make vs. do',
        table: {
          head: ['make (crear, producir)', 'do (tareas, actividades, trabajo)'],
          rows: [
            ['make a decision', 'do homework'],
            ['make a mistake', 'do the housework / the dishes'],
            ['make money', 'do business'],
            ['make a noise', 'do your best'],
            ['make an effort', 'do exercise'],
            ['make friends', 'do someone a favour'],
            ['make a complaint', 'do research'],
            ['make progress', 'do damage'],
          ],
        },
        tip: 'En español "hacer" sirve para ambas, por eso es un error típico: *do a mistake* ✗ → *make a mistake* ✓.',
      },
      {
        title: 'take, have y get',
        points: [
          '**take**: *a photo, a break, a risk, an exam, part in, care of, place (tener lugar), advantage of*',
          '**have**: *a good time, a go (intentarlo), a look, an argument, a baby, fun, a chat*',
          '**get**: *the chance, a job, married, ready, lost, better, the joke (entender el chiste)*',
          '**pay**: *attention, a compliment, a visit*',
          '**keep / break**: *a promise, a secret*',
        ],
      },
    ],
    vocab: vocab(`
      make a decision | tomar una decisión
      make an effort | esforzarse
      make progress | progresar
      do your best | hacer tu mejor esfuerzo
      do research | investigar
      do someone a favour | hacerle un favor a alguien
      take a risk | arriesgarse
      take place | tener lugar
      take advantage of | aprovechar
      have a go | intentarlo
      pay attention | prestar atención
      keep a promise | cumplir una promesa
      break a promise | romper una promesa
      get the chance | tener la oportunidad
    `),
    practice: [
      mc("I've ___ a decision. I'm going to study abroad.", ['made', 'done', 'taken', 'had']),
      mc('Could you ___ me a favour?', ['do', 'make', 'give', 'take']),
      mc("Let's ___ a break. We've been working for hours.", ['take', 'make', 'do', 'get']),
      mc('Please ___ attention. This is important.', ['pay', 'make', 'take', 'put']),
      fill("You've ___ a lot of progress this year!", 'made'),
      fill("The wedding will ___ place in June.", 'take'),
      fill("I don't know if I can do it, but I'll ___ a go.", 'have'),
      match([
        ['make', 'a mistake'],
        ['do', 'homework'],
        ['take', 'a photo'],
        ['keep', 'a promise'],
        ['pay', 'a compliment'],
      ]),
      order('She always does her best at work.', 'Ella siempre da lo mejor de sí en el trabajo.'),
      listen("Don't be afraid to make mistakes."),
    ],
    exam: [
      mc('Elige la correcta:', ['I made a mistake.', 'I did a mistake.', 'I took a mistake.', 'I had a mistake.']),
      mc('We should ___ advantage of the good weather.', ['take', 'make', 'do', 'have']),
      mc("He ___ a promise and didn't come. I'm angry.", ['broke', 'made', 'kept', 'did']),
      mc('Scientists are ___ research into the virus.', ['doing', 'making', 'taking', 'having']),
      mc("I didn't ___ the chance to say goodbye.", ['get', 'make', 'do', 'take part']),
      fill("Shh! Don't ___ so much noise. (make/do)", 'make'),
      fill('Try to ___ some exercise every day. (make/do)', 'do'),
      fill('Many companies ___ business with China.', 'do'),
      fill("I'd like to ___ a complaint about the service.", 'make'),
      match([
        ['take a risk', 'arriesgarse'],
        ['make an effort', 'esforzarse'],
        ['have a look', 'echar un vistazo'],
        ['get the joke', 'entender el chiste'],
      ]),
      order('Are you going to take part in the competition?', '¿Vas a participar en la competencia?'),
      listen("She's made a lot of friends at her new school."),
    ],
  },
];
