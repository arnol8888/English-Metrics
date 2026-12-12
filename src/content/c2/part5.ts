import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

/** Topics added in the second round, each placed after the topic named first. */
export const part5: [string, Unit][] = [
  [
    'c2-tense-aspect-nuance',
    {
      id: 'c2-articles-determiners',
      level: 'C2',
      title: 'Articles and determiners: the finer points',
      titleEs: 'Artículos y determinantes: los matices',
      category: 'grammar',
      summary: 'the rich, a Mr Jones, the Picasso, such a / quite a, few vs a few, either / each / every',
      goal: 'Dominar los usos menos obvios de los artículos y determinantes que distinguen un nivel nativo.',
      lesson: [
        {
          title: 'Usos especiales del artículo',
          points: [
            '**the** + adjetivo = grupo de personas: *the rich, the elderly, the unemployed* (verbo en plural).',
            '**a** + nombre propio = alguien que no conoces: *A Mr Jones called for you.* (un tal Sr. Jones).',
            '**the** + nombre propio para distinguir o destacar: *Not THE Ed Sheeran?* (¿el famoso?).',
            '**a** + nombre de artista = una obra suya: *They own a Picasso.*',
            'Sin artículo con instituciones según la función: *go to prison* (como preso) vs. *go to the prison* (de visita).',
          ],
        },
        {
          title: 'Few / a few, little / a little',
          table: {
            head: ['Forma', 'Matiz', 'Ejemplo'],
            rows: [
              ['a few / a little', 'algo, suficiente (positivo)', 'I have a few friends here, so I\'m fine.'],
              ['few / little', 'casi nada (negativo)', 'Few people understood the joke.'],
              ['quite a few', 'bastantes', 'Quite a few people came.'],
              ['very little', 'muy poco', 'There is very little hope.'],
            ],
          },
        },
        {
          title: 'Each, every, either, neither, whole',
          points: [
            '**each** se fija en los individuos (dos o más); **every** en el grupo completo (tres o más): *each of the twins*, no *every of*.',
            '**either / neither** + sustantivo singular: *Either option is fine.*',
            '**the whole** + singular contable: *the whole day* (= *all day*); no *the whole bread*.',
            'Orden: **such a** + adj + sustantivo, **quite a**, **rather a**, pero **so / too / how** + adj + **a**: *too big a risk*, *how good a player*.',
          ],
          examples: [
            ex("It's too important a decision to rush.", 'Es una decisión demasiado importante como para apresurarla.'),
            ex('How good a player is she?', '¿Qué tan buena jugadora es?'),
          ],
        },
      ],
      vocab: vocab(`
        the elderly | las personas mayores
        the unemployed | los desempleados
        a certain | un tal / cierto
        quite a few | bastantes
        few | pocos (casi ninguno)
        a few | unos cuantos
        each | cada (individualmente)
        every | cada / todos
        either | cualquiera de los dos
        neither | ninguno de los dos
        the whole | todo el / toda la
        masterpiece | obra maestra
      `),
      practice: [
        mc('___ have more time than the young for volunteering.', ['The elderly', 'Elderly', 'The elderlies', 'An elderly']),
        mc('Solo pocas personas, casi nadie:', ['Few people came.', 'A few people came.', 'Quite a few people came.', 'A little people came.']),
        mc("It's ___ to take.", ['too big a risk', 'a too big risk', 'too a big risk', 'too big risk a']),
        mc('Elige la correcta:', ['Each of the twins has a bike.', 'Every of the twins has a bike.', 'Each of the twins have bikes each.', 'Every twins has a bike.']),
        fill('A ___ Mrs Patel phoned; I\'ve never heard of her. (una tal)', 'certain'),
        fill("Don't worry, we've got a ___ minutes before the train leaves.", 'few'),
        fill('He spent the ___ weekend in bed. (todo el)', 'whole'),
        match([
          ['a few', 'unos cuantos (positivo)'],
          ['few', 'casi ninguno'],
          ['quite a few', 'bastantes'],
          ['very little', 'muy poco'],
        ]),
        order('How good a singer is he?', '¿Qué tan buen cantante es?'),
        listen('The museum has just bought a Picasso.'),
      ],
      exam: [
        mc('Elige la correcta:', ['The rich are getting richer.', 'The rich is getting richer.', 'Rich are getting richer.', 'The riches are getting richer.']),
        mc('"Not THE Taylor Swift?" expresa…', ['sorpresa de que sea la famosa', 'que no es nadie importante', 'una corrección de nombre', 'una pregunta neutral']),
        mc('Elige la correcta:', ['There was little point in arguing.', 'There was a few point in arguing.', 'There were little points arguing.', 'There was few point in arguing.']),
        mc('Elige la correcta:', ["It was such a boring film.", "It was so a boring film.", "It was a such boring film.", "It was such boring a film."]),
        mc('Elige la correcta:', ['Neither answer is correct.', 'Neither answers are correct.', 'Neither of answer is correct.', 'Neither the answer correct.']),
        fill('She was sent to ___ for five years. (como presa)', 'prison'),
        fill('Quite a ___ students failed, so the exam will be repeated.', 'few'),
        fill('You can take ___ road; they both go to the coast. (cualquiera de los dos)', 'either'),
        fill('He read the ___ book in one night.', 'whole'),
        match([
          ['the unemployed', 'los desempleados'],
          ['each', 'cada uno (individual)'],
          ['neither', 'ninguno de los dos'],
          ['masterpiece', 'obra maestra'],
        ]),
        order("It's too important a decision to rush.", 'Es una decisión demasiado importante como para apresurarla.'),
        listen('Few people realise how much work goes into a film.'),
      ],
    },
  ],
  [
    'c2-idioms',
    {
      id: 'c2-colloquial-slang',
      level: 'C2',
      title: 'Colloquial English and slang',
      titleEs: 'Inglés coloquial y slang',
      category: 'vocabulary',
      summary: "I'm knackered. That's sick! No worries. I'm skint. Hang out, chill, binge-watch, a bit of a…",
      goal: 'Entender el inglés informal de series, redes y conversaciones entre amigos, y saber cuándo usarlo.',
      lesson: [
        {
          title: 'Palabras informales muy comunes',
          table: {
            head: ['Informal', 'Neutro', 'Dónde'],
            rows: [
              ['knackered / beat', 'very tired', 'UK / US'],
              ['skint / broke', 'having no money', 'UK / general'],
              ['quid / bucks', 'pounds / dollars', 'UK / US'],
              ['mate / buddy', 'friend', 'UK, AU / US'],
              ['gutted', 'very disappointed', 'UK'],
              ['awesome / sick / lit', 'great', 'general / jóvenes'],
              ['hang out / chill', 'spend time relaxing', 'general'],
            ],
          },
          tip: 'El slang cambia rápido y depende del país y la edad. Úsalo solo con amigos; en el trabajo o por escrito formal suena fuera de lugar.',
        },
        {
          title: 'Rasgos del habla informal',
          points: [
            'Suavizadores: **kind of / sort of**, **a bit**, **like** (*It was, like, really weird*).',
            'Etiquetas finales: **…or something**, **…and stuff**, **…or whatever**.',
            'Respuestas rápidas: **No worries.** (de nada / no pasa nada), **Fair enough.** (es razonable), **Cheers.** (gracias, UK).',
            'Omitir palabras: **Sounds good.** (= That sounds good), **Want a coffee?** (= Do you want…).',
          ],
        },
        {
          title: 'Expresiones de internet y del día a día',
          examples: [
            ex('We binge-watched the whole series in one weekend.', 'Nos vimos toda la serie de un jalón en un fin de semana.'),
            ex("That's a bit of a stretch.", 'Eso es exagerar un poco / es mucho suponer.'),
            ex("I'm not gonna lie, it was pretty cringe.", 'No voy a mentir, fue bastante penoso.'),
            ex('Let me know when you\'re free and we\'ll hang out.', 'Avísame cuando estés libre y nos vemos.'),
          ],
        },
      ],
      vocab: vocab(`
        knackered | agotado (UK)
        skint | sin dinero (UK)
        broke | sin dinero
        gutted | muy decepcionado (UK)
        mate | amigo (UK)
        bucks | dólares
        hang out | pasar el rato
        chill | relajarse
        no worries | no hay problema
        fair enough | es razonable
        binge-watch | ver series de un jalón
        cringe | que da pena ajena
        a bit of a stretch | exagerar un poco
      `),
      practice: [
        mc('"I\'m knackered" significa…', ['estoy agotado', 'estoy enojado', 'estoy borracho', 'estoy feliz']),
        mc('"I\'m skint this month" significa…', ['no tengo dinero', 'estoy enfermo', 'estoy muy ocupado', 'estoy delgado']),
        mc('Thanks for the help! — ___', ['No worries.', 'Fair enough.', "I'm gutted.", 'Knackered.']),
        mc('¿Dónde NO conviene usar slang?', ['en una carta de presentación', 'con amigos', 'en un chat con tu hermano', 'en una fiesta']),
        fill("We lost the final. I'm absolutely ___. (muy decepcionado, UK)", 'gutted'),
        fill('Do you want to ___ out at my place on Saturday?', 'hang'),
        fill("It cost me fifty ___. (dólares, informal)", 'bucks'),
        match([
          ['mate', 'amigo'],
          ['chill', 'relajarse'],
          ['cringe', 'pena ajena'],
          ['broke', 'sin dinero'],
        ]),
        order('We binge-watched the whole series last weekend.', 'Vimos toda la serie de un jalón el fin de semana.'),
        listen("No worries, mate. See you later."),
      ],
      exam: [
        mc('"Fair enough" significa…', ['es razonable / de acuerdo', 'muy justo y suficiente', 'feria', 'no es suficiente']),
        mc('Versión neutra de "That was sick!":', ['That was great!', 'That made me ill!', 'That was disgusting!', 'That was boring!']),
        mc('"That\'s a bit of a stretch" significa…', ['es mucho suponer', 'es un poco largo', 'hay que estirarse', 'es un descanso']),
        mc('Etiqueta final típica del habla informal:', ['…or something', '…therefore', '…moreover', '…in conclusion']),
        mc('"Cheers" en el Reino Unido suele significar…', ['gracias', 'salud solamente', 'adiós para siempre', 'felicidades']),
        fill("I'm ___. I've been working since six this morning. (agotado, UK)", ['knackered', 'exhausted', 'beat']),
        fill("Let's just ___ at home tonight. (relajarnos)", 'chill'),
        fill("I can't go out. I'm totally ___ until payday. (sin dinero)", ['broke', 'skint']),
        fill('Her dancing video was so ___. I had to look away.', 'cringe'),
        match([
          ['skint', 'sin dinero (UK)'],
          ['gutted', 'decepcionado'],
          ['hang out', 'pasar el rato'],
          ['no worries', 'no hay problema'],
        ]),
        order("I'm not gonna lie it was pretty funny.", 'No voy a mentir, fue bastante gracioso.', ["I'm not gonna lie, it was pretty funny."]),
        listen("Fair enough. Let me know when you're free and we'll hang out."),
      ],
    },
  ],
  [
    'c2-register-style',
    {
      id: 'c2-british-american',
      level: 'C2',
      title: 'British and American English',
      titleEs: 'Inglés británico y americano',
      category: 'vocabulary',
      summary: 'flat / apartment, colour / color, at the weekend / on the weekend, Have you got / Do you have',
      goal: 'Reconocer las diferencias de vocabulario, ortografía y gramática entre el inglés británico y el americano.',
      lesson: [
        {
          title: 'Vocabulario',
          table: {
            head: ['Británico', 'Americano', 'Español'],
            rows: [
              ['flat', 'apartment', 'departamento'],
              ['lift', 'elevator', 'elevador'],
              ['rubbish', 'garbage / trash', 'basura'],
              ['pavement', 'sidewalk', 'banqueta'],
              ['queue', 'line', 'fila'],
              ['holiday', 'vacation', 'vacaciones'],
              ['chips', 'fries', 'papas fritas'],
              ['crisps', 'chips', 'papitas de bolsa'],
              ['petrol', 'gas', 'gasolina'],
              ['autumn', 'fall', 'otoño'],
            ],
          },
          tip: 'Cuidado con **chips**: en el Reino Unido son papas fritas a la francesa; en EE. UU. son papitas de bolsa.',
        },
        {
          title: 'Ortografía',
          points: [
            '-our / -or: **colour / color**, **favourite / favorite**.',
            '-re / -er: **centre / center**, **theatre / theater**.',
            '-ise / -ize: **organise / organize** (el británico acepta las dos).',
            'Doble l: **travelled / traveled**, **cancelled / canceled**.',
            'Otras: **programme / program**, **cheque / check**, **grey / gray**.',
          ],
        },
        {
          title: 'Gramática y preposiciones',
          table: {
            head: ['Británico', 'Americano'],
            rows: [
              ["Have you got a pen?", 'Do you have a pen?'],
              ["I've just eaten.", 'I just ate. (también se acepta el perfect)'],
              ['at the weekend', 'on the weekend'],
              ['different from / to', 'different from / than'],
              ['The team are winning.', 'The team is winning.'],
              ['Monday to Friday', 'Monday through Friday'],
              ['in hospital', 'in the hospital'],
            ],
          },
          tip: 'Lo importante es ser consistente: elige una variedad y úsala en todo un texto.',
        },
      ],
      vocab: vocab(`
        flat | departamento (UK)
        apartment | departamento (US)
        lift | elevador (UK)
        elevator | elevador (US)
        queue | fila (UK)
        pavement | banqueta (UK)
        sidewalk | banqueta (US)
        petrol | gasolina (UK)
        autumn | otoño (UK)
        fall | otoño (US)
        crisps | papitas de bolsa (UK)
        fries | papas fritas (US)
      `),
      practice: [
        mc('"Apartment" en británico es…', ['flat', 'lift', 'pavement', 'queue']),
        mc('Ortografía americana:', ['color', 'colour', 'coulor', 'collor']),
        mc('En EE. UU. se dice…', ['on the weekend', 'at the weekend', 'in weekend', 'by the weekend']),
        mc('"Crisps" en EE. UU. son…', ['chips', 'fries', 'crackers', 'cookies']),
        fill('We had to wait in a long ___ at the bank. (fila, británico)', 'queue'),
        fill('Let\'s take the ___; my flat is on the tenth floor. (elevador, británico)', 'lift'),
        fill('In American English, autumn is called ___.', 'fall'),
        match([
          ['rubbish', 'garbage'],
          ['petrol', 'gas'],
          ['holiday', 'vacation'],
          ['pavement', 'sidewalk'],
        ]),
        order('Have you got a pen I could borrow?', '¿Tienes una pluma que me prestes?'),
        listen("We're going on holiday in the autumn."),
      ],
      exam: [
        mc('Ortografía británica:', ['centre', 'center', 'centter', 'sentre']),
        mc('Versión americana de "Have you got a car?":', ['Do you have a car?', 'Have you a car got?', 'Got you a car?', 'Are you having a car?']),
        mc('"Monday through Friday" es…', ['americano', 'británico', 'australiano antiguo', 'incorrecto']),
        mc('Pides "chips" en Londres. Te traen…', ['papas fritas a la francesa', 'papitas de bolsa', 'galletas', 'totopos']),
        mc('Pasado con doble l (británico):', ['travelled', 'traveled', 'travelld', 'travelt']),
        fill("Is there a petrol station near here? I'm almost out of ___. (gasolina, americano)", 'gas'),
        fill('Walk on the ___, not in the road. (banqueta, americano)', 'sidewalk'),
        fill('My ___ colour is blue. (favorito, ortografía británica)', 'favourite'),
        fill('Please take the ___ out. It smells. (basura, americano)', ['garbage', 'trash']),
        match([
          ['flat', 'apartment'],
          ['lift', 'elevator'],
          ['queue', 'line'],
          ['chips', 'fries'],
        ]),
        order('What are you doing on the weekend?', '¿Qué vas a hacer el fin de semana?'),
        listen("I'd like fish and chips and a cup of tea, please."),
      ],
    },
  ],
  [
    'c2-figurative-language',
    {
      id: 'c2-humour-wordplay',
      level: 'C2',
      title: 'Humour, irony and wordplay',
      titleEs: 'El humor, la ironía y los juegos de palabras',
      category: 'skills',
      summary: 'puns, understatement, sarcasm, deadpan, "Oh, brilliant." It\'s not exactly…',
      goal: 'Captar la ironía, el sarcasmo y los juegos de palabras, sobre todo el humor británico.',
      lesson: [
        {
          title: 'Ironía y sarcasmo',
          body: 'Decir lo contrario de lo que se piensa. En inglés se reconoce sobre todo por el tono y el contexto.',
          examples: [
            ex("Oh, brilliant. Another meeting.", 'Ay, genial. Otra reunión. (no le parece genial)'),
            ex('Lovely weather for a picnic!', '¡Qué buen clima para un picnic! (está lloviendo)'),
            ex("Well, that went well.", 'Bueno, eso salió de maravilla. (salió fatal)'),
          ],
        },
        {
          title: 'Understatement (atenuación)',
          body: 'Muy típico del humor británico: describir algo grave con palabras suaves.',
          points: [
            '*It\'s a bit chilly* durante una tormenta de nieve.',
            '*It wasn\'t exactly cheap* = era carísimo.',
            '*I\'ve had better days* = fue un día horrible.',
            '*He\'s not the sharpest tool in the box* = no es muy listo.',
          ],
          tip: 'Lo contrario es la **exageración** (overstatement), más común en inglés americano: *I\'ve told you a million times!*',
        },
        {
          title: 'Juegos de palabras (puns)',
          body: 'Un **pun** usa una palabra con dos sentidos o dos palabras que suenan igual.',
          examples: [
            ex("I used to be a banker, but I lost interest.", 'Era banquero, pero perdí el interés. (interest = interés bancario e interés personal)'),
            ex("Time flies like an arrow; fruit flies like a banana.", 'Juego con "flies" (vuela / moscas) y "like" (como / les gusta).'),
            ex("I'm reading a book about anti-gravity. It's impossible to put down.", 'Juego con "put down" (soltar el libro / dejar de leer).'),
          ],
          tip: '**Deadpan** es contar algo gracioso con cara totalmente seria. **Tongue-in-cheek** = medio en broma.',
        },
      ],
      vocab: vocab(`
        irony | ironía
        sarcasm | sarcasmo
        sarcastic | sarcástico
        understatement | atenuación / subestimación
        overstatement | exageración
        pun | juego de palabras
        deadpan | inexpresivo (humor serio)
        tongue-in-cheek | medio en broma
        punchline | remate del chiste
        witty | ingenioso
        dry humour | humor seco
        take a joke | aguantar una broma | Can't you take a joke?
      `),
      practice: [
        mc('Llueve a cántaros y alguien dice "Perfect day for the beach!". Es…', ['sarcasmo', 'un elogio', 'un pronóstico', 'un juego de palabras']),
        mc('"It wasn\'t exactly cheap" significa…', ['era caro', 'era barato', 'costaba lo justo', 'era gratis']),
        mc('"I\'ve had better days" significa…', ['tuve un mal día', 'tuve días mejores antes, pero hoy fue bueno', 'hoy es el mejor día', 'mañana será mejor']),
        mc('Un "pun" es…', ['un juego de palabras', 'un insulto', 'un refrán', 'un trabalenguas']),
        fill('The ___ of the joke was so funny that everyone laughed. (remate)', 'punchline'),
        fill("She has a very ___ sense of humour. She never smiles when she jokes. (seco)", 'dry'),
        fill("Relax! Can't you ___ a joke?", 'take'),
        match([
          ['witty', 'ingenioso'],
          ['deadpan', 'inexpresivo'],
          ['irony', 'ironía'],
          ['overstatement', 'exageración'],
        ]),
        order("He's not the sharpest tool in the box.", 'No es precisamente el más listo.'),
        listen("Oh, brilliant. The printer's broken again."),
      ],
      exam: [
        mc('"I used to be a banker, but I lost interest." El chiste está en…', ['el doble sentido de "interest"', 'la palabra "banker"', 'el tiempo verbal', 'la rima']),
        mc('Ejemplo de understatement:', ['"It\'s a bit warm" en un día de 45 °C', '"I\'m starving to death" antes de comer', '"I\'ve told you a million times"', '"This is the best day ever"']),
        mc('"Tongue-in-cheek" significa…', ['medio en broma', 'con la lengua mordida', 'muy en serio', 'con mal gusto']),
        mc('El sarcasmo en inglés se reconoce sobre todo por…', ['el tono y el contexto', 'la ortografía', 'el orden de las palabras', 'los signos de admiración']),
        mc('"Well, that went well" después de un desastre es…', ['ironía', 'un elogio sincero', 'una pregunta', 'un consejo']),
        fill("He's so ___. Everything he says sounds like he's making fun of you. (sarcástico)", 'sarcastic'),
        fill('Saying "a bit chilly" in a snowstorm is a typical British ___.', 'understatement'),
        fill('A joke that plays with two meanings of a word is a ___.', 'pun'),
        fill('Her ___ remarks made the whole dinner fun. (ingeniosos)', 'witty'),
        match([
          ['sarcasm', 'sarcasmo'],
          ['pun', 'juego de palabras'],
          ['punchline', 'remate'],
          ['understatement', 'atenuación'],
        ]),
        order("It wasn't exactly the best holiday of my life.", 'No fueron precisamente las mejores vacaciones de mi vida.'),
        listen("I'm reading a book about anti-gravity. It's impossible to put down."),
      ],
    },
  ],
  [
    'c2-critical-reading',
    {
      id: 'c2-academic-writing',
      level: 'C2',
      title: 'Academic writing: summarising, citing and paraphrasing',
      titleEs: 'Escritura académica: resumir, citar y parafrasear',
      category: 'skills',
      summary: 'According to Smith (2020)… X contends that… This suggests… The findings indicate…',
      goal: 'Resumir y citar ideas de otros autores con tus propias palabras y con el registro académico adecuado.',
      lesson: [
        {
          title: 'Verbos para presentar ideas de otros',
          table: {
            head: ['Postura del autor', 'Verbos'],
            rows: [
              ['Neutral', 'states, notes, describes, reports, observes'],
              ['Argumenta', 'argues, contends, maintains, claims'],
              ['Sugiere con cautela', 'suggests, implies, proposes'],
              ['Duda o rechaza', 'questions, challenges, disputes, refutes'],
              ['Acepta', 'acknowledges, concedes, admits'],
            ],
          },
          tip: 'El verbo que eliges muestra tu postura: *claims* sugiere que no estás seguro de que tenga razón; *demonstrates* que sí la tiene.',
        },
        {
          title: 'Parafrasear bien',
          points: [
            'Cambia la estructura (activa ↔ pasiva, verbo ↔ sustantivo), no solo palabras sueltas.',
            'Usa sinónimos exactos y conserva los términos técnicos.',
            'Mantén el mismo significado y el mismo grado de certeza.',
            'Siempre cita la fuente aunque uses tus palabras.',
          ],
          examples: [
            ex('Original: Many young people are leaving rural areas because jobs are scarce.', 'Original: muchos jóvenes dejan el campo porque escasea el trabajo.'),
            ex('Paraphrase: The scarcity of employment has driven a significant number of young people away from the countryside.', 'Paráfrasis: la escasez de empleo ha alejado del campo a un número importante de jóvenes.'),
          ],
        },
        {
          title: 'Resumir y comentar resultados',
          examples: [
            ex('The findings indicate a strong link between sleep and memory.', 'Los resultados indican un fuerte vínculo entre el sueño y la memoria.'),
            ex('This would appear to suggest that…', 'Esto parecería sugerir que…'),
            ex('These results should be treated with caution, given the small sample size.', 'Estos resultados deben tomarse con cautela, dado el tamaño reducido de la muestra.'),
            ex('Further research is needed to establish whether…', 'Se necesita más investigación para determinar si…'),
          ],
        },
      ],
      vocab: vocab(`
        contend | sostener | Brown contends that the theory is flawed.
        maintain | sostener / mantener
        acknowledge | reconocer
        concede | conceder / admitir
        refute | refutar
        findings | resultados (de una investigación)
        sample | muestra
        indicate | indicar
        scarcity | escasez
        citation | cita / referencia
        plagiarism | plagio
        peer-reviewed | revisado por pares
        literature | bibliografía / literatura académica
      `),
      practice: [
        mc('Verbo que muestra que el autor duda de otra idea:', ['challenges', 'states', 'notes', 'describes']),
        mc('"Findings" son…', ['los resultados de un estudio', 'los objetos encontrados', 'las fuentes', 'las conclusiones del lector']),
        mc('Parafrasear bien significa…', ['cambiar la estructura y citar la fuente', 'cambiar dos palabras y no citar', 'copiar entre comillas siempre', 'resumir en una palabra']),
        mc('Elige la frase más cautelosa:', ['This would appear to suggest that diet plays a role.', 'This proves that diet is the only cause.', 'Diet is obviously the reason.', 'Everyone knows diet matters.']),
        fill('The author ___ that her earlier study had some limitations. (reconoce)', 'acknowledges'),
        fill('These results should be treated with ___ given the small sample.', 'caution'),
        fill('Copying without citing the source is called ___.', 'plagiarism'),
        match([
          ['refute', 'refutar'],
          ['sample', 'muestra'],
          ['scarcity', 'escasez'],
          ['concede', 'admitir'],
        ]),
        order('Further research is needed to confirm these results.', 'Se necesita más investigación para confirmar estos resultados.'),
        listen('The findings indicate a strong link between sleep and memory.'),
      ],
      exam: [
        mc('Elige la correcta:', ['Smith (2019) argues that the policy failed.', 'Smith (2019) argues the policy that failed.', 'Smith (2019) is arguing the policy failing.', 'According Smith (2019) argues the policy failed.']),
        mc('"Peer-reviewed" significa…', ['revisado por otros expertos', 'escrito por compañeros de clase', 'sin revisar', 'traducido']),
        mc('Verbo neutral para citar:', ['notes', 'disputes', 'refutes', 'concedes']),
        mc('Una buena paráfrasis…', ['mantiene el significado y el grado de certeza', 'cambia la conclusión del autor', 'añade opiniones propias sin avisar', 'omite la fuente']),
        mc('"Further research is needed" se usa para…', ['señalar los límites de un estudio', 'decir que el estudio es perfecto', 'pedir dinero', 'resumir la introducción']),
        fill('Jones ___ that the data are incomplete, but still defends his model. (concede)', 'concedes'),
        fill('The ___ size was too small to draw firm conclusions. (muestra)', 'sample'),
        fill('Recent ___ on the topic is limited. (bibliografía)', 'literature'),
        fill('The results ___ that exercise improves concentration. (indican)', ['indicate', 'suggest']),
        match([
          ['contend', 'sostener'],
          ['findings', 'resultados'],
          ['citation', 'cita'],
          ['acknowledge', 'reconocer'],
        ]),
        order('These results should be treated with caution.', 'Estos resultados deben tomarse con cautela.'),
        listen('This would appear to suggest that the problem is more complex than expected.'),
      ],
    },
  ],
  [
    'c2-rhetoric',
    {
      id: 'c2-negotiation-mediation',
      level: 'C2',
      title: 'Negotiation and mediation',
      titleEs: 'Negociación y mediación',
      category: 'skills',
      summary: "Where do you stand on…? We'd be prepared to… provided that… Let's find some middle ground.",
      goal: 'Negociar con precisión, proponer condiciones y mediar entre dos partes con lenguaje neutral.',
      lesson: [
        {
          title: 'Proponer y poner condiciones',
          examples: [
            ex("We'd be prepared to lower the price, provided that you sign a two-year contract.", 'Estaríamos dispuestos a bajar el precio siempre y cuando firmen un contrato de dos años.'),
            ex("If you could guarantee delivery by May, we might be able to increase the order.", 'Si pudieran garantizar la entrega para mayo, podríamos aumentar el pedido.'),
            ex("That's our final offer.", 'Esa es nuestra oferta final.'),
            ex('Is there any room for manoeuvre on the price?', '¿Hay algún margen de maniobra en el precio?'),
          ],
          tip: 'Las formas hipotéticas (**would, could, might**) dejan la puerta abierta y no comprometen del todo.',
        },
        {
          title: 'Rechazar, ceder y cerrar',
          points: [
            "Rechazar: **I'm afraid that's not something we can agree to.**",
            "Ceder un poco: **We could meet you halfway on that.**",
            "Buscar un punto medio: **Let's see if we can find some middle ground.**",
            "Resumir lo acordado: **So, just to clarify, we've agreed that…**",
            "Cerrar: **I think we have a deal.** / **Let's put that in writing.**",
          ],
        },
        {
          title: 'Mediar entre dos partes',
          body: 'Un mediador no toma partido: reformula, resume las posturas y busca intereses comunes.',
          examples: [
            ex("If I've understood correctly, your main concern is the deadline.", 'Si entendí bien, tu principal preocupación es la fecha de entrega.'),
            ex('It seems you both want the project to succeed.', 'Parece que ambos quieren que el proyecto salga bien.'),
            ex("Could we focus on what's achievable rather than what went wrong?", '¿Podríamos centrarnos en lo que es posible en vez de en lo que salió mal?'),
            ex('Where do you each stand on the budget?', '¿Cuál es la postura de cada uno sobre el presupuesto?'),
          ],
        },
      ],
      vocab: vocab(`
        negotiate | negociar
        deal | acuerdo / trato
        offer | oferta
        counter-offer | contraoferta
        compromise | acuerdo mutuo / ceder
        middle ground | punto medio
        meet halfway | ceder a medias
        provided that | siempre y cuando
        room for manoeuvre | margen de maniobra
        bottom line | límite / lo esencial
        concession | concesión
        mediator | mediador
        clarify | aclarar
        stalemate | punto muerto
      `),
      practice: [
        mc("We'd be prepared to accept, ___ you pay in advance.", ['provided that', 'unless', 'even though', 'in case']),
        mc('"Let\'s find some middle ground" significa…', ['busquemos un punto medio', 'vamos al centro de la ciudad', 'quedémonos neutrales para siempre', 'rompamos la negociación']),
        mc('Un mediador debería…', ['resumir las posturas sin tomar partido', 'apoyar a la parte más fuerte', 'decidir quién tiene razón', 'evitar hablar']),
        mc('"Stalemate" es…', ['punto muerto', 'compañero de equipo', 'acuerdo final', 'oferta inicial']),
        fill('We could meet you ___ on the delivery costs.', 'halfway'),
        fill("Is there any room for ___ on the deadline?", ['manoeuvre', 'maneuver']),
        fill("So, just to ___, the price includes installation?", 'clarify'),
        match([
          ['deal', 'trato'],
          ['concession', 'concesión'],
          ['counter-offer', 'contraoferta'],
          ['compromise', 'acuerdo mutuo'],
        ]),
        order("I think we have a deal.", 'Creo que tenemos un trato.'),
        listen("If I've understood correctly, your main concern is the price."),
      ],
      exam: [
        mc('Forma de proponer sin comprometerse del todo:', ['We might be able to offer a discount.', 'We will give a discount, period.', 'Discount, yes, now.', 'We must discount.']),
        mc('"That\'s our bottom line" significa…', ['ese es nuestro límite', 'esa es la última línea del contrato', 'ese es el precio más alto', 'esa es la parte de abajo']),
        mc('Rechazo profesional:', ["I'm afraid that's not something we can agree to.", "No way, forget it.", "That's ridiculous.", "Are you joking?"]),
        mc('Frase de mediación:', ['It seems you both want the same outcome.', 'You are clearly wrong.', 'I agree with him, not you.', "Let's stop talking."]),
        mc('"Provided that" equivale a…', ['as long as', 'unless', 'although', 'so that']),
        fill("Both sides made ___ to reach an agreement. (concesiones)", 'concessions'),
        fill("Let's put it in ___ so there are no misunderstandings.", 'writing'),
        fill('After hours of talks, the negotiations reached a ___. (punto muerto)', 'stalemate'),
        fill('Where do you ___ on the question of working hours? (cuál es tu postura)', 'stand'),
        match([
          ['mediator', 'mediador'],
          ['middle ground', 'punto medio'],
          ['offer', 'oferta'],
          ['negotiate', 'negociar'],
        ]),
        order("That's our final offer.", 'Esa es nuestra oferta final.'),
        listen("We'd be prepared to lower the price, provided that you sign today."),
      ],
    },
  ],
];
