import type { Exercise, Level, LevelId, Unit } from './types';
import { units as a1 } from './a1';
import { units as a2 } from './a2';
import { units as b1 } from './b1';
import { units as b2 } from './b2';
import { units as c1 } from './c1';
import { units as c2 } from './c2';
import { FR_LEVELS } from './fr';
import type { LearnLanguage } from '../store/progress';

export const LEVELS: Level[] = [
  {
    id: 'A1',
    name: 'Beginner',
    nameEs: 'Principiante',
    description: 'Tus primeros pasos: presentarte, hablar de tu día a día y entender frases sencillas.',
    canDo: [
      'Presentarte y saludar',
      'Hablar de tu familia, tu trabajo y tu rutina',
      'Pedir comida, preguntar precios y dar datos personales',
      'Contar lo que hiciste ayer con frases simples',
    ],
    color: '#3ddc97',
    units: a1,
  },
  {
    id: 'A2',
    name: 'Elementary',
    nameEs: 'Elemental',
    description: 'Te comunicas en situaciones cotidianas: viajes, compras, planes y experiencias.',
    canDo: [
      'Contar historias en pasado',
      'Moverte por la ciudad, en el hotel, el restaurante y al teléfono',
      'Comparar cosas y personas',
      'Hablar de planes y del futuro',
      'Dar consejos y hablar de obligaciones',
    ],
    color: '#2dd4bf',
    units: a2,
  },
  {
    id: 'B1',
    name: 'Intermediate',
    nameEs: 'Intermedio',
    description: 'Te defiendes en casi cualquier situación de viaje, trabajo o estudio.',
    canDo: [
      'Narrar experiencias y acontecimientos con detalle',
      'Hablar de situaciones hipotéticas',
      'Repetir lo que dijo otra persona',
      'Escribir correos y textos conectados',
      'Dar tu opinión, quejarte y defenderte en una entrevista',
    ],
    color: '#4f8dff',
    units: b1,
  },
  {
    id: 'B2',
    name: 'Upper Intermediate',
    nameEs: 'Intermedio alto',
    description: 'Hablas con fluidez y naturalidad con hablantes nativos y defiendes tus opiniones.',
    canDo: [
      'Expresar arrepentimiento y deseos',
      'Especular sobre el pasado',
      'Usar colocaciones, phrasal verbs y modismos comunes',
      'Escribir textos formales y argumentativos',
    ],
    color: '#9b7bff',
    units: b2,
  },
  {
    id: 'C1',
    name: 'Advanced',
    nameEs: 'Avanzado',
    description: 'Usas el idioma con flexibilidad y precisión en contextos sociales, académicos y profesionales.',
    canDo: [
      'Dar énfasis con inversión y oraciones hendidas',
      'Escribir con estilo académico y matizado',
      'Entender textos largos y exigentes',
      'Expresarte con espontaneidad y precisión',
    ],
    color: '#ff9f43',
    units: c1,
  },
  {
    id: 'C2',
    name: 'Proficiency',
    nameEs: 'Maestría',
    description: 'Dominas el inglés: entiendes prácticamente todo y matizas como un hablante culto.',
    canDo: [
      'Distinguir matices finos de significado',
      'Adaptar el registro y el estilo a cualquier contexto',
      'Usar lenguaje figurado y expresiones idiomáticas',
      'Leer de forma crítica y argumentar con precisión',
    ],
    color: '#ff5fa2',
    units: c2,
  },
];

/** Every English unit. (English-only features, like subtitles, use this list.) */
export const ALL_UNITS: Unit[] = LEVELS.flatMap((l) => l.units);
export const FR_UNITS: Unit[] = FR_LEVELS.flatMap((l) => l.units);
export { FR_LEVELS };

/** The levels of each course. */
export const COURSES: Record<LearnLanguage, Level[]> = { en: LEVELS, fr: FR_LEVELS };
const COURSE_UNITS: Record<LearnLanguage, Unit[]> = { en: ALL_UNITS, fr: FR_UNITS };

export const levelsFor = (lang: LearnLanguage = 'en'): Level[] => COURSES[lang] ?? LEVELS;
export const unitsFor = (lang: LearnLanguage = 'en'): Unit[] => COURSE_UNITS[lang] ?? ALL_UNITS;

/** French units have ids that start with "fr-". */
export const langOfUnit = (u: Unit | string): LearnLanguage => ((typeof u === 'string' ? u : u.id).startsWith('fr-') ? 'fr' : 'en');

/** Where a level's final exam result is stored: "A1" for English, "fr-A1" for French. */
export const levelKey = (lang: LearnLanguage, id: string): string => (lang === 'fr' ? `fr-${id}` : id);

const unitIndex = new Map([...ALL_UNITS, ...FR_UNITS].map((u) => [u.id, u]));

export function getUnit(id: string): Unit | undefined {
  return unitIndex.get(id);
}

export function getLevel(id: string, lang: LearnLanguage = 'en'): Level | undefined {
  return levelsFor(lang).find((l) => l.id === id.toUpperCase());
}

export function levelOfUnit(u: Unit): Level {
  return levelsFor(langOfUnit(u)).find((l) => l.id === u.level)!;
}

export function nextUnit(id: string): Unit | undefined {
  const list = unitsFor(langOfUnit(id));
  const i = list.findIndex((u) => u.id === id);
  return i >= 0 ? list[i + 1] : undefined;
}

export const CATEGORY_LABEL: Record<Unit['category'], string> = {
  grammar: 'Gramática',
  vocabulary: 'Vocabulario',
  skills: 'Habilidades',
};

export const LEVEL_IDS: LevelId[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export function exerciseCount(u: Unit): number {
  return u.practice.length + u.exam.length;
}

export type { Exercise, Level, LevelId, Unit };
