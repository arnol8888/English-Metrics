import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

/** Topics added in the third round, each placed after the topic named first. */
export const part6: [string, Unit][] = [
  [
    'b1-reported-statements',
    {
      id: 'b1-media-news',
      level: 'B1',
      title: 'The media and the news',
      titleEs: 'Los medios de comunicación y las noticias',
      category: 'vocabulary',
      summary: 'headline, article, journalist, reporter, fake news, go viral, according to',
      goal: 'Hablar de noticias, de cómo te informas y comentar lo que dicen los medios.',
      keywords: ['noticias', 'medios', 'periodico', 'television', 'redes sociales', 'news', 'media'],
      lesson: [
        {
          title: 'Las personas y los medios',
          table: {
            head: ['Inglés', 'Español'],
            rows: [
              ['journalist / reporter', 'periodista / reportero'],
              ['editor', 'editor, jefe de redacción'],
              ['newsreader (UK) / anchor (US)', 'presentador de noticias'],
              ['critic', 'crítico (de cine, libros…)'],
              ['influencer', 'influencer'],
              ['newspaper, magazine, website, podcast', 'periódico, revista, página web, pódcast'],
            ],
          },
        },
        {
          title: 'Partes de una noticia',
          points: [
            '**headline** = titular · **article** = artículo · **front page** = primera plana.',
            '**report** = reportaje, informe · **interview** = entrevista · **review** = reseña.',
            '**breaking news** = noticia de última hora · **the latest news** = las últimas noticias.',
            '**news** es incontable y va con verbo en singular: *The news **is** bad.* Para una noticia: *a piece of news*.',
          ],
          tip: 'Error común: *a news* ✗ → *some news* o *a piece of news* ✓. Y *The news are…* ✗ → *The news is…* ✓.',
        },
        {
          title: 'Verbos de los medios',
          points: [
            '**report** (informar), **publish** (publicar), **broadcast** (transmitir), **post** (publicar en redes).',
            '**go viral** = hacerse viral · **share** = compartir · **follow** = seguir.',
            '**fake news** = noticias falsas · **fact-check** = verificar datos · **a reliable source** = una fuente confiable.',
          ],
        },
        {
          title: 'Comentar una noticia',
          examples: [
            ex('According to the BBC, prices will go up.', 'Según la BBC, los precios van a subir.'),
            ex('Did you hear about the fire?', '¿Supiste lo del incendio?'),
            ex('I read it online this morning.', 'Lo leí en internet esta mañana.'),
            ex("I'm not sure it's true. Where did you see it?", 'No estoy seguro de que sea verdad. ¿Dónde lo viste?'),
            ex("I don't trust that website.", 'No confío en esa página.'),
          ],
          tip: '**According to** + fuente (*according to the report*). No se dice *according to me*: di *in my opinion*.',
        },
      ],
      vocab: vocab(`
        headline | titular | Did you see the headlines today?
        article | artículo | I read an interesting article.
        journalist | periodista | She works as a journalist.
        front page | primera plana | It was on the front page.
        breaking news | noticia de última hora | Here's some breaking news.
        broadcast | transmitir | The match will be broadcast live.
        publish | publicar | The newspaper published the story.
        go viral | hacerse viral | The video went viral.
        fake news | noticias falsas | Be careful with fake news.
        reliable | confiable | Is this a reliable source?
        source | fuente | What's your source?
        according to | según | According to the news, it'll snow.
        review | reseña, crítica | The film got great reviews.
        subscriber | suscriptor | The channel has a million subscribers.
        current affairs | actualidad | I like current affairs programmes.
        coverage | cobertura | The coverage of the elections was good.
      `),
      practice: [
        mc('"Titular" es…', ['headline', 'header', 'title line', 'top news']),
        mc('Elige la correcta:', ['The news is good.', 'The news are good.', 'The new is good.', 'The news be good.']),
        mc('"Hacerse viral" es…', ['go viral', 'make viral', 'turn virus', 'get virus']),
        mc('Elige la correcta:', ['According to the report, prices will rise.', 'According the report, prices will rise.', 'According to me, prices will rise.', 'According with the report, prices will rise.']),
        mc('"Breaking news" es…', ['noticia de última hora', 'noticias rotas', 'noticias falsas', 'las noticias del día anterior']),
        match([
          ['journalist', 'periodista'],
          ['source', 'fuente'],
          ['review', 'reseña'],
          ['front page', 'primera plana'],
        ]),
        fill('I heard a strange piece of ___ today. (noticia)', 'news'),
        fill('Is this website a ___ source? (confiable)', 'reliable'),
        fill('The video ___ viral in one day. (se hizo)', 'went'),
        order('I read it online this morning.', 'Lo leí en internet esta mañana.'),
        order("I don't trust that website.", 'No confío en esa página.'),
        listen('The story was on the front page.'),
        listen('Be careful with fake news.'),
      ],
      exam: [
        mc('"Publicar en redes sociales" es…', ['post', 'publicate', 'mail', 'print']),
        mc('"Current affairs" es…', ['actualidad', 'asuntos corrientes', 'noticias del pasado', 'corriente eléctrica']),
        mc('Elige la correcta:', ["I've got some news for you.", "I've got a news for you.", "I've got some new for you.", "I've got news for you are."]),
        mc('"Anchor" (US) es…', ['presentador de noticias', 'ancla del periódico', 'editor jefe', 'reportero de calle']),
        mc('"Fact-check" significa…', ['verificar datos', 'revisar la ortografía', 'escribir un hecho', 'publicar una noticia']),
        mc('Elige la correcta:', ['The match will be broadcast live.', 'The match will be broadcasted lived.', 'The match will broadcast live by TV.', 'The match will be broadcast alive.']),
        fill('___ to the BBC, the storm is coming. (Según)', 'According'),
        fill('The newspaper ___ the story yesterday. (publicó)', 'published'),
        fill('The film got great ___. (reseñas)', 'reviews'),
        fill('The channel has a million ___. (suscriptores)', 'subscribers'),
        match([
          ['headline', 'titular'],
          ['article', 'artículo'],
          ['coverage', 'cobertura'],
          ['fake news', 'noticias falsas'],
        ]),
        order("I'm not sure the story is true.", 'No estoy seguro de que la historia sea verdad.'),
        order('Did you hear about the fire downtown?', '¿Supiste lo del incendio en el centro?'),
        listen('The video went viral in a day.'),
        listen('What is the source of this information?'),
      ],
    },
  ],
  [
    'b1-complaints',
    {
      id: 'b1-travel-problems',
      level: 'B1',
      title: 'Travel: at the airport and solving problems',
      titleEs: 'Viajes: en el aeropuerto y cómo resolver problemas',
      category: 'skills',
      summary: 'check in, boarding pass, delayed, cancelled, missed my connection, lost luggage',
      goal: 'Moverte por un aeropuerto y resolver problemas típicos de un viaje.',
      keywords: ['viajes', 'aeropuerto', 'vuelo', 'equipaje', 'maleta', 'travel', 'airport', 'flight'],
      lesson: [
        {
          title: 'En el aeropuerto, paso a paso',
          table: {
            head: ['Paso', 'Inglés', 'Español'],
            rows: [
              ['1', 'check in / check-in desk', 'documentar / mostrador'],
              ['2', 'drop off your bags', 'entregar el equipaje'],
              ['3', 'go through security', 'pasar el control de seguridad'],
              ['4', 'go to the gate', 'ir a la puerta de embarque'],
              ['5', 'board the plane', 'abordar el avión'],
              ['6', 'take off / land', 'despegar / aterrizar'],
              ['7', 'baggage reclaim / customs', 'recoger equipaje / aduana'],
            ],
          },
        },
        {
          title: 'Lo que vas a oír',
          examples: [
            ex('Can I see your passport and boarding pass?', '¿Me permite su pasaporte y pase de abordar?'),
            ex('Would you like a window or an aisle seat?', '¿Quiere asiento de ventana o de pasillo?'),
            ex('Did you pack your bags yourself?', '¿Usted mismo hizo sus maletas?'),
            ex('Flight 204 is now boarding at gate 12.', 'El vuelo 204 está abordando en la puerta 12.'),
            ex('Anything to declare?', '¿Algo que declarar?'),
          ],
        },
        {
          title: 'Cuando algo sale mal',
          points: [
            '**delayed** = retrasado · **cancelled** = cancelado · **overbooked** = sobrevendido.',
            '**miss a flight / a connection** = perder un vuelo / una conexión.',
            '**My luggage is lost / My suitcase didn\'t arrive.** = mi equipaje se perdió.',
            '**damaged** = dañado · **a refund** = un reembolso · **compensation** = una indemnización.',
          ],
        },
        {
          title: 'Pedir una solución, con cortesía',
          examples: [
            ex("I've missed my connection. What are my options?", 'Perdí mi conexión. ¿Qué opciones tengo?'),
            ex('Could you put me on the next flight?', '¿Me podría poner en el siguiente vuelo?'),
            ex("My suitcase hasn't arrived. Where can I report it?", 'Mi maleta no llegó. ¿Dónde lo reporto?'),
            ex('Am I entitled to a refund?', '¿Tengo derecho a un reembolso?'),
            ex('Could I have that in writing, please?', '¿Me lo puede dar por escrito, por favor?'),
          ],
          tip: 'Usa **Could you…?** y **Would it be possible to…?** para pedir algo. Suenan firmes pero educados, y ayudan más que *I want…*',
        },
      ],
      vocab: vocab(`
        check in | documentar | You can check in online.
        boarding pass | pase de abordar | Here's your boarding pass.
        gate | puerta de embarque | The flight leaves from gate 9.
        aisle seat | asiento de pasillo | I'd like an aisle seat, please.
        window seat | asiento de ventana | Can I have a window seat?
        hand luggage | equipaje de mano | Only one piece of hand luggage.
        baggage reclaim | recogida de equipaje | Go to baggage reclaim.
        customs | aduana | We went through customs.
        delayed | retrasado | Our flight is delayed.
        cancelled | cancelado | The train was cancelled.
        connection | conexión, escala | I have a connection in Dallas.
        miss | perder (un vuelo, un tren) | We missed the last bus.
        take off | despegar | The plane took off late.
        land | aterrizar | We landed at midnight.
        refund | reembolso | I'd like a refund.
        entitled to | con derecho a | You're entitled to a meal voucher.
        jet lag | jet lag, desfase horario | I've got terrible jet lag.
      `),
      practice: [
        mc('"Pase de abordar" es…', ['boarding pass', 'board ticket', 'entry pass', 'flight paper']),
        mc('"Our flight is ___." (retrasado)', ['delayed', 'late arrived', 'retarded', 'delaying']),
        mc('"Perdí mi conexión." →', ["I've missed my connection.", "I've lost my connection.", "I've failed my connection.", "I've left my connection."]),
        mc('Elige la petición más educada:', ['Could you put me on the next flight?', 'Put me on the next flight.', 'I want the next flight now.', 'You give me the next flight.']),
        mc('"Aduana" es…', ['customs', 'custody', 'duty', 'border pass']),
        match([
          ['gate', 'puerta de embarque'],
          ['aisle seat', 'asiento de pasillo'],
          ['refund', 'reembolso'],
          ['land', 'aterrizar'],
        ]),
        fill('You can ___ in online. (documentar)', 'check'),
        fill('The plane took ___ an hour late. (despegó)', 'off'),
        fill("My suitcase ___ arrived. (no ha llegado)", ["hasn't", 'has not']),
        order('Would you like a window or an aisle seat?', '¿Quiere ventana o pasillo?'),
        order('Am I entitled to a refund?', '¿Tengo derecho a un reembolso?'),
        listen('Flight 204 is now boarding at gate 12.'),
        listen('We went through security quickly.'),
      ],
      exam: [
        mc('"Recogida de equipaje" es…', ['baggage reclaim', 'luggage return', 'bag pick', 'baggage claiming']),
        mc('"Equipaje de mano" es…', ['hand luggage', 'arm baggage', 'hand case', 'small travel']),
        mc('"I\'ve got terrible jet lag" significa…', ['Tengo un desfase horario terrible.', 'Mi vuelo fue terrible.', 'Perdí mi maleta.', 'Tengo miedo a volar.']),
        mc('Elige la correcta:', ['We missed the last train.', 'We lost the last train.', 'We failed the last train.', 'We missed to the last train.']),
        mc('"Anything to declare?" se oye en…', ['la aduana', 'la puerta de embarque', 'el avión', 'el hotel']),
        mc('"Overbooked" significa…', ['sobrevendido', 'reservado de más por ti', 'con exceso de equipaje', 'cancelado']),
        fill('The flight was ___, so we stayed at a hotel. (cancelado)', ['cancelled', 'canceled']),
        fill("You're ___ to a meal voucher. (tienes derecho)", 'entitled'),
        fill('We ___ at midnight. (aterrizamos)', 'landed'),
        fill('I have a ___ in Dallas. (conexión)', 'connection'),
        match([
          ['take off', 'despegar'],
          ['customs', 'aduana'],
          ['delayed', 'retrasado'],
          ['boarding pass', 'pase de abordar'],
        ]),
        order('Could I have that in writing, please?', '¿Me lo puede dar por escrito?'),
        order("My suitcase hasn't arrived.", 'Mi maleta no ha llegado.'),
        listen('Our flight is delayed by two hours.'),
        listen('Where can I report lost luggage?'),
      ],
    },
  ],
  [
    'b1-gerunds-infinitives',
    {
      id: 'b1-dependent-prepositions',
      level: 'B1',
      title: 'Dependent prepositions: interested in, good at, depend on',
      titleEs: 'Preposiciones que acompañan a verbos y adjetivos',
      category: 'grammar',
      summary: 'interested in, good at, afraid of, proud of; depend on, listen to, wait for, apologise for',
      goal: 'Usar la preposición correcta después de verbos y adjetivos comunes.',
      keywords: ['preposiciones', 'interested in', 'depend on', 'good at', 'afraid of'],
      lesson: [
        {
          title: 'Adjetivo + preposición',
          table: {
            head: ['Preposición', 'Adjetivos'],
            rows: [
              ['at', 'good at, bad at, surprised at'],
              ['in', 'interested in, involved in'],
              ['of', 'afraid of, proud of, tired of, full of, aware of, fond of'],
              ['about', 'worried about, excited about, angry about (algo), sorry about'],
              ['with', 'angry with (alguien), pleased with, bored with, familiar with'],
              ['for', 'famous for, responsible for, late for'],
              ['to', 'married to, similar to, kind to, used to'],
              ['from', 'different from'],
            ],
          },
          tip: 'Se dice **married to** (casado con), no *married with*. Y **different from** (también *different to* en el Reino Unido).',
        },
        {
          title: 'Verbo + preposición',
          table: {
            head: ['Preposición', 'Verbos'],
            rows: [
              ['on', 'depend on, rely on, concentrate on, insist on'],
              ['to', 'listen to, belong to, talk to, reply to'],
              ['for', 'wait for, look for, pay for, apologise for, ask for'],
              ['about', 'think about, dream about, complain about, worry about'],
              ['in', 'believe in, succeed in, specialise in'],
              ['of', 'think of, consist of, remind (someone) of'],
              ['with', 'agree with, deal with'],
            ],
          },
        },
        {
          title: 'Después de la preposición: -ing',
          points: [
            'Si después de la preposición va un verbo, se usa **-ing**: *I\'m good at **cooking**.* · *Thanks for **coming**.*',
            'En las preguntas, la preposición suele ir **al final**: *Who are you waiting **for**?* · *What are you worried **about**?*',
          ],
          examples: [
            ex("I'm interested in learning Japanese.", 'Me interesa aprender japonés.'),
            ex('She apologised for being late.', 'Se disculpó por llegar tarde.'),
            ex('It depends on the weather.', 'Depende del clima.'),
            ex('What are you looking for?', '¿Qué estás buscando?'),
          ],
        },
        {
          title: 'Errores típicos de hispanohablantes',
          table: {
            head: ['✗ Error', '✓ Correcto', 'Porque en español…'],
            rows: [
              ['depend of', 'depend on', 'depender de'],
              ['dream with', 'dream about / of', 'soñar con'],
              ['listen music', 'listen to music', 'escuchar música'],
              ['wait the bus', 'wait for the bus', 'esperar el autobús'],
              ['pay the dinner', 'pay for the dinner', 'pagar la cena'],
              ['enter in a room', 'enter a room', 'entrar en un cuarto'],
              ['discuss about', 'discuss (sin preposición)', 'discutir sobre'],
            ],
          },
        },
      ],
      vocab: vocab(`
        interested in | interesado en | I'm interested in art.
        good at | bueno para | She's good at maths.
        afraid of | con miedo a | He's afraid of dogs.
        proud of | orgulloso de | I'm proud of you.
        worried about | preocupado por | Don't be worried about it.
        famous for | famoso por | Monterrey is famous for its mountains.
        different from | diferente de | This is different from the last one.
        married to | casado con | She's married to an engineer.
        depend on | depender de | It depends on the price.
        rely on | contar con, depender de | You can rely on me.
        listen to | escuchar | I listen to podcasts.
        wait for | esperar a | We waited for an hour.
        pay for | pagar (algo) | Who paid for the tickets?
        apologise for | disculparse por | I apologise for the delay.
        dream about | soñar con | I dreamt about you.
        belong to | pertenecer a | This bag belongs to Ana.
        agree with | estar de acuerdo con | I agree with you.
      `),
      practice: [
        mc("I'm good ___ cooking.", ['at', 'in', 'on', 'for']),
        mc('It depends ___ the weather.', ['on', 'of', 'from', 'in']),
        mc("She's married ___ a doctor.", ['to', 'with', 'by', 'at']),
        mc('Elige la correcta:', ['We waited for the bus.', 'We waited the bus.', 'We waited to the bus.', 'We waited on bus for.']),
        mc('Elige la correcta:', ["I'm interested in learning French.", "I'm interested to learning French.", "I'm interested in learn French.", "I'm interesting in learning French."]),
        match([
          ['afraid', 'of'],
          ['worried', 'about'],
          ['famous', 'for'],
          ['different', 'from'],
        ]),
        fill('I listen ___ music every day.', 'to'),
        fill('Who paid ___ the dinner?', 'for'),
        fill("I'm very proud ___ my daughter.", 'of'),
        order('She apologised for being late.', 'Se disculpó por llegar tarde.'),
        order('What are you looking for?', '¿Qué estás buscando?'),
        listen('You can always rely on me.'),
        listen('I agree with you completely.'),
      ],
      exam: [
        mc('I dreamt ___ you last night.', ['about', 'with', 'on', 'at']),
        mc('This bag belongs ___ Ana.', ['to', 'of', 'for', 'at']),
        mc('Elige la correcta:', ["Let's discuss the plan.", "Let's discuss about the plan.", "Let's discuss on the plan.", "Let's discuss of the plan."]),
        mc('Elige la correcta:', ['Thanks for helping me.', 'Thanks for help me.', 'Thanks to helping me.', 'Thanks for to help me.']),
        mc("He's angry ___ me. (con una persona)", ['with', 'about', 'of', 'at for']),
        mc('Elige la correcta:', ['Who are you waiting for?', 'For who are you waiting?', 'Who are you waiting?', 'Who you are waiting for?']),
        fill('I apologise ___ the delay.', 'for'),
        fill("I'm tired ___ waiting.", 'of'),
        fill('You need to concentrate ___ your work.', 'on'),
        fill('She succeeded ___ passing the exam.', 'in'),
        match([
          ['believe', 'in'],
          ['agree', 'with'],
          ['complain', 'about'],
          ['consist', 'of'],
        ]),
        order('It depends on the price.', 'Depende del precio.'),
        order("I'm not very good at swimming.", 'No soy muy bueno para nadar.'),
        listen('This is different from the last one.'),
        listen('What are you worried about?'),
      ],
    },
  ],
  [
    'b1-so-such-too-enough',
    {
      id: 'b1-comparisons',
      level: 'B1',
      title: 'More comparisons: much bigger, not as… as, the more… the more',
      titleEs: 'Comparaciones avanzadas: much, a bit, not as… as y the more… the more',
      category: 'grammar',
      summary: 'much / far / a bit + comparative; (not) as… as; twice as… as; the same as; the more… the better',
      goal: 'Comparar con más precisión: mucho más, un poco más, igual que o cada vez más.',
      keywords: ['comparaciones', 'comparativos', 'mas que', 'menos que', 'tan como', 'comparisons'],
      lesson: [
        {
          title: 'Mucho más y un poco más',
          points: [
            '**much / far / a lot** + comparativo = mucho más: *This phone is **much** cheaper.*',
            '**a bit / a little / slightly** + comparativo = un poco más: *It\'s **a bit** colder today.*',
            '**even** = aún más: *The second film was **even** better.*',
          ],
          examples: [
            ex('The train is much faster than the bus.', 'El tren es mucho más rápido que el autobús.'),
            ex("I'm feeling a bit better today.", 'Hoy me siento un poco mejor.'),
          ],
          tip: 'Error común: *very cheaper* ✗ → **much** *cheaper* ✓. *Very* no va con comparativos.',
        },
        {
          title: 'As… as y not as… as',
          points: [
            '**as + adjetivo + as** = tan… como: *He\'s **as tall as** his father.*',
            '**not as… as** = menos… que: *The book is**n\'t as good as** the film.*',
            '**twice / three times as… as** = el doble / el triple: *It\'s **twice as expensive as** the old one.*',
            '**the same as** = igual que · **similar to** = parecido a · **different from** = diferente de.',
          ],
        },
        {
          title: 'Cada vez más',
          points: [
            'Se repite el comparativo con **and**: *It\'s getting **hotter and hotter**.* (cada vez hace más calor)',
            'Con adjetivos largos: ***more and more** expensive* (cada vez más caro).',
          ],
          examples: [
            ex('English is becoming more and more important.', 'El inglés es cada vez más importante.'),
            ex('The days are getting longer and longer.', 'Los días son cada vez más largos.'),
          ],
        },
        {
          title: 'The more… the more',
          body: 'Para decir que una cosa aumenta junto con otra: **the + comparativo…, the + comparativo**.',
          examples: [
            ex('The more you practise, the better you get.', 'Cuanto más practicas, mejor te sale.'),
            ex('The sooner, the better.', 'Cuanto antes, mejor.'),
            ex('The older I get, the less I worry.', 'Cuanto mayor me hago, menos me preocupo.'),
          ],
          tip: 'No olvides **the** en las dos partes: *More you practise, better you get* ✗.',
        },
      ],
      vocab: vocab(`
        much better | mucho mejor | I feel much better now.
        far more | muchísimo más | It's far more difficult than I thought.
        a bit | un poco | It's a bit cheaper online.
        slightly | ligeramente | Prices are slightly higher this year.
        even | aún, todavía (más) | Today is even hotter.
        as… as | tan… como | She's as clever as her sister.
        not as… as | no tan… como | It isn't as cold as yesterday.
        twice as | el doble de | It's twice as big.
        the same as | igual que | My phone is the same as yours.
        similar to | parecido a | Your accent is similar to mine.
        more and more | cada vez más | It's more and more popular.
        the sooner the better | cuanto antes, mejor | Call him, the sooner the better.
      `),
      practice: [
        mc('The train is ___ faster than the bus.', ['much', 'very', 'more', 'so']),
        mc("It isn't ___ cold ___ yesterday.", ['as / as', 'so / than', 'more / than', 'as / than']),
        mc('"Cuanto más practicas, mejor te sale." →', ['The more you practise, the better you get.', 'More you practise, better you get.', 'The more you practise, more better you get.', 'Most you practise, best you get.']),
        mc('"Cada vez más caliente" →', ['hotter and hotter', 'more and more hot', 'hot and hotter', 'the hotter hot']),
        mc('Elige la correcta:', ['My phone is the same as yours.', 'My phone is the same than yours.', 'My phone is same like yours.', 'My phone is the same that yours.']),
        match([
          ['a bit', 'un poco'],
          ['far more', 'muchísimo más'],
          ['even', 'aún más'],
          ['twice as', 'el doble de'],
        ]),
        fill("I'm feeling a ___ better today. (poco)", ['bit', 'little']),
        fill('The second film was ___ better. (aún)', 'even'),
        fill('Your accent is similar ___ mine.', 'to'),
        order('It is twice as expensive as the old one.', 'Cuesta el doble que el anterior.'),
        order('The days are getting longer and longer.', 'Los días son cada vez más largos.'),
        listen('The sooner, the better.'),
        listen('The book is not as good as the film.'),
      ],
      exam: [
        mc("It's ___ more difficult than I thought. (muchísimo)", ['far', 'very', 'so', 'too']),
        mc('Prices are ___ higher this year. (ligeramente)', ['slightly', 'lightly', 'little', 'few']),
        mc('Elige la correcta:', ["She's as tall as her brother.", "She's as taller as her brother.", "She's so tall than her brother.", "She's as tall than her brother."]),
        mc('Elige la correcta:', ['English is more and more important.', 'English is more important and important.', 'English is most and most important.', 'English is the more important.']),
        mc('"The older I get, the less I worry" significa…', ['Cuanto mayor me hago, menos me preocupo.', 'Soy mayor y me preocupo menos que antes.', 'Me preocupa hacerme mayor.', 'Los mayores se preocupan menos.']),
        mc('Elige la correcta:', ['This is very different from that.', 'This is very different that that.', 'This is very different of that.', 'This is much different than of that.']),
        fill('The more you read, the ___ you learn. (más)', 'more'),
        fill("It's ___ times as big as my flat. (tres)", 'three'),
        fill('Life is getting ___ and more expensive.', 'more'),
        fill("This one isn't ___ comfortable as the other one.", 'as'),
        match([
          ['the same as', 'igual que'],
          ['similar to', 'parecido a'],
          ['different from', 'diferente de'],
          ['as… as', 'tan… como'],
        ]),
        order('I feel much better now.', 'Me siento mucho mejor ahora.'),
        order('The more I study, the more I understand.', 'Cuanto más estudio, más entiendo.'),
        listen("It's a bit cheaper online."),
        listen('Today is even hotter than yesterday.'),
      ],
    },
  ],
];
