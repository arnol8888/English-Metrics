import { Fragment, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, BookmarkCheck, BookOpenCheck, Brain, ListChecks, MessageSquareText, Play, Search, Shuffle, Trophy, Volume2 } from 'lucide-react';
import { LEVELS, LEVEL_IDS } from '../content';
import type { LevelId } from '../content/types';
import ExerciseRunner from '../components/ExerciseRunner';
import Pron from '../components/Pron';
import { BluStage, TEACHER_NAME } from '../components/Slime';
import { SpeakButton, pct } from '../components/ui';
import { PASS_MARK } from '../lib/exams';
import { buildSubtitleRound } from '../lib/subtitleExercises';
import { extractWords, formatTime, groupWords, uniqueWordCount, type WordInfo } from '../lib/subtitles';
import { speak } from '../lib/speech';
import { sfx } from '../lib/sfx';
import { useProgress } from '../store/progress';
import { useSubtitles } from '../store/subtitles';
import { EpisodeCover, EpisodeSteps, useLearnerLevel } from './SubtitlesPage';

type Tab = 'vocab' | 'practice' | 'quiz' | 'lines';
const TABS: { id: Tab; label: string; icon: typeof ListChecks }[] = [
  { id: 'vocab', label: 'Vocabulario', icon: ListChecks },
  { id: 'practice', label: 'Práctica', icon: BookOpenCheck },
  { id: 'quiz', label: `Examen de ${TEACHER_NAME}`, icon: Trophy },
  { id: 'lines', label: 'Diálogos', icon: MessageSquareText },
];

const levelColor = (id: LevelId) => LEVELS.find((l) => l.id === id)?.color ?? 'var(--accent)';
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The example line with the word in bold. */
function Highlight({ line, form }: { line: string; form: string }) {
  const parts = line.split(new RegExp(`(${escapeRe(form)})`, 'i'));
  return (
    <>
      {parts.map((p, i) => (p.toLowerCase() === form.toLowerCase() ? <mark key={i}>{p}</mark> : <Fragment key={i}>{p}</Fragment>))}
    </>
  );
}

function WordRow({ w, saved, onToggle }: { w: WordInfo; saved: boolean; onToggle: () => void }) {
  return (
    <div className={`sub-word${saved ? ' saved' : ''}`}>
      <SpeakButton text={w.word.split('/')[0].trim()} />
      <div className="sub-word-main">
        <div className="sub-word-head">
          <span className="sub-word-en">{w.word}</span>
          {w.level && (
            <span className="sub-level" style={{ '--lv': levelColor(w.level) } as CSSProperties}>
              {w.level}
            </span>
          )}
          {w.count > 1 && <span className="sub-count">×{w.count}</span>}
          <Pron text={w.word} />
        </div>
        {w.es ? <div className="sub-word-es">{w.es}</div> : <div className="sub-word-es muted">No está en el curso: deduce el significado por la frase.</div>}
        <div className="sub-word-ex">
          “<Highlight line={w.example} form={w.form} />”
        </div>
      </div>
      <button className={`icon-btn sub-save${saved ? ' on' : ''}`} title={saved ? 'Quitar de tus tarjetas' : 'Guardar en tus tarjetas de repaso'} onClick={onToggle}>
        {saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
      </button>
    </div>
  );
}

function Section({ title, hint, words, children }: { title: string; hint: string; words: WordInfo[]; children: (w: WordInfo) => ReactNode }) {
  const [all, setAll] = useState(false);
  if (!words.length) return null;
  const shown = all ? words : words.slice(0, 24);
  return (
    <section className="sub-section reveal">
      <div className="sub-section-head">
        <h3>
          {title} <span className="muted">({words.length})</span>
        </h3>
        <span className="muted small">{hint}</span>
      </div>
      <div className="sub-words">{shown.map(children)}</div>
      {words.length > shown.length && (
        <button className="btn btn-ghost btn-sm mt" onClick={() => setAll(true)}>
          Ver las {words.length} palabras
        </button>
      )}
    </section>
  );
}

export default function SubtitleEpisodePage() {
  const { id = '', tab: tabParam } = useParams();
  const navigate = useNavigate();
  const ep = useSubtitles((s) => s.episodes.find((e) => e.id === id));
  const st = useSubtitles();
  const addXp = useProgress((s) => s.addXp);
  const settings = useProgress((s) => s.settings);
  const learner = useLearnerLevel();
  const [level, setLevel] = useState<LevelId>(learner);
  const [seed, setSeed] = useState(0);
  const [q, setQ] = useState('');
  const [voiceMissing, setVoiceMissing] = useState(false);
  const [showPron, setShowPron] = useState(true);
  const pronOff = settings.pronunciation === 'off';
  const tab: Tab = TABS.some((t) => t.id === tabParam) ? (tabParam as Tab) : 'vocab';

  const words = useMemo(() => (ep ? extractWords(ep.lines) : []), [ep?.lines]); // eslint-disable-line react-hooks/exhaustive-deps
  const groups = useMemo(() => groupWords(words, level), [words, level]);
  const unique = useMemo(() => (ep ? uniqueWordCount(ep.lines) : 0), [ep?.lines]); // eslint-disable-line react-hooks/exhaustive-deps
  const exercises = useMemo(
    () =>
      ep && seed
        ? buildSubtitleRound({ lines: ep.lines, words: words.filter((w) => w.level), learner: level, count: tab === 'quiz' ? 8 : 10, seed, exam: tab === 'quiz' })
        : [],
    [ep, seed, tab, words, level],
  );

  const seen = ep?.vocabSeen;
  useEffect(() => {
    if (tab === 'vocab' && ep && !seen) st.markVocabSeen(id);
  }, [tab, id, seen]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!ep) {
    return (
      <div className="page page-narrow">
        <div className="empty">
          Este capítulo ya no está en tu biblioteca. <Link to="/subtitles">Volver a Subtítulos</Link>
        </div>
      </div>
    );
  }

  const go = (t: Tab) => {
    setSeed(0);
    navigate(`/subtitles/${ep.id}/${t}`, { replace: true });
  };

  const isSaved = (w: WordInfo) => !!ep.saved[w.key];
  const toggle = (w: WordInfo) => {
    sfx('tap');
    st.toggleSaved(ep.id, w.key, { word: w.word, es: w.es ?? '', ex: w.example });
  };
  const row = (w: WordInfo) => <WordRow key={w.key} w={w} saved={isSaved(w)} onToggle={() => toggle(w)} />;
  const unsavedMine = groups.mine.filter((w) => !isSaved(w));
  const savedCount = Object.keys(ep.saved).length;
  const start = () => {
    sfx('whoosh');
    setSeed(Date.now());
  };

  // A round of practice or Blu's quiz is running.
  if (seed && exercises.length && (tab === 'practice' || tab === 'quiz')) {
    const exam = tab === 'quiz';
    return (
      <div className="page page-narrow">
        <ExerciseRunner
          key={seed}
          exercises={exercises}
          mode={exam ? 'exam' : 'practice'}
          title={`${ep.title} · ${exam ? `Examen de ${TEACHER_NAME}` : 'Práctica'}`}
          onExit={() => setSeed(0)}
          onFinish={(r) => {
            if (exam) {
              if (st.recordQuiz(ep.id, r.score, r.score >= PASS_MARK)) addXp(30);
            } else {
              st.recordPractice(ep.id, r.score);
              addXp(Math.round(r.correct * 2));
            }
          }}
          resultActions={
            <>
              <button className="btn btn-primary" onClick={start}>
                <Shuffle size={16} /> Otra ronda
              </button>
              <button className="btn" onClick={() => setSeed(0)}>
                Volver al capítulo
              </button>
            </>
          }
        />
      </div>
    );
  }

  const term = q.trim().toLowerCase();
  const shownLines = term ? ep.lines.filter((l) => l.text.toLowerCase().includes(term)) : ep.lines;
  const sayLine = async (text: string) => {
    const r = await speak(text, { voiceURI: settings.voiceURI, rate: settings.rate, notify: false });
    setVoiceMissing(r === 'no-voice');
  };

  return (
    <div className="page subs-page">
      <button className="link-back" onClick={() => navigate('/subtitles')}>
        <ArrowLeft size={16} /> Subtítulos
      </button>

      <div className="card glass ep-hero rise">
        <EpisodeCover title={ep.title} size="lg" />
        <div className="ep-hero-main">
          <h1>{ep.title}</h1>
          <div className="ep-hero-stats">
            <span>
              <b>{ep.lines.length}</b> frases
            </span>
            <span>
              <b>{unique}</b> palabras distintas
            </span>
            <span>
              <b>{groups.mine.length}</b> de tu nivel
            </span>
            <span>
              <b>{savedCount}</b> en tus tarjetas
            </span>
          </div>
          <EpisodeSteps ep={ep} />
        </div>
      </div>

      <div className="tabs ep-tabs">
        {TABS.map(({ id: t, label, icon: Icon }) => (
          <button key={t} className={`tab${tab === t ? ' active' : ''}`} onClick={() => go(t)}>
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>

      {tab === 'vocab' && (
        <div className="fade-in">
          <div className="card sub-toolbar">
            <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
              <span className="setup-label">Tu nivel</span>
              <div className="chips">
                {LEVEL_IDS.map((l) => (
                  <button key={l} className={`chip${level === l ? ' on' : ''}`} style={{ '--chip': levelColor(l) } as CSSProperties} onClick={() => setLevel(l)}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
              <button
                className="btn btn-primary"
                disabled={!unsavedMine.length}
                onClick={() => {
                  sfx('correct');
                  st.saveMany(
                    ep.id,
                    unsavedMine.map((w) => ({ key: w.key, word: w.word, es: w.es ?? '', ex: w.example })),
                  );
                }}
              >
                <Bookmark size={16} /> {unsavedMine.length ? `Guardar las ${unsavedMine.length} de tu nivel` : 'Ya guardaste las de tu nivel'}
              </button>
              <Link to="/vocab" className={`btn${savedCount ? '' : ' disabled'}`}>
                <Brain size={16} /> Repasar en Vocabulario
              </Link>
            </div>
          </div>

          <Section title={`De tu nivel (${level}${LEVEL_IDS[LEVEL_IDS.indexOf(level) + 1] ? ` y ${LEVEL_IDS[LEVEL_IDS.indexOf(level) + 1]}` : ''})`} hint="Las que más te conviene aprender de este capítulo." words={groups.mine}>
            {row}
          </Section>
          <Section title="Más avanzadas" hint="Para cuando quieras un reto." words={groups.harder}>
            {row}
          </Section>
          <Section title="Otras palabras que se repiten" hint="No están en el curso. Fíjate en la frase para entenderlas." words={groups.other}>
            {row}
          </Section>
          <Section title="Ya deberías conocerlas" hint="Palabras de niveles anteriores, para repasar." words={groups.easier}>
            {row}
          </Section>
          {!words.length && <div className="empty">No encontré palabras en inglés en este archivo.</div>}
        </div>
      )}

      {(tab === 'practice' || tab === 'quiz') && (
        <div className="card glass ep-start rise">
          <BluStage mood={tab === 'quiz' ? 'think' : 'happy'} size={140} className="practice-stage">
            <div className="teacher-hello">{tab === 'quiz' ? '¿Listo para mi examen?' : 'Practica con el capítulo'}</div>
            {tab === 'quiz'
              ? `Son 8 preguntas con frases de ${ep.title}. Necesitas ${pct(PASS_MARK)} para aprobar.`
              : 'Te pongo 10 ejercicios con frases reales: completar, ordenar y adivinar qué significan las palabras.'}
          </BluStage>
          {seed > 0 && !exercises.length && <div className="tip">Este capítulo tiene muy pocas frases útiles para hacer ejercicios.</div>}
          <div className="row" style={{ justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn btn-primary btn-lg" onClick={start} autoFocus>
              <Play size={18} /> {tab === 'quiz' ? 'Empezar el examen' : `Empezar con ${TEACHER_NAME}`}
            </button>
          </div>
          <div className="muted small" style={{ textAlign: 'center' }}>
            {tab === 'quiz'
              ? ep.quizPassed
                ? `Ya lo aprobaste. Tu mejor resultado: ${pct(ep.quizBest)}.`
                : ep.quizBest
                  ? `Tu mejor resultado hasta ahora: ${pct(ep.quizBest)}.`
                  : 'Al aprobarlo ganas 30 puntos.'
              : ep.practiceBest
                ? `Tu mejor resultado: ${pct(ep.practiceBest)}. Las preguntas cambian en cada ronda.`
                : 'Las preguntas cambian en cada ronda.'}
          </div>
        </div>
      )}

      {tab === 'lines' && (
        <div className="fade-in">
          <div className="row-between mb" style={{ flexWrap: 'wrap' }}>
            <div className="search" style={{ maxWidth: 420, flex: 1, marginBottom: 0 }}>
              <Search size={16} />
              <input placeholder="Buscar una palabra en los diálogos…" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            {!pronOff && (
              <label className="row small" style={{ gap: 8, cursor: 'pointer' }}>
                <span className="muted">Ver cómo suena cada frase</span>
                <button className={`switch${showPron ? ' on' : ''}`} role="switch" aria-checked={showPron} onClick={() => setShowPron((v) => !v)} />
              </label>
            )}
          </div>
          {voiceMissing && <div className="tip mb">Para escuchar estas frases necesitas una voz en inglés de Windows. Las palabras del curso sí tienen audio propio.</div>}
          <div className="sub-lines">
            {shownLines.slice(0, 1500).map((l, i) => (
              <div key={i} className="sub-line">
                <span className="sub-time">{formatTime(l.t)}</span>
                <span className="sub-text">
                  {term ? <Highlight line={l.text} form={q.trim()} /> : l.text}
                  {showPron && !pronOff && <Pron text={l.text} className="pron-line" />}
                </span>
                <button className="icon-btn" title="Escuchar con la voz de Windows" onClick={() => sayLine(l.text)}>
                  <Volume2 size={15} />
                </button>
              </div>
            ))}
            {!shownLines.length && <div className="empty">Ninguna frase tiene “{q}”.</div>}
          </div>
        </div>
      )}
    </div>
  );
}
