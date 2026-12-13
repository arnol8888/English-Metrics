// Blu speaks English. Every line is short, simple English with a Spanish translation, and is
// recorded at build time with Blu's own voice (scripts/generate_speech.py) into speech/blu-<key>.ogg.
import { speechKey } from './speechKey';

export interface BluLine {
  en: string;
  es: string;
}

export type BluCue =
  | 'hello'
  | 'welcomeBack'
  | 'correct'
  | 'close'
  | 'wrong'
  | 'skip'
  | 'streak'
  | 'hint'
  | 'poke'
  | 'great'
  | 'good'
  | 'retry'
  | 'passed'
  | 'failed'
  | 'pickLanguage'
  | 'frenchSoon';

/** Written for this app. */
export const BLU_LINES: Record<BluCue, BluLine[]> = {
  pickLanguage: [{ en: 'Hi! Which language do you want to learn?', es: '¡Hola! ¿Qué idioma quieres aprender?' }],
  frenchSoon: [{ en: "French is coming soon. I'm getting it ready!", es: 'El francés llega pronto. ¡Lo estoy preparando!' }],
  hello: [{ en: "Hi! I'm Blu. Let's learn English together!", es: '¡Hola! Soy Blu. ¡Aprendamos inglés juntos!' }],
  welcomeBack: [
    { en: 'Welcome back! Ready to practice?', es: '¡Bienvenido de nuevo! ¿Listo para practicar?' },
    { en: "Hi again! Let's keep learning.", es: '¡Hola otra vez! Sigamos aprendiendo.' },
    { en: 'Hello! Nice to see you again.', es: '¡Hola! Qué gusto verte otra vez.' },
  ],
  correct: [
    { en: 'Great job!', es: '¡Muy bien hecho!' },
    { en: 'Excellent!', es: '¡Excelente!' },
    { en: 'Perfect!', es: '¡Perfecto!' },
    { en: 'Well done!', es: '¡Bien hecho!' },
    { en: "That's right!", es: '¡Así es!' },
    { en: 'Awesome!', es: '¡Increíble!' },
    { en: 'Nice work!', es: '¡Buen trabajo!' },
  ],
  close: [
    { en: 'Almost! Check the spelling.', es: '¡Casi! Revisa la ortografía.' },
    { en: 'So close! Look at the letters.', es: '¡Muy cerca! Fíjate en las letras.' },
    { en: 'Nearly there!', es: '¡Ya casi!' },
  ],
  wrong: [
    { en: "Nice try! Let's keep going.", es: '¡Buen intento! Sigamos.' },
    { en: "Don't worry. You'll get it next time.", es: 'No te preocupes. La próxima te sale.' },
    { en: 'Not quite. Look at the answer.', es: 'No exactamente. Mira la respuesta.' },
  ],
  skip: [
    { en: "That's okay. Now you know it.", es: 'Está bien. Ahora ya lo sabes.' },
    { en: "No problem. Let's learn it together.", es: 'No hay problema. Aprendámoslo juntos.' },
  ],
  streak: [
    { en: "You're on fire!", es: '¡Estás que ardes!' },
    { en: 'What a streak! Keep going!', es: '¡Qué racha! ¡Sigue así!' },
    { en: "Wow, you're unstoppable!", es: '¡Wow, nadie te detiene!' },
  ],
  hint: [
    { en: "Here's a little hint.", es: 'Aquí tienes una pequeña pista.' },
    { en: "Need some help? Here's a hint.", es: '¿Necesitas ayuda? Aquí tienes una pista.' },
    { en: 'Let me help you.', es: 'Déjame ayudarte.' },
  ],
  poke: [
    { en: 'You can do it!', es: '¡Tú puedes!' },
    { en: 'Practice makes perfect!', es: '¡La práctica hace al maestro!' },
    { en: 'Learning is fun!', es: '¡Aprender es divertido!' },
    { en: "Keep going, you're doing great!", es: '¡Sigue así, lo haces muy bien!' },
    { en: 'A little better every day!', es: '¡Un poco mejor cada día!' },
  ],
  great: [
    { en: "Amazing work! You're a star!", es: '¡Trabajo increíble! ¡Eres una estrella!' },
    { en: 'Fantastic! You really know this.', es: '¡Fantástico! De verdad dominas esto.' },
  ],
  good: [
    { en: 'Good job! Practice a little more.', es: '¡Buen trabajo! Practica un poco más.' },
    { en: "Well done! You're getting better.", es: '¡Bien hecho! Cada vez lo haces mejor.' },
  ],
  retry: [
    { en: "Don't give up! Let's try again.", es: '¡No te rindas! Intentemos otra vez.' },
    { en: "That's okay. Let's practice together.", es: 'Está bien. Practiquemos juntos.' },
  ],
  passed: [
    { en: 'You passed! Congratulations!', es: '¡Aprobaste! ¡Felicidades!' },
    { en: 'Congratulations! You passed the exam!', es: '¡Felicidades! ¡Aprobaste el examen!' },
  ],
  failed: [
    { en: 'Keep studying. You can do it!', es: 'Sigue estudiando. ¡Tú puedes!' },
    { en: 'Almost there! Review and try again.', es: '¡Ya casi! Repasa y vuelve a intentarlo.' },
  ],
};

/** Every line Blu can say, for the recording script. */
export const BLU_ALL: BluLine[] = Object.values(BLU_LINES).flat();

/**
 * File key for one of Blu's lines. Blu has its own voice, so its files have their own names.
 * The version changes whenever Blu's voice changes, so every line is recorded again.
 */
export const BLU_VOICE_VERSION = 2;
export const bluKey = (en: string) => `blu${BLU_VOICE_VERSION}-${speechKey(en)}`;
