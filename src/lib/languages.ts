import type { LearnLanguage } from '../store/progress';

export interface LanguageInfo {
  id: LearnLanguage;
  /** Name in Spanish, as the app is in Spanish. */
  name: string;
  /** Name in the language itself. */
  native: string;
  /** Whether the course has lessons yet. */
  ready: boolean;
  blurb: string;
  teacher: string;
}

export const LANGUAGES: LanguageInfo[] = [
  {
    id: 'en',
    name: 'Inglés',
    native: 'English',
    ready: true,
    blurb: 'De A1 a C2, con todos los temas de los libros de las academias.',
    teacher: 'Tu maestro de inglés',
  },
  {
    id: 'fr',
    name: 'Francés',
    native: 'Français',
    ready: true,
    blurb: 'Por niveles, de A1 a C2, con voz francesa y pronunciación escrita.',
    teacher: 'Tu maestro de francés',
  },
];

export const languageInfo = (id: LearnLanguage | undefined): LanguageInfo =>
  LANGUAGES.find((l) => l.id === id) ?? LANGUAGES[0];
