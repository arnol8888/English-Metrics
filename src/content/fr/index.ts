// The French course. Unit ids start with "fr-".
// The content model is shared with English: in these files the fields called `en`
// (examples, vocabulary) hold the FRENCH text.
import type { Level } from '../types';
import { units as a1 } from './a1';
import { units as a2 } from './a2';
import { units as b1 } from './b1';
import { units as b2 } from './b2';
import { units as c1 } from './c1';
import { units as c2 } from './c2';

export const FR_LEVELS: Level[] = [
  {
    id: 'A1',
    name: 'Débutant',
    nameEs: 'Principiante',
    description: 'Tus primeros pasos en francés: saludar, presentarte, hablar de tu día a día y entender frases sencillas.',
    canDo: [
      'Saludar, presentarte y deletrear tu nombre',
      'Hablar de tu familia, tu casa y tu rutina',
      'Pedir en un café o una panadería y preguntar precios',
      'Decir lo que vas a hacer y lo que te gusta',
    ],
    color: '#3ddc97',
    units: a1,
  },
  {
    id: 'A2',
    name: 'Élémentaire',
    nameEs: 'Elemental',
    description: 'Te comunicas en situaciones cotidianas: contar lo que hiciste, viajar, comprar y quedar con alguien.',
    canDo: [
      'Contar lo que hiciste con el passé composé y el imparfait',
      'Moverte por la ciudad, en el hotel, en la tienda y en el médico',
      'Usar los pronombres le, lui, y, en sin repetir palabras',
      'Hablar de planes y del futuro, y comparar cosas',
    ],
    color: '#2dd4bf',
    units: a2,
  },
  {
    id: 'B1',
    name: 'Intermédiaire',
    nameEs: 'Intermedio',
    description: 'Te defiendes en casi cualquier situación de viaje, trabajo o estudio, y das tu opinión.',
    canDo: [
      'Expresar deseos, consejos e hipótesis con el condicional',
      'Usar el subjuntivo después de il faut que y de los sentimientos',
      'Repetir lo que dijo otra persona',
      'Escribir correos y textos conectados',
    ],
    color: '#4f8dff',
    units: b1,
  },
  {
    id: 'B2',
    name: 'Intermédiaire avancé',
    nameEs: 'Intermedio alto',
    description: 'Hablas con fluidez, argumentas y entiendes la mayor parte de lo que oyes y lees.',
    canDo: [
      'Argumentar a favor y en contra con conectores variados',
      'Expresar causa, consecuencia, finalidad y concesión',
      'Hablar de lo que habría pasado y hacer reproches',
      'Cambiar de registro: familiar, corriente y formal',
    ],
    color: '#9b7bff',
    units: b2,
  },
  {
    id: 'C1',
    name: 'Avancé',
    nameEs: 'Avanzado',
    description: 'Usas el francés con flexibilidad y precisión en contextos sociales, académicos y profesionales.',
    canDo: [
      'Matizar y poner de relieve lo que dices',
      'Dominar la concordancia del participio pasado',
      'Reconocer los tiempos literarios',
      'Resumir y sintetizar textos largos',
    ],
    color: '#ff9f43',
    units: c1,
  },
  {
    id: 'C2',
    name: 'Maîtrise',
    nameEs: 'Maestría',
    description: 'Dominas el francés: entiendes prácticamente todo y matizas como un hablante culto.',
    canDo: [
      'Distinguir matices finos y falsos amigos',
      'Usar expresiones idiomáticas y proverbios',
      'Reconocer las variedades del francés en el mundo',
      'Leer de forma crítica y argumentar con precisión',
    ],
    color: '#ff5fa2',
    units: c2,
  },
];
