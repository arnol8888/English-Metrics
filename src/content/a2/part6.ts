import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

/** Topics added in the third round, each placed after the topic named first. */
export const part6: [string, Unit][] = [
  [
    'a2-past-continuous',
    {
      id: 'a2-connectors-sequencing',
      level: 'A2',
      title: 'Linking words and telling a story: and, but, because, so, then',
      titleEs: 'Conectores básicos y cómo contar una historia',
      category: 'skills',
      summary: 'and, but, or, because, so; first, then, after that, finally',
      goal: 'Unir ideas en oraciones más largas y contar algo en orden.',
      keywords: ['conectores', 'historia', 'unir oraciones', 'because', 'porque', 'entonces', 'linking words'],
      lesson: [
        {
          title: 'Unir ideas: and, but, or',
          points: [
            '**and** = y (añade): *I like tea **and** coffee.*',
            '**but** = pero (contraste): *It\'s small **but** comfortable.*',
            '**or** = o (opciones): *Tea **or** coffee?* En negativo: *I don\'t like tea **or** coffee.*',
          ],
          examples: [
            ex('She speaks English and French.', 'Ella habla inglés y francés.'),
            ex('The hotel was nice but expensive.', 'El hotel era bonito pero caro.'),
          ],
        },
        {
          title: 'Causa y resultado: because y so',
          points: [
            '**because** = porque (da la **causa**): *I stayed at home **because** I was tired.*',
            '**so** = así que, por eso (da el **resultado**): *I was tired, **so** I stayed at home.*',
            '**because of** + sustantivo: *The flight was late **because of** the weather.*',
          ],
          tip: 'Para preguntar *¿por qué?* se usa **Why?**, y para responder, **Because…**. No se dice *Porque?* con *because*.',
        },
        {
          title: 'Contar una historia en orden',
          table: {
            head: ['Conector', 'Español', 'Cuándo'],
            rows: [
              ['First / First of all', 'Primero', 'al principio'],
              ['Then / Next', 'Luego / Después', 'el paso siguiente'],
              ['After that', 'Después de eso', 'el paso siguiente'],
              ['Later', 'Más tarde', 'un rato después'],
              ['In the end / Finally', 'Al final / Por último', 'al terminar'],
            ],
          },
          examples: [
            ex('First, we had breakfast.', 'Primero desayunamos.'),
            ex('Then we went to the beach.', 'Luego fuimos a la playa.'),
            ex('After that, we had lunch.', 'Después de eso comimos.'),
            ex('In the end, we were very tired.', 'Al final estábamos muy cansados.'),
          ],
        },
        {
          title: 'When, before y after',
          points: [
            '**when** = cuando: *When I arrived, it was raining.*',
            '**before** / **after** + -ing o + oración: *Wash your hands **before** eating.* · *We went out **after** dinner.*',
            'Si la oración empieza con *When*, *Before* o *After*, se pone una coma: *After the film, we went home.*',
          ],
        },
      ],
      vocab: vocab(`
        and | y | I like cats and dogs.
        but | pero | It's old but nice.
        or | o | Do you want tea or coffee?
        because | porque | I'm happy because it's Friday.
        because of | por, a causa de | We stayed in because of the rain.
        so | así que, por eso | It was late, so I took a taxi.
        first | primero | First, read the text.
        then | luego, entonces | Then answer the questions.
        after that | después de eso | After that, we went home.
        later | más tarde | I'll call you later.
        finally | por último, finalmente | Finally, we found the hotel.
        in the end | al final | In the end, everything was fine.
        before | antes (de) | Call me before you leave.
        after | después (de) | We went out after dinner.
        when | cuando | When I was a child, I lived in Mexico.
      `),
      practice: [
        mc('"I was hungry, ___ I made a sandwich."', ['so', 'because', 'but', 'or']),
        mc('"I made a sandwich ___ I was hungry."', ['because', 'so', 'but', 'then']),
        mc('"It\'s small ___ very comfortable."', ['but', 'so', 'because', 'or']),
        mc('¿Qué conector va al final de una historia?', ['In the end', 'First of all', 'Then', 'Before']),
        mc('Elige la correcta:', ['The flight was late because of the weather.', 'The flight was late because the weather.', 'The flight was late so the weather.', 'The flight was late of because the weather.']),
        match([
          ['First', 'Primero'],
          ['Then', 'Luego'],
          ['Later', 'Más tarde'],
          ['Finally', 'Por último'],
        ]),
        fill("Do you want tea ___ coffee? (o)", 'or'),
        fill('I stayed at home ___ I was sick. (porque)', 'because'),
        fill('Wash your hands ___ eating. (antes de)', 'before'),
        order('I was tired, so I went to bed.', 'Estaba cansado, así que me fui a la cama.'),
        order('After that, we went to the beach.', 'Después de eso, fuimos a la playa.'),
        listen('It was late, so I took a taxi.'),
        listen('First, we had breakfast.'),
      ],
      exam: [
        mc('"It was raining, ___ we stayed in."', ['so', 'because', 'but', 'or']),
        mc('"We stayed in ___ it was raining."', ['because', 'so', 'and', 'then']),
        mc('"I like pizza, ___ I don\'t like pasta."', ['but', 'so', 'because', 'or']),
        mc('"I don\'t eat meat ___ fish."', ['or', 'and', 'but', 'so']),
        mc('¿Qué conector va primero en una historia?', ['First of all', 'In the end', 'After that', 'Finally']),
        mc('Elige la correcta:', ['We went out after dinner.', 'We went out after of dinner.', 'We went out then dinner.', 'We went out so dinner.']),
        fill('I was late ___ of the traffic. (por)', 'because'),
        fill('___, we found the hotel. (Por último)', ['Finally', 'In the end']),
        fill("___ I arrived, it was raining. (Cuando)", 'When'),
        fill('We had lunch. ___ that, we went to the park. (Después de)', 'After'),
        match([
          ['because', 'porque'],
          ['so', 'así que'],
          ['but', 'pero'],
          ['when', 'cuando'],
        ]),
        order('I called her because it was her birthday.', 'La llamé porque era su cumpleaños.'),
        order('Then we went to the museum.', 'Luego fuimos al museo.'),
        listen("I'm happy because it's Friday."),
        listen('In the end, everything was fine.'),
      ],
    },
  ],
  [
    'a2-adverbs',
    {
      id: 'a2-reflexive-pronouns',
      level: 'A2',
      title: 'Reflexive pronouns and each other',
      titleEs: 'Pronombres reflexivos (myself, yourself…) y each other',
      category: 'grammar',
      summary: 'myself, yourself, himself, herself, ourselves, themselves; by myself; each other',
      goal: 'Decir que alguien hace algo a sí mismo, solo o de forma recíproca.',
      keywords: ['reflexivos', 'myself', 'yourself', 'each other', 'mismo', 'solo'],
      lesson: [
        {
          title: 'Los pronombres reflexivos',
          table: {
            head: ['Pronombre', 'Reflexivo', 'Ejemplo'],
            rows: [
              ['I', 'myself', 'I hurt myself.'],
              ['you', 'yourself', 'Help yourself!'],
              ['he', 'himself', 'He cut himself.'],
              ['she', 'herself', 'She taught herself to cook.'],
              ['it', 'itself', 'The door closes itself.'],
              ['we', 'ourselves', 'We enjoyed ourselves.'],
              ['you (plural)', 'yourselves', 'Look after yourselves!'],
              ['they', 'themselves', 'They built it themselves.'],
            ],
          },
          tip: 'En plural cambia la terminación: *-self* → **-selves** (*ourselves*, *yourselves*, *themselves*).',
        },
        {
          title: 'Cuándo se usan',
          points: [
            'Cuando el sujeto y el objeto son **la misma persona**: *She looked at **herself** in the mirror.*',
            'Para decir **sin ayuda** o **en persona**: *I painted the room **myself**.*',
            '**by + reflexivo** = solo, sin compañía o sin ayuda: *He lives **by himself**.*',
            'Expresiones fijas: *Help yourself* (sírvete), *Enjoy yourselves!* (¡diviértanse!), *Make yourself at home* (estás en tu casa).',
          ],
        },
        {
          title: 'Verbos que NO son reflexivos en inglés',
          body: 'Muchos verbos que en español llevan *se* o *me* **no** llevan reflexivo en inglés.',
          table: {
            head: ['Español', 'Inglés ✓', 'Error ✗'],
            rows: [
              ['Me levanto', 'I get up', 'I get myself up'],
              ['Me ducho', 'I have a shower', 'I shower myself'],
              ['Me siento', 'I feel tired', 'I feel myself tired'],
              ['Me relajo', 'I relax', 'I relax myself'],
              ['Me acuerdo', 'I remember', 'I remember myself'],
            ],
          },
        },
        {
          title: 'Each other: el uno al otro',
          points: [
            '**each other** = mutuamente, el uno al otro: *Ana and Leo love **each other**.*',
            'Compara: *They looked at **themselves*** (cada uno se miró a sí mismo) y *They looked at **each other*** (se miraron uno al otro).',
          ],
          examples: [
            ex('We call each other every day.', 'Nos llamamos todos los días.'),
            ex('They met each other at university.', 'Se conocieron en la universidad.'),
          ],
        },
      ],
      vocab: vocab(`
        myself | (a) mí mismo | I made it myself.
        yourself | (a) ti mismo | Be careful, don't hurt yourself.
        himself | (a) él mismo | He taught himself English.
        herself | (a) ella misma | She lives by herself.
        ourselves | (a) nosotros mismos | We enjoyed ourselves.
        themselves | (a) ellos mismos | They did it themselves.
        each other | el uno al otro | We help each other.
        by myself | solo, sin ayuda | I went to the cinema by myself.
        help yourself | sírvete | Help yourself to a drink.
        enjoy yourself | divertirte | Enjoy yourself at the party!
        hurt yourself | lastimarte | Did you hurt yourself?
        make yourself at home | estás en tu casa | Come in and make yourself at home.
      `),
      practice: [
        mc('I → …', ['myself', 'meself', 'himself', 'mineself']),
        mc('They → …', ['themselves', 'themself', 'theirselves', 'theyselves']),
        mc('"Se conocieron en la universidad." →', ['They met each other at university.', 'They met themselves at university.', 'They met theirselves at university.', 'They met itself at university.']),
        mc('Elige la correcta:', ['I get up at seven.', 'I get myself up at seven.', 'I get me up at seven.', 'I myself get up at seven.']),
        mc('"He lives by himself" significa…', ['Vive solo.', 'Vive con él.', 'Vive cerca.', 'Vive para sí.']),
        match([
          ['she', 'herself'],
          ['we', 'ourselves'],
          ['he', 'himself'],
          ['you (plural)', 'yourselves'],
        ]),
        fill('Be careful! Don\'t cut ___. (te)', 'yourself'),
        fill('We enjoyed ___ at the party. (nos)', 'ourselves'),
        fill('Ana and Leo love each ___. (el uno al otro)', 'other'),
        order('I painted the room myself.', 'Pinté la habitación yo mismo.'),
        order('Help yourself to a drink.', 'Sírvete algo de tomar.'),
        listen('She taught herself to cook.'),
        listen('We call each other every day.'),
      ],
      exam: [
        mc('She → …', ['herself', 'sheself', 'himself', 'hersself']),
        mc('We → …', ['ourselves', 'ourself', 'usselves', 'weselves']),
        mc('Elige la correcta:', ['I feel tired.', 'I feel myself tired.', 'I feel me tired.', 'I myself feel tired me.']),
        mc('"Se miraron (uno al otro)." →', ['They looked at each other.', 'They looked at themselves.', 'They looked at theirselves.', 'They looked each other at.']),
        mc('"Make yourself at home" significa…', ['Estás en tu casa.', 'Haz tu casa.', 'Vete a casa.', 'Arregla tu casa.']),
        mc('Elige la correcta:', ['He fixed the car himself.', 'He fixed the car hisself.', 'He fixed the car him.', 'He fixed himself the car.']),
        fill('Did you hurt ___? (te)', 'yourself'),
        fill('They built the house ___. (ellos mismos)', 'themselves'),
        fill('I went to the cinema by ___. (solo)', 'myself'),
        fill('Children, enjoy ___! (diviértanse)', 'yourselves'),
        match([
          ['each other', 'el uno al otro'],
          ['by myself', 'yo solo'],
          ['help yourself', 'sírvete'],
          ['hurt yourself', 'lastimarte'],
        ]),
        order('He taught himself English.', 'Aprendió inglés por su cuenta.'),
        order('We help each other with homework.', 'Nos ayudamos con la tarea.'),
        listen('Enjoy yourself at the party!'),
        listen('They did it themselves.'),
      ],
    },
  ],
  [
    'a2-verb-patterns',
    {
      id: 'a2-sports-free-time',
      level: 'A2',
      title: 'Sports and free time: play, go, do',
      titleEs: 'Deportes y tiempo libre: play, go y do',
      category: 'vocabulary',
      summary: 'play football, go cycling, do yoga; win, lose, score; team, match',
      goal: 'Hablar de los deportes y actividades que haces y de cómo van los partidos.',
      keywords: ['deportes', 'tiempo libre', 'pasatiempos', 'hobbies', 'futbol', 'sports'],
      lesson: [
        {
          title: 'Play, go o do',
          table: {
            head: ['Verbo', 'Con qué', 'Ejemplos'],
            rows: [
              ['play', 'deportes con pelota o en equipo, y juegos', 'play football, play tennis, play chess'],
              ['go', 'actividades que terminan en -ing', 'go swimming, go cycling, go skiing'],
              ['do', 'actividades individuales, artes marciales y ejercicio', 'do yoga, do karate, do exercise'],
            ],
          },
          tip: 'En inglés británico *football* es el fútbol. En Estados Unidos se dice **soccer**, porque *football* es el fútbol americano.',
        },
        {
          title: 'Hablar de un partido',
          points: [
            '**win** (won) = ganar un partido o premio: *We won the match.*',
            '**beat** (beat) = ganarle a alguien: *We beat Mexico 2–1.*',
            '**lose** (lost) = perder · **draw** = empatar.',
            '**score a goal** = meter un gol · **the score** = el marcador: *What\'s the score?*',
            'Los marcadores se leen así: 2–1 *two one*, 0–0 *nil nil* o *zero zero*.',
          ],
          tip: 'Error común: *We won Mexico* ✗ → *We **beat** Mexico* ✓. Se gana (*win*) un partido, pero se le gana (*beat*) a un equipo.',
        },
        {
          title: 'Personas y lugares',
          points: [
            '**player** (jugador), **team** (equipo), **coach** (entrenador), **fan** (aficionado), **referee** (árbitro).',
            '**pitch / field** (cancha de fútbol), **court** (cancha de tenis o básquet), **pool** (alberca), **gym** (gimnasio), **stadium** (estadio).',
            'Muchos deportistas se forman con **-er**: *runner*, *swimmer*, *cyclist* (con -ist).',
          ],
        },
        {
          title: 'Preguntar por pasatiempos',
          examples: [
            ex('What do you do in your free time?', '¿Qué haces en tu tiempo libre?'),
            ex('Are you into sports?', '¿Te gustan los deportes?'),
            ex('How often do you go running?', '¿Cada cuánto sales a correr?'),
            ex("I'm good at tennis, but I'm bad at golf.", 'Soy bueno para el tenis, pero malo para el golf.'),
          ],
        },
      ],
      vocab: vocab(`
        play football | jugar fútbol | We play football on Sundays.
        play tennis | jugar tenis | Do you play tennis?
        go swimming | ir a nadar | I go swimming twice a week.
        go cycling | andar en bici | Let's go cycling in the park.
        go running | salir a correr | She goes running every morning.
        do yoga | hacer yoga | My mum does yoga.
        do karate | hacer karate | He does karate after school.
        win | ganar | Who won the match?
        beat | ganarle a | We beat them 3–0.
        lose | perder | They lost the final.
        draw | empatar | We drew 1–1.
        score a goal | meter un gol | He scored two goals.
        team | equipo | What's your favourite team?
        player | jugador | She's a great player.
        coach | entrenador | The coach is very strict.
        fan | aficionado | I'm a big fan of basketball.
        match | partido | The match starts at eight.
        free time | tiempo libre | What do you do in your free time?
      `),
      practice: [
        mc('___ tennis', ['play', 'go', 'do', 'make']),
        mc('___ swimming', ['go', 'play', 'do', 'make']),
        mc('___ yoga', ['do', 'play', 'go', 'make']),
        mc('Elige la correcta:', ['We beat Mexico 2–1.', 'We won Mexico 2–1.', 'We winned Mexico 2–1.', 'We beated Mexico 2–1.']),
        mc('"Empatar" es…', ['draw', 'lose', 'beat', 'score']),
        match([
          ['player', 'jugador'],
          ['coach', 'entrenador'],
          ['referee', 'árbitro'],
          ['fan', 'aficionado'],
        ]),
        fill('He ___ two goals yesterday. (metió)', 'scored'),
        fill('They ___ the final. (perdieron)', 'lost'),
        fill("I go ___ every morning. (a correr)", 'running'),
        order('What do you do in your free time?', '¿Qué haces en tu tiempo libre?'),
        order('We play football on Sundays.', 'Jugamos fútbol los domingos.'),
        listen('Who won the match?'),
        listen('She goes cycling in the park.'),
      ],
      exam: [
        mc('___ chess', ['play', 'go', 'do', 'make']),
        mc('___ skiing', ['go', 'play', 'do', 'make']),
        mc('___ karate', ['do', 'play', 'go', 'make']),
        mc('Elige la correcta:', ['We won the match.', 'We beat the match.', 'We gained the match.', 'We winned the match.']),
        mc('"Cancha de tenis" es…', ['tennis court', 'tennis pool', 'tennis pitch', 'tennis stadium']),
        mc('"What\'s the score?" pregunta…', ['cómo va el marcador', 'quién es el árbitro', 'a qué hora es el partido', 'dónde juegan']),
        fill('We ___ 1–1. Nobody won. (empatamos)', 'drew'),
        fill("I'm good ___ tennis. (para)", 'at'),
        fill('My sister ___ yoga twice a week. (hace)', 'does'),
        fill('The ___ starts at eight. (partido)', ['match', 'game']),
        match([
          ['pool', 'alberca'],
          ['gym', 'gimnasio'],
          ['team', 'equipo'],
          ['stadium', 'estadio'],
        ]),
        order('How often do you go swimming?', '¿Cada cuánto vas a nadar?'),
        order("I'm a big fan of basketball.", 'Soy muy aficionado al básquetbol.'),
        listen('They lost the final.'),
        listen('He scored the winning goal.'),
      ],
    },
  ],
  [
    'a2-have-to-must',
    {
      id: 'a2-school-education',
      level: 'A2',
      title: 'School and education',
      titleEs: 'La escuela y la educación',
      category: 'vocabulary',
      summary: 'subjects, pass / fail an exam, take an exam, primary school, university, homework',
      goal: 'Hablar de tus estudios, materias, exámenes y de la escuela.',
      keywords: ['escuela', 'estudios', 'materias', 'universidad', 'examenes', 'school', 'education'],
      lesson: [
        {
          title: 'Las materias',
          table: {
            head: ['Inglés', 'Español'],
            rows: [
              ['Maths (UK) / Math (US)', 'Matemáticas'],
              ['Science, Biology, Chemistry, Physics', 'Ciencias, Biología, Química, Física'],
              ['History, Geography', 'Historia, Geografía'],
              ['Literature, Languages', 'Literatura, Idiomas'],
              ['Art, Music, PE', 'Arte, Música, Educación Física'],
              ['IT / Computer Science', 'Informática'],
            ],
          },
          tip: 'Las materias se escriben con **mayúscula** en inglés y **sin artículo**: *I love History* (no *the history*).',
        },
        {
          title: 'Los niveles de estudio',
          points: [
            '**nursery school / kindergarten** = kínder · **primary (UK) / elementary (US) school** = primaria.',
            '**secondary (UK) / high school (US)** = secundaria y preparatoria.',
            '**university / college** = universidad · **degree** = título universitario.',
            '**student** = estudiante (en cualquier nivel) · **pupil** = alumno de primaria (UK).',
          ],
        },
        {
          title: 'Exámenes: false friends',
          points: [
            '**take an exam** = presentar un examen (en EE. UU. también *take a test*).',
            '**pass** = aprobar · **fail** = reprobar.',
            '**revise (UK) / review (US)** = repasar · **grade / mark** = calificación.',
          ],
          tip: 'Cuidado: **pass an exam** es *aprobar*, no *pasar a presentar*. Y **career** es *carrera profesional* (trabajo), no la carrera que estudias. *¿Qué carrera estudias?* = *What are you studying?* o *What\'s your degree?*',
        },
        {
          title: 'Hablar de tus estudios',
          examples: [
            ex("I'm studying Law at university.", 'Estudio Derecho en la universidad.'),
            ex("I'm in my second year.", 'Voy en segundo año.'),
            ex('I passed all my exams!', '¡Aprobé todos mis exámenes!'),
            ex('What was your favourite subject?', '¿Cuál era tu materia favorita?'),
            ex('We have to wear a uniform.', 'Tenemos que usar uniforme.'),
          ],
        },
      ],
      vocab: vocab(`
        subject | materia | My favourite subject is Art.
        Maths | Matemáticas | I'm not good at Maths.
        History | Historia | We have History on Monday.
        Science | Ciencias | Science is interesting.
        PE | Educación Física | We play basketball in PE.
        primary school | primaria | My son is at primary school.
        high school | secundaria y preparatoria | I went to high school in Monterrey.
        university | universidad | She's at university.
        degree | título, licenciatura | He has a degree in Engineering.
        take an exam | presentar un examen | I take my exam tomorrow.
        pass | aprobar | Did you pass?
        fail | reprobar | I failed my driving test.
        revise | repasar (UK) | I need to revise for the test.
        grade | calificación | I got a good grade.
        homework | tarea | We have a lot of homework.
        timetable | horario | Check the timetable.
        classmate | compañero de clase | My classmates are very nice.
        uniform | uniforme | Do you wear a uniform?
      `),
      practice: [
        mc('"Aprobar un examen" es…', ['pass an exam', 'approve an exam', 'win an exam', 'take out an exam']),
        mc('"Reprobar" es…', ['fail', 'lose', 'pass', 'drop']),
        mc('"Presentar un examen" es…', ['take an exam', 'present an exam', 'give an exam', 'do present an exam']),
        mc('Elige la correcta:', ['I love History.', 'I love the History.', 'I love the history.', 'I love a History.']),
        mc('"Classmate" es…', ['compañero de clase', 'salón de clase', 'maestro', 'materia']),
        match([
          ['Maths', 'Matemáticas'],
          ['PE', 'Educación Física'],
          ['Chemistry', 'Química'],
          ['Geography', 'Geografía'],
        ]),
        fill('My favourite ___ is Science. (materia)', 'subject'),
        fill('I got a good ___ in English. (calificación)', ['grade', 'mark']),
        fill('She has a ___ in Law. (título)', 'degree'),
        order('I passed all my exams!', '¡Aprobé todos mis exámenes!'),
        order('We have a lot of homework.', 'Tenemos mucha tarea.'),
        listen('I take my exam tomorrow.'),
        listen("I'm studying Law at university."),
      ],
      exam: [
        mc('"Repasar para un examen" (UK) es…', ['revise', 'repeat', 'review again', 'repass']),
        mc('"Primaria" (UK) es…', ['primary school', 'first school', 'high school', 'basic school']),
        mc('"Career" significa…', ['carrera profesional', 'la carrera que estudias', 'una competencia', 'un coche']),
        mc('Elige la correcta:', ['Did you pass the test?', 'Did you approve the test?', 'Did you win the test?', 'Did you passed the test?']),
        mc('"Timetable" es…', ['horario', 'mesa de trabajo', 'calendario de fiestas', 'reloj']),
        mc('"I\'m in my second year" significa…', ['Voy en segundo año.', 'Tengo dos años.', 'Es mi segundo intento.', 'Estudio desde hace dos años.']),
        fill('I ___ my driving test. I have to take it again. (reprobé)', 'failed'),
        fill('We have to wear a ___. (uniforme)', 'uniform'),
        fill('My son is at ___ school. (primaria, UK)', 'primary'),
        fill("I'm not good ___ Maths. (para)", 'at'),
        match([
          ['homework', 'tarea'],
          ['grade', 'calificación'],
          ['degree', 'título'],
          ['university', 'universidad'],
        ]),
        order('What was your favourite subject?', '¿Cuál era tu materia favorita?'),
        order('I need to revise for the test.', 'Necesito repasar para el examen.'),
        listen('My classmates are very nice.'),
        listen('Did you pass your exam?'),
      ],
    },
  ],
  [
    'a2-town-directions',
    {
      id: 'a2-prepositions-movement',
      level: 'A2',
      title: 'Prepositions of movement',
      titleEs: 'Preposiciones de movimiento: into, across, through, along…',
      category: 'grammar',
      summary: 'into, out of, up, down, across, through, along, past, over, under, towards',
      goal: 'Decir hacia dónde y por dónde se mueve algo o alguien.',
      keywords: ['preposiciones', 'movimiento', 'into', 'across', 'through', 'direcciones'],
      lesson: [
        {
          title: 'Entrar, salir, subir y bajar',
          table: {
            head: ['Preposición', 'Significado', 'Ejemplo'],
            rows: [
              ['into', 'hacia adentro', 'She went into the shop.'],
              ['out of', 'hacia afuera', 'He got out of the car.'],
              ['up', 'hacia arriba', 'Walk up the stairs.'],
              ['down', 'hacia abajo', 'The ball rolled down the hill.'],
              ['onto', 'encima de (moviéndose)', 'The cat jumped onto the table.'],
              ['off', 'fuera de una superficie', 'Get off the bus here.'],
            ],
          },
          tip: '**in** dice dónde **está** algo; **into** dice hacia dónde **se mueve**: *She is in the room* · *She ran into the room.*',
        },
        {
          title: 'Por dónde: across, through, along, past',
          points: [
            '**across** = de un lado a otro (una superficie): *walk across the street / the bridge*.',
            '**through** = a través (por dentro): *walk through the park / the tunnel*.',
            '**along** = a lo largo de: *walk along the river / the beach*.',
            '**past** = pasar por delante de: *Go past the bank.*',
            '**over** = por encima · **under** = por debajo: *jump over the wall*, *go under the bridge*.',
          ],
        },
        {
          title: 'Hacia dónde: to, towards, from',
          points: [
            '**to** = a (destino): *I go to work by bus.*',
            '**towards** = hacia (en esa dirección, sin llegar): *He walked towards me.*',
            '**from… to…** = de… a…: *from Monterrey to Mexico City*.',
            '**around** = alrededor: *We walked around the lake.*',
          ],
          examples: [
            ex('Go along this street and turn left.', 'Sigue por esta calle y da vuelta a la izquierda.'),
            ex('Walk past the church.', 'Pasa por delante de la iglesia.'),
          ],
        },
        {
          title: 'Subir y bajar de un transporte',
          table: {
            head: ['Transporte', 'Subir', 'Bajar'],
            rows: [
              ['car, taxi', 'get into', 'get out of'],
              ['bus, train, plane, bike', 'get on', 'get off'],
            ],
          },
        },
      ],
      vocab: vocab(`
        into | hacia dentro de | Come into the kitchen.
        out of | fuera de | Get out of the water!
        up | hacia arriba | Go up the stairs.
        down | hacia abajo | Go down the street.
        across | a través, de un lado a otro | Walk across the bridge.
        through | a través de (por dentro) | We drove through the tunnel.
        along | a lo largo de | Let's walk along the beach.
        past | por delante de | Go past the supermarket.
        over | por encima de | The dog jumped over the fence.
        under | por debajo de | The boat went under the bridge.
        towards | hacia | She ran towards the door.
        around | alrededor de | We walked around the park.
        get on | subir (al bus, tren…) | Get on the bus here.
        get off | bajar (del bus, tren…) | Get off at the next stop.
        get into | subir (al coche) | Get into the car, quick!
        get out of | bajar (del coche) | He got out of the taxi.
      `),
      practice: [
        mc('She ran ___ the room. (entró corriendo)', ['into', 'in', 'out of', 'on']),
        mc('We walked ___ the park. (por dentro)', ['through', 'across', 'over', 'into']),
        mc('Walk ___ the bridge. (de un lado al otro)', ['across', 'through', 'along', 'into']),
        mc('Get ___ the bus at the next stop. (bájate)', ['off', 'out of', 'down', 'out']),
        mc('The cat jumped ___ the table. (se subió)', ['onto', 'into', 'up', 'over of']),
        match([
          ['along', 'a lo largo de'],
          ['past', 'por delante de'],
          ['towards', 'hacia'],
          ['around', 'alrededor de'],
        ]),
        fill('He got ___ of the car. (bajó)', 'out'),
        fill('Go ___ the stairs to the first floor. (sube)', 'up'),
        fill('The boat went ___ the bridge. (por debajo)', 'under'),
        order('Go past the bank and turn left.', 'Pasa el banco y da vuelta a la izquierda.'),
        order('We walked along the beach.', 'Caminamos por la playa.'),
        listen('Get on the bus here.'),
        listen('She walked into the shop.'),
      ],
      exam: [
        mc('He got ___ the taxi. (se subió)', ['into', 'on', 'onto', 'in to on']),
        mc('We drove ___ the tunnel.', ['through', 'across', 'along', 'past']),
        mc('The ball rolled ___ the hill. (cuesta abajo)', ['down', 'up', 'off', 'under']),
        mc('She walked ___ me, but she didn\'t stop. (pasó junto a)', ['past', 'through', 'into', 'towards to']),
        mc('Elige la correcta:', ['The dog jumped over the fence.', 'The dog jumped through the fence over.', 'The dog jumped on over the fence.', 'The dog jumped across of the fence.']),
        mc('"Towards" significa…', ['hacia', 'hasta', 'a través', 'alrededor']),
        fill('Get ___ at the next stop. (bájate del tren)', 'off'),
        fill('Let\'s walk ___ the river. (a lo largo)', 'along'),
        fill('Come ___ the kitchen. (entra a)', 'into'),
        fill('We walked ___ the lake. (alrededor)', 'around'),
        match([
          ['into', 'hacia dentro'],
          ['out of', 'hacia fuera'],
          ['over', 'por encima'],
          ['under', 'por debajo'],
        ]),
        order('Walk across the street carefully.', 'Cruza la calle con cuidado.'),
        order('He ran towards the door.', 'Corrió hacia la puerta.'),
        listen('Get out of the water!'),
        listen('Go down this street.'),
      ],
    },
  ],
];
