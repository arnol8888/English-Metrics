import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

/** Topics added in the second round, each placed after the topic named first. */
export const part5: [string, Unit][] = [
  [
    'c1-future-in-the-past',
    {
      id: 'c1-small-talk-networking',
      level: 'C1',
      title: 'Small talk and networking',
      titleEs: 'Charla casual y networking',
      category: 'skills',
      summary: "So, how do you know the host? What line of work are you in? It's been great talking to you.",
      goal: 'Iniciar, mantener y cerrar con naturalidad una conversación con desconocidos en eventos sociales o profesionales.',
      lesson: [
        {
          title: 'Romper el hielo',
          examples: [
            ex('So, how do you know Sarah?', 'Y, ¿de dónde conoces a Sarah?'),
            ex("Have you been to one of these events before?", '¿Ya habías venido a uno de estos eventos?'),
            ex("I don't think we've met. I'm Diego.", 'Creo que no nos conocemos. Soy Diego.'),
            ex('What line of work are you in?', '¿A qué te dedicas?'),
          ],
          tip: 'Temas seguros: el evento, el lugar, viajes, el clima, el trabajo en general. Mejor evita al principio dinero, política y religión.',
        },
        {
          title: 'Mantener la conversación viva',
          points: [
            'Preguntas abiertas: **What got you into that? / How are you finding it?**',
            'Mostrar interés: **Really? That must be fascinating. / Oh, how come?**',
            'Compartir algo tuyo para equilibrar: **Funnily enough, I…** (curiosamente, yo…)',
            'Retomar: **Going back to what you said about…**',
          ],
        },
        {
          title: 'Cerrar sin ser brusco',
          examples: [
            ex("Anyway, I'd better let you mingle.", 'Bueno, te dejo que sigas saludando a la gente.'),
            ex("It's been great talking to you.", 'Fue un gusto platicar contigo.'),
            ex("Let's keep in touch. Shall I connect with you on LinkedIn?", 'Sigamos en contacto. ¿Te agrego en LinkedIn?'),
            ex("I'll drop you an email next week.", 'Te escribo un correo la próxima semana.'),
          ],
          tip: '**Anyway** al inicio es una señal clara de que quieres cerrar la conversación.',
        },
      ],
      vocab: vocab(`
        small talk | charla casual
        networking | hacer contactos
        break the ice | romper el hielo
        mingle | socializar con varios en un evento
        host | anfitrión
        line of work | profesión / ramo
        how come | ¿cómo es que? / ¿por qué?
        funnily enough | curiosamente
        keep in touch | seguir en contacto
        drop someone a line | escribirle unas líneas a alguien
        business card | tarjeta de presentación
        catch up | ponerse al día | Let's catch up soon.
      `),
      practice: [
        mc('Pregunta natural para iniciar en una fiesta:', ['So, how do you know the host?', 'How much do you earn?', 'Who did you vote for?', 'Why are you here alone?']),
        mc('"What line of work are you in?" significa…', ['¿A qué te dedicas?', '¿En qué fila estás?', '¿Qué estás esperando?', '¿Dónde trabajas exactamente?']),
        mc('Para cerrar con cortesía:', ["Anyway, it's been great talking to you.", 'OK, bye, I go now.', "I'm bored, see you.", 'Stop talking, please.']),
        mc('"Mingle" significa…', ['socializar con varios en un evento', 'mezclar bebidas', 'bailar', 'presentarse formalmente']),
        fill("I don't think we've ___. I'm Laura.", 'met'),
        fill("Let's keep in ___. Here's my card.", 'touch'),
        fill("___ enough, I studied there too! (curiosamente)", 'Funnily'),
        match([
          ['host', 'anfitrión'],
          ['business card', 'tarjeta de presentación'],
          ['catch up', 'ponerse al día'],
          ['break the ice', 'romper el hielo'],
        ]),
        order('Have you been to one of these events before?', '¿Ya habías venido a uno de estos eventos?'),
        listen("Anyway, I'd better let you mingle. It's been lovely talking to you."),
      ],
      exam: [
        mc('"How come?" equivale a…', ['Why?', 'How?', 'Come here?', 'When?']),
        mc('Para mostrar interés:', ['Really? That must be fascinating.', 'Whatever.', 'I see. Next topic.', 'Is that all?']),
        mc('"I\'ll drop you a line" significa…', ['te escribiré', 'te dejaré caer', 'te llamaré ahora', 'te quitaré de la lista']),
        mc('Tema que conviene evitar al principio:', ['how much money they make', 'the venue', 'their journey', 'the food']),
        mc('"Anyway…" al empezar una frase suele indicar que…', ['quieres cerrar o cambiar de tema', 'estás enojado', 'vas a dar una opinión fuerte', 'no entendiste']),
        fill('Going ___ to what you said about Japan, when were you there?', 'back'),
        fill("We should ___ up properly over coffee sometime.", 'catch'),
        fill("Small talk is a good way to break the ___.", 'ice'),
        fill('What got you ___ photography?', 'into'),
        match([
          ['networking', 'hacer contactos'],
          ['small talk', 'charla casual'],
          ['funnily enough', 'curiosamente'],
          ['line of work', 'profesión'],
        ]),
        order("It's been great talking to you.", 'Fue un gusto platicar contigo.'),
        listen('So, what line of work are you in?'),
      ],
    },
  ],
  [
    'c1-emphasis',
    {
      id: 'c1-whatever-however',
      level: 'C1',
      title: 'Whatever, whoever, however and no matter',
      titleEs: 'Whatever, whoever, however y no matter',
      category: 'grammar',
      summary: 'Whatever you do, don\'t panic. However hard I try… No matter what happens… wherever you go',
      goal: 'Usar las palabras en -ever y no matter para hablar de cualquier opción o circunstancia.',
      lesson: [
        {
          title: '-ever = cualquier… / no importa…',
          table: {
            head: ['Palabra', 'Significado', 'Ejemplo'],
            rows: [
              ['whatever', 'lo que sea', 'Whatever you decide, I\'ll support you.'],
              ['whoever', 'quien sea', 'Whoever wins, it\'ll be a great match.'],
              ['whichever', 'cualquiera (de un grupo limitado)', 'Take whichever seat you like.'],
              ['wherever', 'dondequiera', 'Wherever you go, take a map.'],
              ['whenever', 'cada vez que / cuando sea', 'Come whenever you want.'],
              ['however + adj/adv', 'por muy… que', 'However hard I try, I can\'t do it.'],
            ],
          },
          tip: 'Después de estas palabras, para el futuro se usa **presente**: *Whatever happens tomorrow…* (no *will happen*).',
        },
        {
          title: 'No matter + palabra interrogativa',
          body: 'Tiene el mismo significado y es un poco más enfático.',
          examples: [
            ex("No matter what you say, I won't change my mind.", 'Digas lo que digas, no voy a cambiar de opinión.'),
            ex('No matter how tired she is, she always goes running.', 'Por muy cansada que esté, siempre sale a correr.'),
            ex('Call me, no matter how late it is.', 'Llámame, no importa lo tarde que sea.'),
          ],
        },
        {
          title: 'Usos especiales',
          points: [
            '**However** como conector (*sin embargo*) es distinto: va al inicio, seguido de coma.',
            '**Whatever** solo, en tono seco = *lo que sea / me da igual*: puede sonar maleducado.',
            'Énfasis en preguntas: **Whatever** do you mean? / **Whoever** told you that? (= ¿qué demonios…?).',
          ],
        },
      ],
      vocab: vocab(`
        whatever | lo que sea
        whoever | quien sea
        whichever | cualquiera de
        wherever | dondequiera
        whenever | cuando sea / cada vez que
        however hard | por mucho que
        no matter what | pase lo que pase
        no matter how | por muy… que
        panic | entrar en pánico | Whatever you do, don't panic.
        support | apoyar
        regardless | de todos modos / sin importar
        stubborn | terco
      `),
      practice: [
        mc('___ you do, don\'t open that door.', ['Whatever', 'However', 'Wherever', 'Whoever']),
        mc('___ hard he studies, he never passes maths.', ['However', 'Whatever', 'No matter', 'Whenever']),
        mc('Whatever ___ tomorrow, we\'ll stay calm.', ['happens', 'will happen', 'happened', 'would happen']),
        mc('There are two buses. Take ___ comes first.', ['whichever', 'whatever', 'whoever', 'wherever']),
        fill('No ___ where you live, the rules are the same.', 'matter'),
        fill('___ broke the window must pay for it. (quien sea)', 'Whoever'),
        fill('You can visit us ___ you like. We\'re always home. (cuando sea)', 'whenever'),
        match([
          ['wherever', 'dondequiera'],
          ['whoever', 'quien sea'],
          ['whatever', 'lo que sea'],
          ['whenever', 'cuando sea'],
        ]),
        order("No matter what happens, I'll be there.", 'Pase lo que pase, ahí estaré.'),
        listen('However late it is, call me when you arrive.'),
      ],
      exam: [
        mc('Elige la correcta:', ['However much it costs, we need it.', 'Whatever much it costs, we need it.', 'However it costs much, we need it.', 'No matter it costs much, we need it.']),
        mc('Elige la correcta:', ["Wherever you go, I'll follow you.", "Wherever you will go, I'll follow you.", "Wherever do you go, I'll follow you.", "Where ever you went, I'll follow you."]),
        mc('"Whoever told you that?" expresa…', ['sorpresa o incredulidad', 'una pregunta neutral', 'una orden', 'un deseo']),
        mc('"No matter how" equivale a…', ['however', 'whatever', 'whichever', 'whoever']),
        mc('Elige la correcta:', ["I'll support you, whatever you decide.", "I'll support you, whatever you will decide.", "I'll support you, however you decide what.", "I'll support you, no matter you decide."]),
        fill('No matter ___ much you earn, save some of it.', 'how'),
        fill('___ of the two dresses you choose, you\'ll look great.', 'Whichever'),
        fill("He's so ___. Whatever we say, he does it his way. (terco)", 'stubborn'),
        fill('___ you do, don\'t forget your passport.', 'Whatever'),
        match([
          ['regardless', 'sin importar'],
          ['panic', 'entrar en pánico'],
          ['support', 'apoyar'],
          ['however hard', 'por mucho que'],
        ]),
        order('Whoever finishes first can go home.', 'Quien termine primero se puede ir a casa.'),
        listen("No matter what you say, I'm not going to change my mind."),
      ],
    },
  ],
  [
    'c1-hedging',
    {
      id: 'c1-diplomatic-language',
      level: 'C1',
      title: 'Diplomatic language and giving feedback',
      titleEs: 'Lenguaje diplomático y cómo dar retroalimentación',
      category: 'skills',
      summary: "I was wondering if… It might be worth… That's not quite what we agreed. Perhaps we could…",
      goal: 'Suavizar críticas, desacuerdos y peticiones para sonar profesional y respetuoso.',
      lesson: [
        {
          title: 'Técnicas para suavizar',
          table: {
            head: ['Técnica', 'Directo', 'Diplomático'],
            rows: [
              ['Pasado continuo', 'I want to ask you…', 'I was wondering if I could ask you…'],
              ['Modal', 'This is a problem.', 'This could be a problem.'],
              ['Negativo + adjetivo positivo', 'The report is bad.', "The report isn't quite as strong as it could be."],
              ['Pregunta en vez de orden', 'Change the date.', 'Would it be possible to change the date?'],
              ['Minimizar', 'There are problems.', 'There are a few minor issues.'],
              ['Perspectiva propia', 'You are wrong.', "I'm not sure I see it that way."],
            ],
          },
        },
        {
          title: 'Dar retroalimentación',
          points: [
            'Empieza por lo positivo: **I really liked the way you…**',
            'Sugiere en vez de criticar: **It might be worth… / You may want to consider…**',
            'Hazlo concreto: **One thing that could make it even better is…**',
            'Cierra con apoyo: **Let me know if you\'d like to go through it together.**',
          ],
          examples: [
            ex("Overall it's a great draft. It might be worth adding a few more examples.", 'En general es un buen borrador. Valdría la pena añadir más ejemplos.'),
          ],
        },
        {
          title: 'Decir que no y desacuerdos en reuniones',
          examples: [
            ex("I'm afraid that won't be possible this week.", 'Me temo que esta semana no será posible.'),
            ex("That's not quite what we agreed.", 'No es exactamente lo que acordamos.'),
            ex('I take your point, but have we considered the cost?', 'Entiendo tu punto, pero ¿hemos considerado el costo?'),
            ex('Perhaps we could look at this from a different angle.', 'Quizá podríamos verlo desde otro ángulo.'),
          ],
          tip: 'En inglés británico, **quite**, **a bit** y **slightly** a menudo esconden un problema serio: *There\'s slight concern* puede significar *estamos muy preocupados*.',
        },
      ],
      vocab: vocab(`
        diplomatic | diplomático
        feedback | retroalimentación
        tactful | con tacto | Try to be more tactful.
        blunt | directo / brusco
        wonder | preguntarse | I was wondering if you could help.
        consider | considerar
        worth | valer la pena | It might be worth checking.
        issue | asunto / problema
        concern | preocupación
        draft | borrador
        constructive | constructivo
        tone down | suavizar | You should tone down the email.
        come across as | dar la impresión de ser | He comes across as rude.
      `),
      practice: [
        mc('Versión más diplomática de "Send me the report":', ['Could you send me the report when you have a moment?', 'Send the report now.', 'You must send me the report.', 'I want the report.']),
        mc('"The results aren\'t quite what we expected" significa…', ['los resultados son peores de lo esperado', 'los resultados son excelentes', 'no hay resultados', 'esperábamos menos']),
        mc('"Blunt" significa…', ['demasiado directo', 'diplomático', 'tímido', 'divertido']),
        mc('Para sugerir un cambio:', ['It might be worth adding a summary.', 'Add a summary, obviously.', 'Your report has no summary, bad.', 'Why no summary?']),
        fill('I was ___ if we could move the meeting to Friday.', 'wondering'),
        fill("I take your ___, but I'm worried about the budget.", 'point'),
        fill('Your email sounds a bit aggressive. Maybe ___ it down? (suavizarlo)', 'tone'),
        match([
          ['tactful', 'con tacto'],
          ['feedback', 'retroalimentación'],
          ['concern', 'preocupación'],
          ['draft', 'borrador'],
        ]),
        order("I'm not sure I see it that way.", 'No estoy seguro de verlo así.'),
        listen('Would it be possible to extend the deadline by a couple of days?'),
      ],
      exam: [
        mc('Desacuerdo diplomático:', ["I'm not sure that's the best approach.", "That's a stupid idea.", 'No, wrong.', 'You never think.']),
        mc('"He comes across as arrogant" significa…', ['da la impresión de ser arrogante', 'se cruza con gente arrogante', 'es arrogante sin duda', 'llega con arrogancia']),
        mc('Minimizar un problema:', ['There are a few minor issues.', 'There are huge problems.', 'Everything is wrong.', 'There are issues, as always.']),
        mc('Retroalimentación constructiva empieza con…', ['algo positivo', 'el error más grave', 'una amenaza', 'una comparación con otro']),
        mc('"You may want to consider…" es…', ['una sugerencia cortés', 'una orden', 'una amenaza', 'un elogio']),
        fill("I'm ___ that won't be possible. We're fully booked. (me temo)", 'afraid'),
        fill('It might be ___ checking the figures again.', 'worth'),
        fill("That's not ___ what we agreed in the contract.", 'quite'),
        fill("Thanks for your ___. It's really useful. (retroalimentación)", 'feedback'),
        match([
          ['blunt', 'brusco'],
          ['issue', 'problema'],
          ['constructive', 'constructivo'],
          ['consider', 'considerar'],
        ]),
        order('Perhaps we could look at this from a different angle.', 'Quizá podríamos verlo desde otro ángulo.'),
        listen("Overall it's very good, but it might be worth adding a few more examples."),
      ],
    },
  ],
  [
    'c1-advanced-collocations',
    {
      id: 'c1-business-economics',
      level: 'C1',
      title: 'Business and economics',
      titleEs: 'Negocios y economía',
      category: 'vocabulary',
      summary: 'launch a product, market share, profit margin, recession, inflation, merger, go bankrupt',
      goal: 'Entender y comentar noticias económicas y hablar de empresas con precisión.',
      lesson: [
        {
          title: 'La vida de una empresa',
          points: [
            '**set up / start up** a business (fundar), **launch** a product (lanzar).',
            '**expand** into new markets (expandirse), **gain market share** (ganar cuota de mercado).',
            '**merge with** another company (fusionarse) / **take over** a company (adquirir): *a merger, a takeover*.',
            '**cut costs**, **lay off** staff (despedir por recortes), **go bankrupt / go bust** (quebrar).',
          ],
          tip: '**fire** = despedir por algo que hizo la persona; **lay off / make redundant** = despedir por motivos económicos.',
        },
        {
          title: 'Dinero y resultados',
          table: {
            head: ['Inglés', 'Significado'],
            rows: [
              ['revenue / turnover', 'ingresos / facturación'],
              ['profit / loss', 'ganancia / pérdida'],
              ['profit margin', 'margen de ganancia'],
              ['break even', 'llegar al punto de equilibrio'],
              ['shareholders', 'accionistas'],
              ['investment', 'inversión'],
              ['overheads', 'gastos generales fijos'],
            ],
          },
        },
        {
          title: 'La economía en las noticias',
          examples: [
            ex('The country is heading for a recession.', 'El país va rumbo a una recesión.'),
            ex('Inflation has risen to five per cent.', 'La inflación ha subido al cinco por ciento.'),
            ex('The central bank has raised interest rates.', 'El banco central ha subido las tasas de interés.'),
            ex('Unemployment is at its lowest level in a decade.', 'El desempleo está en su nivel más bajo en una década.'),
            ex('The economy is showing signs of recovery.', 'La economía muestra señales de recuperación.'),
          ],
        },
      ],
      vocab: vocab(`
        launch | lanzar | They launched the product in May.
        market share | cuota de mercado
        merger | fusión
        takeover | adquisición
        go bankrupt | quebrar
        lay off | despedir (por recorte)
        revenue | ingresos
        profit margin | margen de ganancia
        break even | llegar al punto de equilibrio
        shareholder | accionista
        recession | recesión
        inflation | inflación
        interest rate | tasa de interés
        unemployment | desempleo
        recovery | recuperación
      `),
      practice: [
        mc('Despedir a empleados por recortes:', ['lay off', 'fire for stealing', 'take over', 'set up']),
        mc('"Break even" significa…', ['no ganar ni perder', 'quebrar', 'romper un récord', 'ganar mucho']),
        mc('Cuando una empresa compra otra:', ['takeover', 'launch', 'recession', 'overheads']),
        mc('"Shareholders" son…', ['accionistas', 'socios de un club', 'empleados', 'clientes fieles']),
        fill('The company went ___ after five years of losses. (quebró)', ['bankrupt', 'bust']),
        fill('We plan to ___ the new app in September. (lanzar)', 'launch'),
        fill('The central bank raised interest ___ again.', 'rates'),
        match([
          ['revenue', 'ingresos'],
          ['merger', 'fusión'],
          ['inflation', 'inflación'],
          ['unemployment', 'desempleo'],
        ]),
        order('The company has gained market share this year.', 'La empresa ha ganado cuota de mercado este año.'),
        listen('Experts say the economy is heading for a recession.'),
      ],
      exam: [
        mc('Elige la colocación correcta:', ['cut costs', 'cut profits up', 'make costs down', 'do costs']),
        mc('"Overheads" son…', ['gastos generales fijos', 'ganancias extra', 'jefes de área', 'impuestos'] ),
        mc('Elige la correcta:', ['The two banks are going to merge.', 'The two banks are going to merger.', 'The two banks are going to take on.', 'The two banks are going to bankrupt.']),
        mc('"Signs of recovery" significa…', ['señales de recuperación', 'señales de crisis', 'avisos de cobro', 'signos de recaída']),
        mc('Diferencia entre "fire" y "lay off":', ['fire es por culpa del empleado; lay off es por motivos económicos', 'son iguales', 'lay off es temporal, fire es para siempre', 'fire es para directivos']),
        fill('Our profit ___ is only 5%, so we need to raise prices.', 'margin'),
        fill('Inflation has ___ to 4% this year. (subido)', 'risen'),
        fill('They set ___ the company in their garage.', 'up'),
        fill('The ___ rate is the lowest in ten years. (desempleo)', 'unemployment'),
        match([
          ['shareholder', 'accionista'],
          ['recession', 'recesión'],
          ['takeover', 'adquisición'],
          ['recovery', 'recuperación'],
        ]),
        order('The company expects to break even next year.', 'La empresa espera llegar al punto de equilibrio el próximo año.'),
        listen('Revenue rose by twelve per cent, but profits fell.'),
      ],
    },
  ],
  [
    'c1-cohesion',
    {
      id: 'c1-essay-writing',
      level: 'C1',
      title: 'Writing an argumentative essay',
      titleEs: 'Escribir un ensayo argumentativo',
      category: 'skills',
      summary: 'thesis statement, topic sentences, it could be argued that…, admittedly…, on balance…',
      goal: 'Planear y escribir un ensayo argumentativo bien organizado, con tesis, argumentos y conclusión.',
      lesson: [
        {
          title: 'La estructura',
          points: [
            '**Introducción**: presenta el tema, explica por qué importa y da tu **tesis** (tu postura).',
            '**Párrafos de desarrollo**: cada uno empieza con una **topic sentence** (idea principal), luego explicación, ejemplo y relación con la tesis.',
            '**Contraargumento**: reconoce la otra postura y respóndela.',
            '**Conclusión**: resume sin repetir palabra por palabra y da una reflexión final. No añadas ideas nuevas.',
          ],
        },
        {
          title: 'Frases para cada parte',
          table: {
            head: ['Función', 'Frases'],
            rows: [
              ['Presentar el tema', 'It is often claimed that… / In recent years, there has been growing concern about…'],
              ['Dar la tesis', 'This essay will argue that… / I firmly believe that…'],
              ['Añadir', 'Furthermore, … / What is more, … / In addition to this, …'],
              ['Contraargumento', 'Admittedly, … / It could be argued that… / Critics point out that…'],
              ['Refutar', 'However, this overlooks the fact that… / Nevertheless, …'],
              ['Concluir', 'On balance, … / All things considered, … / In conclusion, …'],
            ],
          },
        },
        {
          title: 'Estilo académico',
          points: [
            'Sin contracciones y sin palabras coloquiales (*a lot of → a great deal of / numerous*).',
            'Impersonal cuando convenga: *It is widely believed that…*',
            'Parafrasea la pregunta en la introducción en lugar de copiarla.',
            'Varía los conectores: no empieces todas las oraciones con *Also*.',
          ],
          examples: [
            ex('It could be argued that social media brings people closer together.', 'Podría argumentarse que las redes sociales acercan a las personas.'),
            ex('However, this overlooks the impact on mental health.', 'Sin embargo, esto pasa por alto el impacto en la salud mental.'),
            ex('On balance, the disadvantages outweigh the advantages.', 'En general, las desventajas pesan más que las ventajas.'),
          ],
        },
      ],
      vocab: vocab(`
        thesis | tesis
        topic sentence | oración principal (de un párrafo)
        argue | argumentar / sostener
        claim | afirmar / afirmación
        admittedly | es cierto que
        overlook | pasar por alto
        outweigh | pesar más que
        on balance | en general / sopesándolo todo
        furthermore | además
        nevertheless | no obstante
        widely | ampliamente
        evidence | pruebas / evidencia
        paraphrase | parafrasear
      `),
      practice: [
        mc('Frase para reconocer el argumento contrario:', ['Admittedly,', 'Furthermore,', 'In conclusion,', 'Firstly,']),
        mc('"On balance" se usa sobre todo en…', ['la conclusión', 'el título', 'el primer ejemplo', 'la bibliografía']),
        mc('Versión académica de "a lot of people":', ['a great number of people', 'loads of people', 'tons of people', 'lots and lots of people']),
        mc('La conclusión NO debe…', ['añadir ideas nuevas', 'resumir los argumentos', 'reformular la tesis', 'dar una reflexión final']),
        fill('It could be ___ that tourism damages local culture.', 'argued'),
        fill('The benefits clearly ___ the risks. (pesan más que)', 'outweigh'),
        fill("However, this ___ the fact that many people can't afford it. (pasa por alto)", 'overlooks'),
        match([
          ['furthermore', 'además'],
          ['nevertheless', 'no obstante'],
          ['claim', 'afirmación'],
          ['thesis', 'tesis'],
        ]),
        order('This essay will argue that school uniforms should be optional.', 'Este ensayo sostendrá que el uniforme escolar debería ser opcional.'),
        listen('It is widely believed that technology has improved our lives.'),
      ],
      exam: [
        mc('Elige la frase más académica:', ['It is widely believed that exercise reduces stress.', "Everybody knows exercise is good, right?", "Exercise is cool 'cause it reduces stress.", "I think that maybe exercise is kind of good."]),
        mc('Una "topic sentence" es…', ['la idea principal de un párrafo', 'el título del ensayo', 'la última oración del ensayo', 'una cita de un experto']),
        mc('Para añadir un argumento:', ['What is more,', 'Admittedly,', 'On balance,', 'Nevertheless,']),
        mc('En la introducción conviene…', ['parafrasear la pregunta y dar tu tesis', 'copiar la pregunta palabra por palabra', 'dar todos los ejemplos', 'contar una anécdota larga']),
        mc('"Critics point out that…" introduce…', ['una postura contraria', 'la conclusión', 'un dato a favor', 'la tesis']),
        fill('All things ___, I believe the law should change.', 'considered'),
        fill('In recent years, there has been growing ___ about plastic waste. (preocupación)', 'concern'),
        fill('___, it is true that cars give us freedom. (Es cierto que)', 'Admittedly'),
        fill('You should ___ the question in your own words. (parafrasear)', 'paraphrase'),
        match([
          ['on balance', 'en general'],
          ['overlook', 'pasar por alto'],
          ['evidence', 'evidencia'],
          ['argue', 'sostener'],
        ]),
        order('On balance the advantages outweigh the disadvantages.', 'En general, las ventajas pesan más que las desventajas.', ['On balance, the advantages outweigh the disadvantages.']),
        listen('However, this argument overlooks the cost to the environment.'),
      ],
    },
  ],
  [
    'c1-word-formation',
    {
      id: 'c1-connected-speech',
      level: 'C1',
      title: 'Connected speech and intonation',
      titleEs: 'El habla encadenada y la entonación',
      category: 'skills',
      summary: 'linking (an_apple), weak forms (/tə/, /ən/), elision (nex(t) week), gonna, wanna, sentence stress',
      goal: 'Entender el inglés hablado rápido y sonar más natural al encadenar palabras.',
      lesson: [
        {
          title: 'Unir palabras (linking)',
          points: [
            'Consonante + vocal se unen: **turn_off** suena *tur-noff*, **an_apple** suena *a-napple*.',
            'Entre dos vocales aparece un sonido /j/ o /w/: **I_agree** (*I-yagree*), **go_out** (*go-wout*).',
            'En inglés británico, una r final suena si sigue vocal: **far_away** (*fa-raway*).',
          ],
          examples: [ex('Pick it up and put it on.', 'Recógelo y póntelo.'), ex('Not at all.', 'Para nada.')],
        },
        {
          title: 'Formas débiles',
          body: 'Las palabras gramaticales (to, of, and, for, can, was) casi nunca se pronuncian completas: su vocal se reduce a /ə/ (el sonido "schwa").',
          table: {
            head: ['Palabra', 'Forma débil', 'Ejemplo'],
            rows: [
              ['to', '/tə/', 'I want to go.'],
              ['of', '/əv/', 'a cup of tea'],
              ['and', '/ən/', 'fish and chips'],
              ['can', '/kən/', 'I can swim.'],
              ['was', '/wəz/', 'He was late.'],
            ],
          },
          tip: 'En respuestas cortas se usa la forma fuerte: *Yes, I **can**.* /kæn/',
        },
        {
          title: 'Elisión, asimilación y acento de frase',
          points: [
            'Se pierden sonidos: **nex(t) week**, **las(t) night**, **san(d)wich**.',
            'Se mezclan sonidos: **did you** → *didja*, **would you** → *wouldja*, **ten boys** → *tem boys*.',
            'Informal (al hablar, no al escribir formalmente): **gonna** (going to), **wanna** (want to), **gotta** (got to).',
            'El acento de frase cae en las palabras importantes y cambia el sentido: *I didn\'t say **she** stole it* vs. *I didn\'t say she **stole** it.*',
          ],
          examples: [
            ex('Did you see him last night?', '¿Lo viste anoche?'),
            ex("What are you going to do next week?", '¿Qué vas a hacer la próxima semana?'),
          ],
        },
      ],
      vocab: vocab(`
        connected speech | habla encadenada
        linking | enlace entre palabras
        weak form | forma débil
        schwa | sonido schwa (la vocal neutra /ə/)
        elision | elisión (pérdida de un sonido)
        intonation | entonación
        stress | acento / énfasis
        rising | ascendente
        falling | descendente
        mumble | murmurar
        accent | acento (regional)
        native speaker | hablante nativo
      `),
      practice: [
        mc('En "a cup of tea", "of" suena…', ['/əv/', '/ɒf/', '/of/ como en español', '/ɔːf/']),
        mc('"Did you" en habla rápida suena como…', ['didja', 'did-yu muy separado', 'dido', 'diyu']),
        mc('"Gonna" equivale a…', ['going to', 'got to', 'want to', 'go now']),
        mc('¿En qué caso "can" se dice completo /kæn/?', ['Yes, I can.', 'I can swim.', 'You can go.', 'We can try.']),
        fill('En "next week" normalmente desaparece el sonido de la letra ___.', 't'),
        fill('La vocal neutra /ə/ se llama ___.', 'schwa'),
        match([
          ['wanna', 'want to'],
          ['gotta', 'got to'],
          ['gonna', 'going to'],
          ['didja', 'did you'],
        ]),
        listen('Pick it up and put it on the table.'),
        listen("What are you going to do at the weekend?"),
        listen('Would you like a cup of tea?'),
      ],
      exam: [
        mc('"Turn off" encadenado suena…', ['tur-noff', 'turn-off con pausa', 'tur-off', 'tun-off']),
        mc('"Fish and chips": "and" se reduce a…', ['/ən/', '/ænd/', '/and/', '/end/']),
        mc('La elisión es…', ['la desaparición de un sonido', 'el cambio de acento regional', 'subir la voz al final', 'una pausa larga']),
        mc('"I didn\'t say SHE stole it" implica que…', ['otra persona lo robó', 'no lo robó, lo tomó prestado', 'no lo dije, lo escribí', 'robó otra cosa']),
        mc('Normalmente se escribe "gonna"…', ['solo en mensajes informales o al reproducir el habla', 'en correos formales', 'en ensayos académicos', 'en cartas de presentación']),
        fill('En "last night" la ___ de "last" suele desaparecer.', 't'),
        fill('Las preguntas de sí o no suelen tener entonación ___. (ascendente)', 'rising'),
        listen('I want to go out and have something to eat.'),
        listen('Did you see that film last night?'),
        listen("I'm going to tell you a story."),
      ],
    },
  ],
];
