import type { Unit } from '../types';
import { ex, fill, listen, match, mc, order, vocab } from '../helpers';

/** Topics added in the third round, each placed after the topic named first. */
export const part6: [string, Unit][] = [
  [
    'c1-hedging',
    {
      id: 'c1-distancing',
      level: 'C1',
      title: 'Distancing: it is thought that, appear to, be said to',
      titleEs: 'Tomar distancia: it is thought that, appear to, be said to',
      category: 'grammar',
      summary: 'It is said / thought / believed that…, He is said to…, seem / appear to, apparently, allegedly',
      goal: 'Contar información sin afirmarla como cierta, como en las noticias y los textos académicos.',
      keywords: ['distancia', 'pasiva impersonal', 'se dice que', 'se cree que', 'reportaje', 'allegedly'],
      lesson: [
        {
          title: 'It is said that… (se dice que…)',
          body: 'Con verbos como **say, think, believe, report, expect, claim, know, consider** se forma una pasiva impersonal que no dice **quién** lo afirma. Así el hablante no se compromete.',
          examples: [
            ex('It is thought that the fire started in the kitchen.', 'Se cree que el fuego empezó en la cocina.'),
            ex('It has been reported that two people were injured.', 'Se ha informado de que dos personas resultaron heridas.'),
            ex('It is expected that prices will rise.', 'Se espera que los precios suban.'),
          ],
        },
        {
          title: 'He is said to… (sujeto + pasiva + infinitivo)',
          body: 'La misma idea se puede decir empezando por la persona o la cosa. El infinitivo cambia según el tiempo de lo que se cuenta.',
          table: {
            head: ['Lo que se cuenta', 'Estructura', 'Ejemplo'],
            rows: [
              ['presente', 'is said to + verbo', 'She is said to be very rich.'],
              ['en curso ahora', 'is said to be + -ing', 'He is believed to be hiding in Spain.'],
              ['pasado', 'is said to have + participio', 'He is thought to have left the country.'],
            ],
          },
          tip: 'Para el pasado no cambies el primer verbo, cambia el infinitivo: *He **is** thought **to have left**.* (Se cree **ahora** que se fue.)',
        },
        {
          title: 'Seem y appear',
          points: [
            '**seem / appear to + verbo**: *The system **appears to be** working.*',
            '**seem / appear to have + participio**: *She **seems to have** forgotten.*',
            '**It seems / appears that…**: ***It appears that** there has been a mistake.*',
            '**There seems to be…**: ***There seems to be** a problem.*',
          ],
        },
        {
          title: 'Adverbios que toman distancia',
          points: [
            '**apparently** = al parecer · **reportedly** = según se informa',
            '**allegedly** = supuestamente (sobre todo en delitos): *He **allegedly** stole the money.*',
            '**supposedly** = supuestamente (con algo de duda) · **seemingly** = aparentemente',
          ],
          tip: 'En las noticias, **allegedly** protege al periodista: el delito no está probado todavía.',
        },
      ],
      vocab: vocab(`
        it is thought that | se cree que | It is thought that he lied.
        it is said that | se dice que | It is said that the house is haunted.
        it is reported that | se informa de que | It is reported that ten people died.
        be believed to | creerse que (alguien) | He is believed to be in Paris.
        be expected to | esperarse que | Prices are expected to rise.
        be considered | considerarse | She is considered an expert.
        appear to | parecer | The plan appears to be working.
        apparently | al parecer | Apparently, the meeting is cancelled.
        reportedly | según se informa | The singer is reportedly ill.
        allegedly | supuestamente | He allegedly stole the car.
        supposedly | supuestamente | It's supposedly the best hotel in town.
        seemingly | aparentemente | a seemingly simple task
        claim | afirmar | They claim the product is safe.
      `),
      practice: [
        mc('"Se cree que se fue del país" es…', ['He is thought to have left the country.', 'He is thought to leave the country.', 'He thinks to have left the country.', 'It thought he left the country.']),
        mc('Elige la correcta:', ['It is said that she is very rich.', 'It says that she is very rich.', 'She is said that is very rich.', 'Is said that she is very rich.']),
        mc('"Allegedly" significa…', ['supuestamente', 'alegremente', 'legalmente', 'al final']),
        mc('Elige la correcta:', ['There seems to be a problem.', 'There seems to have a problem.', 'It seems to be a problem there is.', 'There seem be a problem.']),
        mc('"He is believed to be hiding" habla de algo…', ['que estaría pasando ahora', 'que pasó hace años', 'que pasará', 'que es seguro']),
        match([
          ['apparently', 'al parecer'],
          ['reportedly', 'según se informa'],
          ['supposedly', 'supuestamente'],
          ['seemingly', 'aparentemente'],
        ]),
        fill('Prices are expected ___ rise next year.', 'to'),
        fill('She seems to ___ forgotten our meeting.', 'have'),
        fill('It is ___ that the fire started in the kitchen. (se cree)', ['thought', 'believed']),
        order('The plan appears to be working.', 'El plan parece estar funcionando.'),
        order('She is considered an expert in the field.', 'Se la considera una experta en el tema.'),
        listen('It has been reported that two people were injured.'),
        listen('Apparently, the meeting has been cancelled.'),
      ],
      exam: [
        mc('"Se dice que es el mejor restaurante" es…', ['It is said to be the best restaurant.', 'It says to be the best restaurant.', 'It is said being the best restaurant.', 'It said is the best restaurant.']),
        mc('Elige la correcta:', ['The thieves are thought to have escaped.', 'The thieves are thought to escaped.', 'The thieves thought to have escaped.', 'The thieves are thinking to have escaped.']),
        mc('¿Qué palabra usaría un periodista para un delito no probado?', ['allegedly', 'obviously', 'clearly', 'certainly']),
        mc('Elige la correcta:', ['It appears that there has been a mistake.', 'It appears there has a mistake.', 'Appears that there has been a mistake.', 'It is appeared that there has been a mistake.']),
        mc('¿Por qué se usa "It is thought that…"?', ['Para no comprometerse con la información.', 'Para dar una orden.', 'Para hablar del futuro.', 'Para hacer una pregunta.']),
        mc('"He is said to be working on a new book" significa…', ['Se dice que está escribiendo un nuevo libro.', 'Él dice que escribirá un libro.', 'Le dijeron que escribiera un libro.', 'Dijo que había escrito un libro.']),
        fill('He is ___ to be the richest man in the city. (se cree)', ['believed', 'thought', 'said']),
        fill('The singer is ___ ill. (según se informa)', 'reportedly'),
        fill('They ___ that the product is completely safe. (afirman)', 'claim'),
        fill('He is thought to have ___ the country last week. (salido)', 'left'),
        match([
          ['allegedly', 'supuestamente'],
          ['be expected to', 'esperarse que'],
          ['appear to', 'parecer'],
          ['claim', 'afirmar'],
        ]),
        order('It is said that the house is haunted.', 'Se dice que la casa está embrujada.'),
        order('There seems to be a problem with the system.', 'Parece que hay un problema con el sistema.'),
        listen('He is believed to be hiding abroad.'),
        listen('She seems to have forgotten about it.'),
      ],
    },
  ],
  [
    'c1-nominalisation',
    {
      id: 'c1-describing-data',
      level: 'C1',
      title: 'Describing data: charts, trends and figures',
      titleEs: 'Describir datos: gráficas, tendencias y cifras',
      category: 'skills',
      summary: 'rise, fall, peak, level off, a sharp increase, a slight decrease, account for, roughly',
      goal: 'Explicar una gráfica o unas cifras con precisión, como en un informe o en el examen IELTS.',
      keywords: ['graficas', 'datos', 'tendencias', 'estadisticas', 'informe', 'charts', 'IELTS', 'porcentajes'],
      lesson: [
        {
          title: 'Verbos de movimiento',
          table: {
            head: ['Sube', 'Baja', 'Se queda igual', 'Otros'],
            rows: [
              ['rise / increase', 'fall / decrease', 'remain stable', 'peak (llegar al máximo)'],
              ['grow / climb', 'drop / decline', 'level off', 'hit a low (tocar fondo)'],
              ['soar / rocket (mucho)', 'plunge / plummet (mucho)', 'stay the same', 'fluctuate (subir y bajar)'],
            ],
          },
          tip: '**Rise** (subir solo) y **raise** (subir algo) no son lo mismo: *Prices **rose**.* · *They **raised** prices.*',
        },
        {
          title: 'Verbo + adverbio o adjetivo + sustantivo',
          body: 'Hay dos formas de decir lo mismo, y conviene alternarlas para no repetir.',
          examples: [
            ex('Sales increased sharply in March.', 'Las ventas subieron bruscamente en marzo.'),
            ex('There was a sharp increase in sales in March.', 'Hubo un fuerte aumento de las ventas en marzo.'),
            ex('Unemployment fell slightly.', 'El desempleo bajó ligeramente.'),
            ex('There was a slight fall in unemployment.', 'Hubo una ligera bajada del desempleo.'),
          ],
          points: [
            'Mucho: **sharply, dramatically, significantly** · **a sharp / dramatic / significant rise**',
            'Poco a poco: **gradually, steadily** · **a gradual / steady decline**',
            'Poco: **slightly, marginally** · **a slight / marginal increase**',
          ],
        },
        {
          title: 'Preposiciones con cifras',
          points: [
            '**rise by** 10% = sube un 10% (la diferencia) · **rise to** 50% = sube hasta el 50% (el resultado).',
            '**from** 20 **to** 30 · **at** a peak **of** 90 · **an increase of** 5% (con sustantivo).',
            '**account for** = representar: *Cars **account for** 40% of pollution.*',
          ],
          tip: 'Fíjate: *a rise **of** 5%* (sustantivo) pero *it rose **by** 5%* (verbo).',
        },
        {
          title: 'Aproximar y comparar',
          points: [
            '**roughly / approximately / around** 30% · **just over / just under** half · **nearly** a third',
            '**twice as many as** · **three times higher than** · **the vast majority** · **a small minority**',
            '*In contrast*, … · *Whereas* X rose, Y fell. · *Overall*, the trend was upward.',
          ],
        },
      ],
      vocab: vocab(`
        rise | subir | Prices rose by 5%.
        decline | disminuir, descenso | There was a steady decline.
        peak | llegar al máximo, pico | Sales peaked in December.
        level off | estabilizarse | The figures levelled off in May.
        fluctuate | fluctuar | The price fluctuated all year.
        soar | dispararse | Profits soared.
        plummet | desplomarse | Sales plummeted after the scandal.
        sharply | bruscamente | It increased sharply.
        gradually | gradualmente | It fell gradually.
        slightly | ligeramente | It rose slightly.
        account for | representar | Women account for 60% of students.
        roughly | aproximadamente | roughly a third
        the vast majority | la gran mayoría | The vast majority agreed.
        trend | tendencia | The overall trend is upward.
        figure | cifra | The figures are worrying.
      `),
      practice: [
        mc('"Las ventas se dispararon" es…', ['Sales soared.', 'Sales levelled off.', 'Sales plummeted.', 'Sales fluctuated.']),
        mc('"Level off" significa…', ['estabilizarse', 'bajar de nivel', 'subir de nivel', 'desaparecer']),
        mc('Elige la correcta:', ['There was a sharp increase in sales.', 'There was a sharply increase in sales.', 'There was a sharp increasing of sales.', 'There was sharp increase sales.']),
        mc('"It rose to 50%" significa…', ['Subió hasta el 50%.', 'Subió un 50%.', 'Bajó al 50%.', 'Se quedó en 50%.']),
        mc('Elige la correcta:', ['The government raised taxes.', 'The government rose taxes.', 'The government risen taxes.', 'The government raised up taxes up.']),
        match([
          ['plummet', 'desplomarse'],
          ['fluctuate', 'fluctuar'],
          ['peak', 'llegar al máximo'],
          ['trend', 'tendencia'],
        ]),
        fill('Unemployment fell ___ 2% last year. (un 2%)', 'by'),
        fill('Cars account ___ 40% of pollution.', 'for'),
        fill('There was a ___ rise in prices. (ligera)', 'slight'),
        order('Sales peaked in December.', 'Las ventas llegaron a su máximo en diciembre.'),
        order('The overall trend was upward.', 'La tendencia general fue al alza.'),
        listen('Profits increased gradually over the year.'),
        listen('The vast majority of people agreed.'),
      ],
      exam: [
        mc('"Desplomarse" es…', ['plummet', 'peak', 'soar', 'climb']),
        mc('Elige la correcta:', ['an increase of 5%', 'an increase by 5%', 'an increase to 5% by', 'an increasing of 5%']),
        mc('"Fluctuate" describe una línea que…', ['sube y baja', 'solo sube', 'solo baja', 'no se mueve']),
        mc('Elige la correcta:', ['Whereas exports rose, imports fell.', 'Whereas exports rose, but imports fell.', 'Exports rose whereas, imports fell.', 'Whereas exports raised, imports fell.']),
        mc('"Just under half" significa…', ['un poco menos de la mitad', 'justo la mitad', 'un poco más de la mitad', 'debajo de la gráfica']),
        mc('"Sales increased dramatically" quiere decir que subieron…', ['muchísimo', 'un poquito', 'de forma teatral', 'poco a poco']),
        fill('Sales ___ in December and then fell. (llegaron al máximo)', 'peaked'),
        fill('The price rose ___ $10 to $15.', 'from'),
        fill('It increased ___, month after month. (poco a poco)', ['gradually', 'steadily']),
        fill('Women ___ for 60% of the students. (representan)', 'account'),
        match([
          ['soar', 'dispararse'],
          ['level off', 'estabilizarse'],
          ['roughly', 'aproximadamente'],
          ['figure', 'cifra'],
        ]),
        order('There was a slight fall in unemployment.', 'Hubo una ligera bajada del desempleo.'),
        order('Sales plummeted after the scandal.', 'Las ventas se desplomaron tras el escándalo.'),
        listen('The figures levelled off in the summer.'),
        listen('Prices rose by roughly ten percent.'),
      ],
    },
  ],
];
