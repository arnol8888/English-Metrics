import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

/** Topics added in the second round, each placed after the topic named first. */
export const part5: [string, Unit][] = [
  [
    'b1-present-tenses-stative',
    {
      id: 'b1-personality-relationships',
      level: 'B1',
      title: 'Personality and relationships',
      titleEs: 'Personalidad y relaciones',
      category: 'vocabulary',
      summary: 'reliable, easy-going, bossy; get on with, fall out with, have a lot in common',
      goal: 'Describir el carácter de las personas y hablar de cómo te llevas con ellas.',
      lesson: [
        {
          title: 'Adjetivos de personalidad',
          table: {
            head: ['Positivos', 'Negativos'],
            rows: [
              ['reliable (confiable)', 'unreliable (poco confiable)'],
              ['easy-going (tranquilo, relajado)', 'moody (de humor cambiante)'],
              ['generous (generoso)', 'mean (tacaño / mezquino)'],
              ['patient (paciente)', 'impatient (impaciente)'],
              ['confident (seguro de sí)', 'arrogant (arrogante)'],
              ['sensitive (sensible)', 'bossy (mandón)'],
            ],
          },
          tip: 'Falsos amigos: **sensible** en inglés = *sensato*; *sensible* en español = **sensitive**. Y **mean** también significa *antipático* o *cruel*.',
        },
        {
          title: 'Prefijos para el contrario',
          points: [
            '**un-**: unfriendly, unkind, unreliable.',
            '**in- / im-**: insensitive, impatient, impolite.',
            '**dis-**: dishonest, disorganised.',
          ],
        },
        {
          title: 'Hablar de relaciones',
          examples: [
            ex('I get on really well with my sister.', 'Me llevo muy bien con mi hermana.'),
            ex('We fell out over money.', 'Nos peleamos por dinero.'),
            ex("We've got a lot in common.", 'Tenemos mucho en común.'),
            ex('I can always rely on him.', 'Siempre puedo contar con él.'),
            ex('They broke up last year.', 'Terminaron (su relación) el año pasado.'),
            ex('She looks up to her grandmother.', 'Admira a su abuela.'),
          ],
        },
      ],
      vocab: vocab(`
        reliable | confiable | She's very reliable; she always arrives on time.
        easy-going | tranquilo / relajado
        bossy | mandón | My older brother is a bit bossy.
        generous | generoso
        mean | tacaño / malo
        moody | de humor cambiante
        sensible | sensato | That's a sensible decision.
        sensitive | sensible
        honest | honesto
        get on with | llevarse bien con | Do you get on with your boss?
        fall out with | pelearse con
        rely on | contar con / confiar en
        have in common | tener en común
        break up | terminar (una relación)
        look up to | admirar
      `),
      practice: [
        mc('Alguien que siempre cumple lo que promete es…', ['reliable', 'moody', 'bossy', 'mean']),
        mc('"Sensible" en inglés significa…', ['sensato', 'sensible (que siente mucho)', 'sentimental', 'sensual']),
        mc('I ___ really well with my neighbours.', ['get on', 'get up', 'fall out', 'look up']),
        mc('El contrario de "honest" es…', ['dishonest', 'unhonest', 'inhonest', 'imhonest']),
        fill('They ___ out last month and they still aren\'t speaking. (se pelearon)', 'fell'),
        fill("We've got a lot in ___: we both love music and travel.", 'common'),
        fill('You can always ___ on me if you need help.', 'rely'),
        match([
          ['bossy', 'mandón'],
          ['generous', 'generoso'],
          ['moody', 'de humor cambiante'],
          ['patient', 'paciente'],
        ]),
        order('I really look up to my grandfather.', 'Admiro mucho a mi abuelo.'),
        listen("She's easy-going and very generous with her time."),
      ],
      exam: [
        mc('Persona que siempre da órdenes:', ['bossy', 'shy', 'easy-going', 'reliable']),
        mc('"He\'s so mean, he never pays for anything" significa…', ['es tacaño', 'es malo con los animales', 'es pobre', 'es tímido']),
        mc('Elige la correcta:', ["I don't get on with my cousin.", "I don't get with my cousin on.", "I don't get on my cousin.", "I don't getting on with my cousin."]),
        mc('"Break up" en una relación significa…', ['terminar', 'empezar', 'casarse', 'pelearse un poco']),
        mc('Contrario de "patient":', ['impatient', 'unpatient', 'dispatient', 'nonpatient']),
        fill("It isn't ___ to drive so fast in the rain. (sensato)", 'sensible'),
        fill("She cries at every film. She's very ___.", 'sensitive'),
        fill('Children often look ___ to older brothers and sisters.', 'up'),
        fill("He's very ___. He doesn't worry about anything. (relajado)", 'easy-going'),
        match([
          ['honest', 'honesto'],
          ['confident', 'seguro de sí'],
          ['rely on', 'contar con'],
          ['fall out', 'pelearse'],
        ]),
        order('We have a lot in common.', 'Tenemos mucho en común.'),
        listen('I fell out with my best friend, but we made up the next day.'),
      ],
    },
  ],
  [
    'b1-second-conditional',
    {
      id: 'b1-opinions-agreeing',
      level: 'B1',
      title: 'Giving opinions, agreeing and disagreeing',
      titleEs: 'Dar tu opinión, estar de acuerdo y en desacuerdo',
      category: 'skills',
      summary: "In my opinion… As far as I'm concerned… I see your point, but… I couldn't agree more.",
      goal: 'Dar tu opinión en una conversación y responder a la de otros con tacto.',
      lesson: [
        {
          title: 'Dar tu opinión',
          examples: [
            ex('I think (that) public transport should be free.', 'Creo que el transporte público debería ser gratis.'),
            ex('In my opinion, the film was too long.', 'En mi opinión, la película fue demasiado larga.'),
            ex("Personally, I'd rather work from home.", 'Personalmente, prefiero trabajar desde casa.'),
            ex("As far as I'm concerned, it's a waste of time.", 'Para mí, es una pérdida de tiempo.'),
            ex("If you ask me, he's wrong.", 'Si me preguntas, se equivoca.'),
          ],
          tip: 'Error típico: *According to me…* En inglés **according to** solo se usa para otras personas o fuentes: *according to the news*. Para ti, usa **In my opinion**.',
        },
        {
          title: 'Estar de acuerdo',
          table: {
            head: ['Frase', 'Cuánto'],
            rows: [
              ["I couldn't agree more.", 'totalmente'],
              ["Absolutely. / Exactly.", 'mucho'],
              ["That's true. / Good point.", 'sí'],
              ['I suppose so.', 'más o menos, sin entusiasmo'],
            ],
          },
          tip: 'Se dice **I agree** (no *I am agree*). Negativo: **I don\'t agree** o **I disagree**.',
        },
        {
          title: 'Estar en desacuerdo con tacto',
          examples: [
            ex("I see your point, but I'm not sure.", 'Entiendo lo que dices, pero no estoy seguro.'),
            ex("I'm afraid I don't agree.", 'Me temo que no estoy de acuerdo.'),
            ex("That's not how I see it.", 'Yo no lo veo así.'),
            ex("I agree up to a point, but…", 'Estoy de acuerdo hasta cierto punto, pero…'),
          ],
          points: ['Muy directo, solo con amigos: **No way!** / **That\'s rubbish!**'],
        },
      ],
      vocab: vocab(`
        opinion | opinión
        agree | estar de acuerdo | I agree with you.
        disagree | no estar de acuerdo
        point | punto / argumento | That's a good point.
        personally | personalmente
        as far as I'm concerned | en lo que a mí respecta
        up to a point | hasta cierto punto
        absolutely | totalmente
        suppose | suponer
        exactly | exacto
        argument | argumento / discusión
        convince | convencer | You haven't convinced me.
      `),
      practice: [
        mc('Elige la correcta:', ['I agree with you.', 'I am agree with you.', 'I agreed with you now.', 'I am agreeing you.']),
        mc('Para dar TU opinión:', ['In my opinion,', 'According to me,', 'For my opinion,', 'In my opinions,']),
        mc('"I couldn\'t agree more" significa…', ['estoy totalmente de acuerdo', 'no puedo estar de acuerdo', 'ya no estoy de acuerdo', 'me da igual']),
        mc('Desacuerdo cortés:', ["I see your point, but I don't think so.", "That's rubbish.", 'No way!', 'You are wrong, sorry not.']),
        fill("As far as I'm ___, homework is useful.", 'concerned'),
        fill("I agree ___ to a point, but it's expensive.", 'up'),
        fill("That's a good ___. I hadn't thought of that.", 'point'),
        match([
          ['Absolutely.', 'totalmente de acuerdo'],
          ['I suppose so.', 'acuerdo sin entusiasmo'],
          ["I'm afraid I don't agree.", 'desacuerdo cortés'],
          ['No way!', 'desacuerdo fuerte'],
        ]),
        order("If you ask me it's a great idea.", 'Si me preguntas, es una gran idea.', ["If you ask me, it's a great idea."]),
        listen("Personally, I think cities should have more parks."),
      ],
      exam: [
        mc('Elige la correcta:', ['According to the report, prices will rise.', 'According to me, prices will rise.', 'According me, prices will rise.', 'Accord to the report, prices will rise.']),
        mc('Negativo correcto:', ["I don't agree.", "I'm not agree.", 'I no agree.', "I amn't agree."]),
        mc('"That\'s not how I see it" expresa…', ['desacuerdo', 'acuerdo total', 'una pregunta', 'que no ves bien']),
        mc('Respuesta de acuerdo:', ['Exactly!', 'I see, but no.', "I'm not so sure.", 'Not really.']),
        mc('"You haven\'t convinced me" significa…', ['no me has convencido', 'no me has invitado', 'no me has contado', 'no me has entendido']),
        fill("___, I'd prefer to live in the countryside. (personalmente)", 'Personally'),
        fill("I ___ with you. Smoking should be banned in parks.", 'agree'),
        fill("I see your ___, but I still think it's too risky.", 'point'),
        fill('If you ___ me, the old version was better.', 'ask'),
        match([
          ['opinion', 'opinión'],
          ['disagree', 'no estar de acuerdo'],
          ['convince', 'convencer'],
          ['exactly', 'exacto'],
        ]),
        order("I couldn't agree more with you.", 'No podría estar más de acuerdo contigo.'),
        listen("I agree up to a point, but it's a lot of money."),
      ],
    },
  ],
  [
    'b1-modals-deduction',
    {
      id: 'b1-past-obligation-permission',
      level: 'B1',
      title: 'Obligation and permission: past, present and future',
      titleEs: 'Obligación y permiso: had to, be allowed to, let, make',
      category: 'grammar',
      summary: "I had to wear a uniform. We weren't allowed to use phones. My parents let me… made me…",
      goal: 'Hablar de reglas y obligaciones del pasado, presente y futuro.',
      lesson: [
        {
          title: 'Obligación en pasado y futuro',
          body: '**Must** no tiene pasado ni futuro. Usa **had to** (pasado) y **will have to** (futuro).',
          examples: [
            ex('At my school we had to wear a uniform.', 'En mi escuela teníamos que usar uniforme.'),
            ex("You'll have to wait a few minutes.", 'Vas a tener que esperar unos minutos.'),
            ex("We didn't have to pay. It was free.", 'No tuvimos que pagar. Era gratis.'),
            ex('Did you have to work last weekend?', '¿Tuviste que trabajar el fin de semana pasado?'),
          ],
        },
        {
          title: 'Permiso: be allowed to',
          table: {
            head: ['Tiempo', 'Ejemplo'],
            rows: [
              ['Presente', "You're not allowed to smoke here."],
              ['Pasado', "We weren't allowed to use our phones in class."],
              ['Futuro', "Will we be allowed to take photos?"],
            ],
          },
          tip: 'Se dice **I was allowed to go**, no *I was allowed go* ni *I was let to go*.',
        },
        {
          title: 'Let y make',
          points: [
            '**let** + persona + verbo base = dejar / permitir: *My parents let me stay out late.*',
            '**make** + persona + verbo base = obligar: *My teacher made us rewrite the essay.*',
            'Sin **to** después de la persona: *They made me wait* (no *made me to wait*).',
          ],
          examples: [ex("My mum didn't let me watch TV on school nights.", 'Mi mamá no me dejaba ver la tele entre semana.')],
        },
      ],
      vocab: vocab(`
        had to | tuve / tuvo que | I had to get up at five.
        be allowed to | tener permiso para | Are we allowed to eat here?
        let | dejar / permitir | Let me help you.
        make | obligar / hacer que | She made me laugh.
        rule | regla | We had very strict rules.
        strict | estricto
        uniform | uniforme
        forbidden | prohibido
        permission | permiso
        curfew | hora límite para llegar a casa
        punish | castigar
        homework | tarea
      `),
      practice: [
        mc('Yesterday I ___ go to the dentist.', ['had to', 'must', 'have to', 'musted']),
        mc("We ___ to use calculators in the exam. It wasn't permitted.", ["weren't allowed", "didn't let", "mustn't", "couldn't allowed"]),
        mc('My parents ___ me stay up late on Saturdays.', ['let', 'allowed', 'made to', 'permitted']),
        mc('The teacher made us ___ the test again.', ['do', 'to do', 'doing', 'did']),
        fill("You'll ___ to show your passport at the airport.", 'have'),
        fill('Did you ___ to wear a uniform at school?', 'have'),
        fill("I'm not ___ to drive my dad's car.", 'allowed'),
        match([
          ['strict', 'estricto'],
          ['rule', 'regla'],
          ['forbidden', 'prohibido'],
          ['punish', 'castigar'],
        ]),
        order("We didn't have to pay for the tickets.", 'No tuvimos que pagar los boletos.'),
        listen("When I was a child, I wasn't allowed to go out alone."),
      ],
      exam: [
        mc('Pasado de "must":', ['had to', 'musted', 'must have', 'did must']),
        mc('Elige la correcta:', ['They made me wait for an hour.', 'They made me to wait for an hour.', 'They made me waiting for an hour.', 'They made to me wait for an hour.']),
        mc('Elige la correcta:', ['I was allowed to stay at my friend\'s house.', 'I was let to stay at my friend\'s house.', 'I was allowed stay at my friend\'s house.', 'I allowed to stay at my friend\'s house.']),
        mc("We ___ cook. The hotel had a restaurant. (no fue necesario)", ["didn't have to", "mustn't", "weren't allowed to", "couldn't"]),
        mc('"Curfew" es…', ['la hora límite para llegar a casa', 'el castigo', 'el permiso escrito', 'el uniforme']),
        fill('Will we ___ allowed to use a dictionary?', 'be'),
        fill('My boss ___ me work late every Friday last year. (me obligaba)', 'made'),
        fill('Please ___ me know if you need anything.', 'let'),
        fill('Our teachers were very ___. We had lots of rules.', 'strict'),
        match([
          ['permission', 'permiso'],
          ['uniform', 'uniforme'],
          ['homework', 'tarea'],
          ['had to', 'tuve que'],
        ]),
        order("My parents didn't let me have a phone.", 'Mis padres no me dejaban tener teléfono.'),
        listen("You'll have to leave your bag at the entrance."),
      ],
    },
  ],
  [
    'b1-passive',
    {
      id: 'b1-environment',
      level: 'B1',
      title: 'The environment',
      titleEs: 'El medio ambiente',
      category: 'vocabulary',
      summary: 'climate change, pollution, recycle, waste, renewable energy, carbon footprint',
      goal: 'Hablar de problemas ambientales y de lo que podemos hacer.',
      lesson: [
        {
          title: 'Problemas',
          points: [
            '**climate change / global warming** (cambio climático / calentamiento global).',
            '**air / water pollution** (contaminación del aire / del agua).',
            '**deforestation** (deforestación), **drought** (sequía), **floods** (inundaciones).',
            '**endangered species** (especies en peligro de extinción).',
            '**plastic waste** (residuos de plástico), **rubbish / garbage** (basura).',
          ],
          tip: '**Pollution** y **waste** son incontables: *a lot of pollution* (no *pollutions*).',
        },
        {
          title: 'Soluciones',
          examples: [
            ex('We should recycle more glass and paper.', 'Deberíamos reciclar más vidrio y papel.'),
            ex('Turn off the lights when you leave a room.', 'Apaga la luz cuando salgas de un cuarto.'),
            ex('Solar and wind power are renewable energy sources.', 'La energía solar y eólica son fuentes renovables.'),
            ex('Try to reduce your carbon footprint.', 'Intenta reducir tu huella de carbono.'),
            ex("Bring your own bag so you don't waste plastic.", 'Trae tu propia bolsa para no desperdiciar plástico.'),
          ],
        },
        {
          title: 'Colocaciones útiles',
          table: {
            head: ['Verbo', 'Sustantivo'],
            rows: [
              ['protect', 'the environment / wildlife'],
              ['reduce', 'waste / emissions / pollution'],
              ['save', 'energy / water'],
              ['cut down', 'trees'],
              ['raise', 'awareness (concientizar)'],
            ],
          },
        },
      ],
      vocab: vocab(`
        environment | medio ambiente | We must protect the environment.
        pollution | contaminación
        climate change | cambio climático
        recycle | reciclar
        waste | desperdicio / desperdiciar | Don't waste water.
        rubbish | basura
        renewable energy | energía renovable
        endangered | en peligro de extinción
        drought | sequía
        flood | inundación
        carbon footprint | huella de carbono
        emissions | emisiones
        wildlife | fauna
        reusable | reutilizable | I always use a reusable bottle.
      `),
      practice: [
        mc('There is too much ___ in big cities.', ['pollution', 'pollutions', 'a pollution', 'polluted']),
        mc('"Drought" es…', ['sequía', 'inundación', 'tormenta', 'basura']),
        mc('Animales que podrían desaparecer son…', ['endangered species', 'dangerous species', 'extinct animals now', 'wild pets']),
        fill('We need to ___ the amount of plastic we use. (reducir)', 'reduce'),
        fill("Don't ___ water. Turn off the tap. (desperdiciar)", 'waste'),
        fill('Solar power is a ___ energy source.', 'renewable'),
        fill('Too many trees are being cut ___.', 'down'),
        match([
          ['flood', 'inundación'],
          ['wildlife', 'fauna'],
          ['emissions', 'emisiones'],
          ['rubbish', 'basura'],
        ]),
        order('We should recycle more paper and glass.', 'Deberíamos reciclar más papel y vidrio.'),
        listen('Climate change is causing more floods and droughts.'),
      ],
      exam: [
        mc('Elige la correcta:', ['We produce a lot of waste.', 'We produce a lot of wastes.', 'We produce many waste.', 'We produce a waste lot.']),
        mc('"Carbon footprint" es…', ['huella de carbono', 'pie de carbón', 'mina de carbón', 'impuesto al carbono']),
        mc('Colocación correcta:', ['save energy', 'do energy', 'make energy save', 'spend energy save']),
        mc('"Raise awareness" significa…', ['concientizar', 'subir precios', 'despertar', 'levantar la mano']),
        mc('Fuente de energía renovable:', ['wind power', 'coal', 'oil', 'gas']),
        fill('Use a ___ bag instead of a plastic one. (reutilizable)', 'reusable'),
        fill('The government wants to cut carbon ___ by 50%.', 'emissions'),
        fill('We must ___ the environment for future generations. (proteger)', 'protect'),
        fill('Turn off the lights to save ___.', 'energy'),
        match([
          ['environment', 'medio ambiente'],
          ['recycle', 'reciclar'],
          ['drought', 'sequía'],
          ['endangered', 'en peligro'],
        ]),
        order('Many species are in danger because of deforestation.', 'Muchas especies están en peligro por la deforestación.'),
        listen('If we all recycle, we can reduce waste a lot.'),
      ],
    },
  ],
  [
    'b1-reported-questions',
    {
      id: 'b1-complaints',
      level: 'B1',
      title: 'Making a complaint',
      titleEs: 'Hacer una queja o reclamación',
      category: 'skills',
      summary: "I'm afraid there's a problem with… I'd like a refund. Could you sort it out? I'm sorry to hear that.",
      goal: 'Quejarte con educación en una tienda, hotel o por correo, y responder a una queja.',
      lesson: [
        {
          title: 'Explicar el problema',
          examples: [
            ex("Excuse me, I'm afraid there's a problem with my order.", 'Disculpe, me temo que hay un problema con mi pedido.'),
            ex("I bought this jacket last week and the zip's broken.", 'Compré esta chamarra la semana pasada y el cierre está roto.'),
            ex("This isn't what I ordered.", 'Esto no es lo que pedí.'),
            ex("The room hasn't been cleaned.", 'No han limpiado la habitación.'),
          ],
          tip: 'En inglés una queja empieza suave: **I\'m afraid…**, **I\'m sorry, but…**. Ser cortés suele dar mejores resultados.',
        },
        {
          title: 'Pedir una solución',
          examples: [
            ex("I'd like a refund, please.", 'Quisiera un reembolso, por favor.'),
            ex('Could I exchange it for a different size?', '¿Podría cambiarlo por otra talla?'),
            ex('Could you sort it out, please?', '¿Podría solucionarlo, por favor?'),
            ex("I'd like to speak to the manager.", 'Quisiera hablar con el gerente.'),
          ],
        },
        {
          title: 'Responder a una queja',
          points: [
            "**I'm sorry to hear that.** — Lamento escuchar eso.",
            "**I do apologise for the inconvenience.** — Le pido disculpas por las molestias.",
            "**I'll look into it right away.** — Lo reviso de inmediato.",
            "**Have you got the receipt?** — ¿Tiene el recibo?",
          ],
        },
        {
          title: 'Una queja por correo',
          body: 'Estructura: 1) motivo del correo, 2) qué pasó (con fechas y número de pedido), 3) qué solución quieres, 4) cierre cortés.',
          examples: [
            ex('I am writing to complain about the service I received on 3 May.', 'Le escribo para quejarme del servicio que recibí el 3 de mayo.'),
            ex('I would be grateful if you could refund the full amount.', 'Le agradecería que me reembolsara el importe completo.'),
            ex('I look forward to hearing from you.', 'Quedo en espera de su respuesta.'),
          ],
        },
      ],
      vocab: vocab(`
        complain | quejarse | I want to complain about the noise.
        complaint | queja
        refund | reembolso
        exchange | cambiar (un producto)
        receipt | recibo / ticket
        faulty | defectuoso | The charger is faulty.
        damaged | dañado
        sort out | solucionar
        manager | gerente
        inconvenience | molestia
        apologise | disculparse
        delay | retraso
        look into | investigar / revisar
      `),
      practice: [
        mc('Forma suave de empezar una queja:', ["I'm afraid there's a problem with my room.", 'Your hotel is terrible.', 'I want my money now.', 'This is not acceptable, you understand?']),
        mc('"Refund" es…', ['reembolso', 'recibo', 'descuento', 'cambio de talla']),
        mc('El empleado responde:', ["I'm sorry to hear that.", "I'm happy to hear that.", "That's not my problem.", 'Good for you.']),
        fill('The headphones I bought are ___. They don\'t work. (defectuosos)', 'faulty'),
        fill('Could you ___ it out as soon as possible?', 'sort'),
        fill("Have you got the ___? We need it for a refund. (recibo)", 'receipt'),
        fill("I'm writing to ___ about the delay in my order.", 'complain'),
        match([
          ['damaged', 'dañado'],
          ['delay', 'retraso'],
          ['manager', 'gerente'],
          ['exchange', 'cambiar'],
        ]),
        order("I'd like to speak to the manager please.", 'Quisiera hablar con el gerente, por favor.', ["I'd like to speak to the manager, please."]),
        listen('I bought this phone last week and the screen is already broken.'),
      ],
      exam: [
        mc('Para pedir otra talla:', ['Could I exchange it for a smaller size?', 'Could I change me a smaller size?', 'Can I to exchange a smaller size?', 'I exchange smaller size.']),
        mc('"I do apologise for the inconvenience" lo dice…', ['quien recibe la queja', 'quien se queja', 'un cliente contento', 'el banco al cobrar']),
        mc('Final típico de un correo formal:', ['I look forward to hearing from you.', 'See you!', 'Bye bye, write soon!', 'Answer me fast.']),
        mc('"I\'ll look into it" significa…', ['lo voy a revisar', 'lo voy a mirar por dentro', 'voy a buscar en otro lugar', 'no me interesa']),
        mc('Elige la correcta:', ["This isn't what I ordered.", "This isn't what I order it.", "This not is what I ordered.", "This isn't that I ordered."]),
        fill('I would be grateful if you could ___ the full amount. (reembolsar)', 'refund'),
        fill('The box arrived ___. One of the glasses was broken. (dañada)', 'damaged'),
        fill("We ___ for the delay. Your order will arrive tomorrow. (nos disculpamos)", ['apologise', 'apologize']),
        fill("I'm ___ to hear that. Let me get the manager.", 'sorry'),
        match([
          ['complaint', 'queja'],
          ['faulty', 'defectuoso'],
          ['inconvenience', 'molestia'],
          ['sort out', 'solucionar'],
        ]),
        order('I am writing to complain about my last order.', 'Le escribo para quejarme de mi último pedido.'),
        listen("Excuse me, I'm afraid the soup is cold."),
      ],
    },
  ],
  [
    'b1-gerunds-infinitives',
    {
      id: 'b1-job-interviews',
      level: 'B1',
      title: 'Job interviews',
      titleEs: 'Entrevistas de trabajo',
      category: 'skills',
      summary: "Tell me about yourself. What are your strengths? I'm good at… I've got experience in…",
      goal: 'Responder las preguntas típicas de una entrevista de trabajo y hacer las tuyas.',
      lesson: [
        {
          title: 'Preguntas típicas',
          points: [
            '**Tell me about yourself.** — Háblame de ti.',
            '**Why do you want this job?** — ¿Por qué quieres este puesto?',
            '**What are your strengths and weaknesses?** — ¿Cuáles son tus fortalezas y debilidades?',
            '**Where do you see yourself in five years?** — ¿Dónde te ves en cinco años?',
            '**Why did you leave your last job?** — ¿Por qué dejaste tu último trabajo?',
          ],
        },
        {
          title: 'Cómo responder',
          examples: [
            ex("I've got three years' experience in customer service.", 'Tengo tres años de experiencia en atención al cliente.'),
            ex("I'm good at working in a team.", 'Se me da bien trabajar en equipo.'),
            ex("I'm used to working under pressure.", 'Estoy acostumbrado a trabajar bajo presión.'),
            ex("I'm responsible for managing a team of five.", 'Soy responsable de dirigir un equipo de cinco.'),
            ex("I'm looking for a new challenge.", 'Busco un nuevo reto.'),
          ],
          tip: '**good at** + *-ing*, **interested in** + *-ing*, **used to** + *-ing*. Y se dice **experience in** (no *experience on*).',
        },
        {
          title: 'Tus preguntas al final',
          examples: [
            ex('What would a typical day look like?', '¿Cómo sería un día típico?'),
            ex('Are there opportunities for training?', '¿Hay oportunidades de capacitación?'),
            ex('When can I expect to hear from you?', '¿Cuándo puedo esperar noticias?'),
          ],
          tip: 'Falso amigo: **actually** = *en realidad*, no *actualmente* (*currently*). *I\'m currently working at a bank.*',
        },
      ],
      vocab: vocab(`
        interview | entrevista
        candidate | candidato
        apply for | solicitar / postularse | I'd like to apply for the job.
        experience | experiencia
        strength | fortaleza
        weakness | debilidad
        skills | habilidades
        salary | salario
        qualification | título / certificación
        teamwork | trabajo en equipo
        deadline | fecha límite | I always meet my deadlines.
        challenge | reto
        currently | actualmente
        hire | contratar
      `),
      practice: [
        mc("I'm good ___ solving problems.", ['at', 'in', 'on', 'for']),
        mc('"Actually" significa…', ['en realidad', 'actualmente', 'activamente', 'exactamente']),
        mc("I've got five years' experience ___ marketing.", ['in', 'on', 'at', 'of the']),
        mc('Pregunta del candidato:', ['Are there opportunities for training?', 'Why do you want this job?', 'Tell me about yourself.', 'What are your weaknesses?']),
        fill("I'd like to ___ for the job of sales assistant.", 'apply'),
        fill("My biggest ___ is that I'm very organised. (fortaleza)", 'strength'),
        fill("I'm ___ working as a waiter, but I want to change careers. (actualmente)", 'currently'),
        match([
          ['salary', 'salario'],
          ['deadline', 'fecha límite'],
          ['hire', 'contratar'],
          ['skills', 'habilidades'],
        ]),
        order('Tell me a little about yourself.', 'Háblame un poco de ti.'),
        listen("I'm used to working under pressure and meeting deadlines."),
      ],
      exam: [
        mc('Elige la correcta:', ["I'm interested in working abroad.", "I'm interested to working abroad.", "I'm interested on work abroad.", "I'm interesting in working abroad."]),
        mc('"Weakness" es…', ['debilidad', 'fortaleza', 'semana laboral', 'despido']),
        mc('Elige la correcta:', ["I'm currently studying for a master's degree.", "I'm actually studying now for a master's degree, currently.", "I'm actual studying a master's degree.", "I currently am study a master's degree."]),
        mc('"Where do you see yourself in five years?" pregunta por…', ['tus planes profesionales', 'dónde vives', 'tu vista', 'tus vacaciones']),
        mc('Elige la correcta:', ["I'm responsible for training new staff.", "I'm responsible of training new staff.", "I'm responsible to train new staff.", "I'm responsible in training new staff."]),
        fill('We are looking for a ___ with good English skills. (candidato)', 'candidate'),
        fill("I left my last job because I was looking for a new ___. (reto)", 'challenge'),
        fill('Working in a group is called ___. (trabajo en equipo)', 'teamwork'),
        fill('When can I expect to ___ from you?', 'hear'),
        match([
          ['interview', 'entrevista'],
          ['qualification', 'certificación'],
          ['apply for', 'postularse'],
          ['strength', 'fortaleza'],
        ]),
        order("I'm very good at working in a team.", 'Se me da muy bien trabajar en equipo.'),
        listen('Why do you want to work for our company?'),
      ],
    },
  ],
  [
    'b1-articles',
    {
      id: 'b1-money',
      level: 'B1',
      title: 'Money and shopping',
      titleEs: 'El dinero y las compras',
      category: 'vocabulary',
      summary: 'save, spend, owe, borrow, afford, a bargain, a discount, pay off, budget',
      goal: 'Hablar de gastos, ahorros, deudas y compras.',
      lesson: [
        {
          title: 'Verbos del dinero',
          table: {
            head: ['Verbo', 'Ejemplo'],
            rows: [
              ['spend (on)', 'I spend too much money on clothes.'],
              ['save (for)', "I'm saving for a new car."],
              ['afford', "I can't afford a holiday this year."],
              ['owe', 'You owe me twenty dollars.'],
              ['lend / borrow', 'Can you lend me some money? / Can I borrow some money?'],
              ['pay back', "I'll pay you back on Friday."],
              ['waste (on)', "Don't waste money on things you don't need."],
            ],
          },
          tip: '**afford** casi siempre va con *can / can\'t*: *We can\'t afford it.* Y se dice **spend money on** (no *in*).',
        },
        {
          title: 'De compras',
          points: [
            '**a bargain** — una ganga. **It\'s a rip-off!** — ¡Es un robo! (informal).',
            '**a discount** / **20% off** — descuento. **on sale** — en oferta / rebaja.',
            '**cash / card / contactless** — efectivo / tarjeta / sin contacto.',
            '**to get a refund**, **to try something on** (probarse ropa).',
          ],
          examples: [
            ex('These shoes were a real bargain, only fifteen dollars!', '¡Estos zapatos fueron una ganga, solo quince dólares!'),
            ex('Can I try this on?', '¿Me lo puedo probar?'),
          ],
        },
        {
          title: 'El banco y las finanzas',
          points: [
            '**bank account** (cuenta bancaria), **savings** (ahorros), **loan** (préstamo), **debt** (deuda), **mortgage** (hipoteca).',
            '**budget** (presupuesto): *We need to stick to a budget.*',
            '**be in debt** (estar endeudado), **pay off a loan** (liquidar un préstamo).',
            '**cost of living** (costo de vida), **income** (ingresos).',
          ],
        },
      ],
      vocab: vocab(`
        spend | gastar | How much do you spend on food?
        save | ahorrar
        afford | permitirse (pagar) | I can't afford it.
        owe | deber (dinero) | I owe my brother fifty dollars.
        borrow | pedir prestado
        lend | prestar
        bargain | ganga
        discount | descuento
        on sale | en oferta
        budget | presupuesto
        loan | préstamo
        debt | deuda
        savings | ahorros
        income | ingresos
        cost of living | costo de vida
      `),
      practice: [
        mc('I spend a lot of money ___ books.', ['on', 'in', 'for', 'at']),
        mc("I'd love that car, but I can't ___ it.", ['afford', 'spend', 'owe', 'save']),
        mc('"A bargain" es…', ['una ganga', 'un regateo', 'un préstamo', 'una deuda']),
        mc('Can I ___ ten dollars? I\'ll pay you back tomorrow.', ['borrow', 'lend', 'owe', 'save']),
        fill("You ___ me money! Remember the dinner? (me debes)", 'owe'),
        fill("I'm ___ up for a trip to Japan. (ahorrando)", 'saving'),
        fill('Can I try these jeans ___?', 'on'),
        match([
          ['loan', 'préstamo'],
          ['debt', 'deuda'],
          ['income', 'ingresos'],
          ['budget', 'presupuesto'],
        ]),
        order("I'll pay you back next week.", 'Te pago la próxima semana.'),
        listen('Everything in the shop is thirty per cent off.'),
      ],
      exam: [
        mc('Elige la correcta:', ['Could you lend me your car?', 'Could you borrow me your car?', 'Could you owe me your car?', 'Could you lent me your car?']),
        mc('"It\'s a rip-off!" significa…', ['¡Es un robo! (carísimo)', '¡Está roto!', '¡Es una ganga!', '¡Está en oferta!']),
        mc('"Mortgage" es…', ['hipoteca', 'mortaja', 'multa', 'herencia']),
        mc('Elige la correcta:', ["Don't waste your money on junk food.", "Don't waste your money in junk food.", "Don't waste your money for junk food.", "Don't waste your money at junk food."]),
        mc('"The cost of living" es…', ['el costo de vida', 'el seguro de vida', 'el salario mínimo', 'el precio de la casa']),
        fill('It took them ten years to pay ___ the loan.', 'off'),
        fill("These jackets are on ___. Everything is half price.", 'sale'),
        fill("We have to stick to our ___ this month. (presupuesto)", 'budget'),
        fill("He's been in ___ since he lost his job. (deuda)", 'debt'),
        match([
          ['discount', 'descuento'],
          ['savings', 'ahorros'],
          ['afford', 'permitirse'],
          ['spend', 'gastar'],
        ]),
        order("I can't afford to go on holiday this year.", 'No me alcanza para ir de vacaciones este año.'),
        listen('I borrowed some money from my sister and paid her back last week.'),
      ],
    },
  ],
];
