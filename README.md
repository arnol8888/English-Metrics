# PolyMetrics

<img src="build/logo.svg" width="96" alt="Logo de PolyMetrics">

Tu maestro de idiomas para Windows (antes English Metrics). En inglés: lecciones, ejercicios, vocabulario, gramática y exámenes de A1 a C2, en una app de escritorio en modo oscuro que funciona sin internet.

## Qué incluye

- **139 temas** del Marco Común Europeo, de A1 a C2 (26 A1 · 27 A2 · 25 B1 · 23 B2 · 20 C1 · 18 C2), con el temario de los libros de las academias: gramática, vocabulario por temas, lenguaje funcional (cafetería, hotel, teléfono, quejas, entrevistas, presentaciones, negociación), pronunciación y escritura (correos, currículum, ensayos, textos académicos).
- **Cada tema tiene** una lección con explicaciones en español, tablas y ejemplos traducidos; una lista de vocabulario con tarjetas; práctica guiada y un **examen final** (aprobado con 70 %).
- **Ejercicios variados**: opción múltiple, completar huecos, ordenar palabras, relacionar parejas y dictado con audio.
- **Blu, tu maestro animado, en el centro de todo**: un slime azul original que te recibe en el inicio, te acompaña al lado de cada ejercicio con consejos, sigue el puntero con la mirada, salta cuando aciertas, se tambalea con el medio punto y celebra tus resultados con confeti. Si le haces clic te da un consejo. Se puede ocultar en Ajustes.
- **Práctica libre**: siéntate a practicar solo vocabulario o solo gramática, del nivel que quieras o de un tema concreto, en rondas de 10, 20 o 30 ejercicios.
- **Sonidos propios**: uno para acertar, otro para fallar y otro para el medio punto, más una pequeña fanfarria al aprobar. Se generan dentro de la app (sin archivos ni internet) y se ajustan o apagan en Ajustes. En los exámenes solo suena un clic neutro para no delatar la respuesta.
- **Modo oscuro y modo claro**, con animaciones suaves en pantallas, tarjetas y botones. Si Windows pide reducir el movimiento, la app lo respeta.
- **Voz natural en inglés incluida**: todas las palabras y frases vienen grabadas dentro de la app, así que se escuchan sin internet y sin instalar paquetes de voz en Windows. Las voces de Windows quedan como opción en Ajustes.
- **Examen de nivel** al final de cada nivel y **prueba de ubicación** para saber por dónde empezar.
- **Progreso guardado en tu equipo**: temas completados, calificaciones, racha de días, XP y palabras repasadas.
- **Temario completo** consultable y buscador de vocabulario de todos los niveles.

## Tecnología

Electron + React + TypeScript (Vite). Electron empaqueta la app como un programa normal de Windows con instalador; React y TypeScript permiten una interfaz moderna y un contenido tipado que se valida con pruebas automáticas.

## Desarrollo

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev        # abre la app en modo desarrollo
npm test           # valida el contenido y la lógica de calificación
npm run typecheck  # revisa los tipos
```

## Crear el instalador de Windows

```bash
npm run dist
```

Genera en la carpeta `release/` un instalador (`PolyMetrics Setup x.y.z.exe`) y una versión portátil (`PolyMetrics-Portable-x.y.z.exe`).

GitHub Actions también construye el instalador en cada pull request y en cada cambio en `main`. Se descarga desde la pestaña **Actions** → la ejecución más reciente → **Artifacts** → `PolyMetrics-Windows`.

## Voz incluida

Las grabaciones se generan al construir la app con [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (licencia Apache-2.0, voz `af_heart`) y se guardan como archivos Ogg Opus en `public/speech/`. Para generarlas en tu equipo hace falta Python 3.11 y `espeak-ng` (solo se usa al generar, no se incluye en la app):

```bash
pip install torch --index-url https://download.pytorch.org/whl/cpu
pip install -r scripts/requirements-speech.txt
npm run speech:texts      # junta todas las frases en .speech/texts.json
npm run speech:generate   # graba las que falten en public/speech/
```

Si una frase nueva no tiene grabación, la app no la lee con una voz en español.

## Estructura

```
electron/          proceso principal de Electron
src/content/       contenido del curso, un archivo por bloque de temas (a1 … c2)
src/pages/         pantallas (inicio, niveles, tema, examen, progreso…)
src/components/    lecciones, ejercicios, tarjetas
src/lib/           calificación, exámenes, estadísticas, voz
src/store/         progreso guardado (zustand)
```

## Agregar o editar temas

Cada nivel está en `src/content/<nivel>/partN.ts`. Un tema necesita lección, vocabulario, al menos 8 ejercicios de práctica y 10 preguntas de examen. Ejecuta `npm test` después de editar: la prueba revisa que no falten huecos, que no haya preguntas repetidas y que cada tema esté completo.

## Pronunciación escrita

Debajo de cada palabra y de cada frase de los subtítulos se ve cómo suena, escrita para hispanohablantes (`I'm fine` → `aim fain`) o en IPA, según se elija en **Ajustes**. Sale del [CMU Pronouncing Dictionary](http://www.speech.cs.cmu.edu/cgi-bin/cmudict) de Carnegie Mellon University (inglés de Estados Unidos, licencia BSD de 2 cláusulas, aviso completo en `THIRD_PARTY_NOTICES.md`). El archivo comprimido `src/data/pron.txt` se genera con:

```bash
node scripts/build-pronunciation.mjs ruta/al/cmudict.js
```
