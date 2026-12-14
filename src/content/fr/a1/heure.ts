import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

/** Telling the time, placed right after the numbers lesson. */
export const heure: Unit = {
  id: 'fr-a1-heure',
  level: 'A1',
  title: "Quelle heure est-il? L'heure et l'horloge",
  titleEs: 'La hora y el reloj: preguntar y decir la hora en francés',
  category: 'vocabulary',
  summary: 'Quelle heure est-il? Il est trois heures et demie. et quart, moins le quart, midi, minuit',
  goal: 'Preguntar y decir la hora, leer un reloj y decir a qué hora pasa algo.',
  keywords: ['reloj', 'hora', 'horas', 'la hora', 'que hora es', 'heure', 'quelle heure', 'horloge', 'montre', 'et demie', 'et quart', 'moins le quart'],
  lesson: [
    {
      title: 'Preguntar la hora',
      body: 'La pregunta más común es *Quelle heure est-il?* La respuesta siempre empieza con **Il est…** y casi siempre lleva la palabra **heure(s)**.',
      examples: [
        ex('Quelle heure est-il?', '¿Qué hora es?'),
        ex('Vous avez l\'heure, s\'il vous plaît?', '¿Tiene hora, por favor?'),
        ex('Il est trois heures.', 'Son las tres.'),
        ex('Il est une heure.', 'Es la una.'),
      ],
      tip: 'En español cambia "es la una" / "son las tres". En francés siempre es **Il est**, y solo cambia *heure* (singular con 1) por *heures* (plural).',
    },
    {
      title: 'Leer el reloj: et, moins',
      body: 'Funciona casi igual que en español: de **1 a 30 minutos** se suman a la hora; de **31 a 59** se dice cuánto falta para la hora siguiente con **moins** (menos).',
      table: {
        head: ['Hora', 'Francés', 'Español'],
        rows: [
          ['7:05', 'sept heures cinq', 'las siete y cinco'],
          ['7:15', 'sept heures et quart', 'las siete y cuarto'],
          ['7:20', 'sept heures vingt', 'las siete y veinte'],
          ['7:30', 'sept heures et demie', 'las siete y media'],
          ['7:40', 'huit heures moins vingt', 'las ocho menos veinte'],
          ['7:45', 'huit heures moins le quart', 'las ocho menos cuarto'],
          ['7:55', 'huit heures moins cinq', 'las ocho menos cinco'],
        ],
      },
      tip: 'Ojo con dos detalles: se dice **et quart** y **et demie** (con *et*), pero **moins le quart** (con *le*). Y con minutos normales no hay *et*: *sept heures **vingt***.',
    },
    {
      title: 'Midi, minuit y las partes del día',
      points: [
        '12:00 del día = **midi**; 12:00 de la noche = **minuit**. No se dice *douze heures* en la conversación.',
        '*Midi et demi* (12:30) se escribe sin *e* final, porque *midi* es masculino.',
        'Para aclarar: **du matin** (de la mañana), **de l\'après-midi** (de la tarde), **du soir** (de la noche).',
        '*Il est huit heures du soir.* = Son las ocho de la noche.',
      ],
      examples: [
        ex('Il est midi et demi.', 'Son las doce y media (del día).'),
        ex('Il est six heures du matin.', 'Son las seis de la mañana.'),
      ],
    },
    {
      title: 'El reloj de 24 horas',
      body: 'En Francia los horarios oficiales (trenes, tiendas, citas, la tele) usan el reloj de 24 horas. Ahí no se usa *et quart* ni *moins*: se leen los minutos tal cual.',
      table: {
        head: ['Hora', 'Francés oficial'],
        rows: [
          ['14:15', 'quatorze heures quinze'],
          ['18:30', 'dix-huit heures trente'],
          ['20:45', 'vingt heures quarante-cinq'],
          ['23:10', 'vingt-trois heures dix'],
        ],
      },
      tip: 'Por escrito se usa **h** en lugar de los dos puntos: *14h15*, *8h30*. Lo verás en todos los carteles.',
    },
    {
      title: '¿A qué hora?',
      body: 'Para decir **a qué hora** pasa algo se usa **à**: *À quelle heure…? — À neuf heures.*',
      examples: [
        ex('À quelle heure commence le film?', '¿A qué hora empieza la película?'),
        ex('Le cours commence à neuf heures.', 'La clase empieza a las nueve.'),
        ex('Le magasin ferme à 19h.', 'La tienda cierra a las 19 h.'),
        ex('Je suis en retard!', '¡Llego tarde!'),
      ],
      points: [
        '*être à l\'heure* = llegar puntual; *être en avance* = llegar temprano; *être en retard* = llegar tarde.',
        '*de 9h à 17h* = de 9 a 17; *vers 8 heures* = hacia las 8, más o menos.',
      ],
    },
  ],
  vocab: vocab(`
    Quelle heure est-il? | ¿Qué hora es? | Pardon, quelle heure est-il?
    l'horloge | el reloj (de pared) | L'horloge de la gare.
    la montre | el reloj (de pulsera) | J'ai une nouvelle montre.
    le réveil | el despertador | Mon réveil sonne à six heures.
    la minute | el minuto | Dans cinq minutes.
    et quart | y cuarto | Il est deux heures et quart.
    et demie | y media | Il est deux heures et demie.
    moins le quart | menos cuarto | Il est trois heures moins le quart.
    du matin | de la mañana | Six heures du matin.
    de l'après-midi | de la tarde | Trois heures de l'après-midi.
    du soir | de la noche | Neuf heures du soir.
    à l'heure | a tiempo, puntual | Le train est à l'heure.
    en avance | temprano, con adelanto | Tu es en avance!
    en retard | tarde, con retraso | Je suis en retard.
    une demi-heure | media hora | J'attends depuis une demi-heure.
    vers | hacia, alrededor de | Vers huit heures.
  `),
  practice: [
    mc('*Quelle heure est-il?* significa…', ['¿Qué hora es?', '¿Cuántas horas son?', '¿Dónde está el reloj?', '¿Tienes tiempo?']),
    mc('3:30 en francés:', ['Il est trois heures et demie.', 'Il est trois heures et quart.', 'Il est trois heures moins le quart.', 'Il est trente heures trois.']),
    mc('1:00 en francés:', ['Il est une heure.', 'Il est un heures.', 'Ils sont une heure.', 'Il est une.']),
    mc('12:00 del día:', ['Il est midi.', 'Il est minuit.', 'Il est douze.', 'Il est zéro heure.']),
    fill('Il est deux heures et ___. (y cuarto)', 'quart'),
    fill('Il est huit heures ___ dix. (7:50)', 'moins'),
    fill('Le cours commence ___ neuf heures. (a las)', 'à'),
    match([
      ['la montre', 'el reloj de pulsera'],
      ['le réveil', 'el despertador'],
      ['en retard', 'tarde'],
      ['la minute', 'el minuto'],
    ]),
    order('Il est sept heures et demie.', 'Son las siete y media.'),
    listen('Quelle heure est-il?'),
  ],
  exam: [
    mc('7:45 en francés:', ['Il est huit heures moins le quart.', 'Il est sept heures moins le quart.', 'Il est sept heures et quart.', 'Il est huit heures et quart.']),
    mc('6:00 de la mañana:', ['six heures du matin', 'six heures du soir', "six heures de l'après-midi", 'six heures de midi']),
    mc('*18h30* se lee…', ['dix-huit heures trente', 'six heures et demie du matin', 'dix-huit heures et demie trente', 'dix-huit trente heures']),
    mc('*Je suis à l\'heure* significa…', ['Llego puntual.', 'Llego tarde.', 'Tengo una hora.', 'Estoy en el reloj.']),
    mc('Son las doce y media del día:', ['Il est midi et demi.', 'Il est midi et demie.', 'Il est douze et demie.', 'Il est minuit et demi.']),
    fill('À quelle ___ commence le film?', 'heure'),
    fill('Il est neuf heures du ___. (de la noche)', 'soir'),
    fill('Tu es en ___! Il est seulement sept heures. (temprano)', 'avance'),
    fill("J'attends depuis une demi-___.", 'heure'),
    order('Le magasin ferme à 19h.', 'La tienda cierra a las 19 h.'),
    match([
      ['7:05', 'sept heures cinq'],
      ['7:15', 'sept heures et quart'],
      ['7:40', 'huit heures moins vingt'],
      ['0:00', 'minuit'],
    ], 'Une cada hora con su forma en francés.'),
    listen('Il est trois heures moins le quart.'),
  ],
};
