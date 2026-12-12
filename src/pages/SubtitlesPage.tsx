import { useEffect, useMemo, useRef, useState, type CSSProperties, type DragEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, BookOpenCheck, Check, CheckCircle2, Clapperboard, FileText, ListChecks, Trash2, Trophy, Upload } from 'lucide-react';
import { getUnit } from '../content';
import type { LevelId } from '../content/types';
import { BluStage } from '../components/Slime';
import { ProgressBar, pct } from '../components/ui';
import { extractWords, groupWords, looksEnglish, parseSubtitles, titleFromFile, type SubLine } from '../lib/subtitles';
import { hashString } from '../lib/random';
import { sfx } from '../lib/sfx';
import { useProgress } from '../store/progress';
import { episodeProgress, onStorageFull, useSubtitles, type Episode } from '../store/subtitles';

const MAX_BYTES = 3 * 1024 * 1024;
const MAX_LINES = 6000;

/** The level the subtitle tools aim at: the placement test, else the last topic studied, else A1. */
export function useLearnerLevel(): LevelId {
  return useProgress((s) => s.placement?.level ?? (s.lastUnit ? getUnit(s.lastUnit)?.level : undefined) ?? 'A1');
}

/** Reads a subtitle file in whatever encoding it came in (UTF-8, UTF-16 or the old Windows one). */
async function readText(file: File): Promise<string> {
  const buf = new Uint8Array(await file.arrayBuffer());
  if (buf[0] === 0xff && buf[1] === 0xfe) return new TextDecoder('utf-16le').decode(buf);
  if (buf[0] === 0xfe && buf[1] === 0xff) return new TextDecoder('utf-16be').decode(buf);
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(buf);
  } catch {
    return new TextDecoder('windows-1252').decode(buf);
  }
}

type Notice = { kind: 'ok' | 'warn' | 'error'; text: string; id?: string };

/** A color for an episode cover, the same every time for the same title. */
export const coverHue = (title: string) => hashString(title.replace(/\s*S\d+E\d+.*$/i, '').toLowerCase()) % 360;

export function EpisodeCover({ title, size = 'md' }: { title: string; size?: 'md' | 'lg' }) {
  const code = title.match(/S\d+E\d+/i)?.[0];
  return (
    <div className={`ep-cover ep-cover-${size}`} style={{ '--hue': coverHue(title) } as CSSProperties}>
      <Clapperboard size={size === 'lg' ? 30 : 22} />
      {code && <span className="ep-code">{code}</span>}
    </div>
  );
}

export function EpisodeSteps({ ep }: { ep: Episode }) {
  return (
    <div className="ep-steps">
      <span className={`ep-step${ep.vocabSeen ? ' done' : ''}`} title="Vocabulario">
        {ep.vocabSeen ? <Check size={13} /> : <ListChecks size={13} />} Palabras
      </span>
      <span className={`ep-step${ep.practiceBest >= 0.8 ? ' done' : ''}`} title="Mejor resultado en la práctica">
        {ep.practiceBest >= 0.8 ? <Check size={13} /> : <BookOpenCheck size={13} />} Práctica{ep.practiceBest > 0 ? ` ${pct(ep.practiceBest)}` : ''}
      </span>
      <span className={`ep-step${ep.quizPassed ? ' done' : ''}`} title="Examen de Blu">
        {ep.quizPassed ? <Check size={13} /> : <Trophy size={13} />} Examen{ep.quizBest > 0 && !ep.quizPassed ? ` ${pct(ep.quizBest)}` : ''}
      </span>
    </div>
  );
}

/** Subtitles: the learner brings .srt / .vtt files of the series they like and Blu turns each episode into a class. */
export default function SubtitlesPage() {
  const navigate = useNavigate();
  const episodes = useSubtitles((s) => s.episodes);
  const add = useSubtitles((s) => s.add);
  const remove = useSubtitles((s) => s.remove);
  const level = useLearnerLevel();
  const input = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [confirm, setConfirm] = useState<string | null>(null);
  const [full, setFull] = useState(false);
  useEffect(() => onStorageFull(setFull), []);

  // Words of the learner's level in each episode, for the cards.
  const mineCount = useMemo(() => {
    const m: Record<string, number> = {};
    for (const e of episodes) m[e.id] = groupWords(extractWords(e.lines), level).mine.length;
    return m;
  }, [episodes, level]);

  const importFiles = async (files: FileList | File[]) => {
    const list = [...files];
    if (!list.length) return;
    setBusy(true);
    const out: Notice[] = [];
    let lastId = '';
    for (const f of list) {
      if (!/\.(srt|vtt)$/i.test(f.name)) {
        out.push({ kind: 'error', text: `${f.name}: solo puedo leer archivos .srt o .vtt.` });
        continue;
      }
      if (f.size > MAX_BYTES) {
        out.push({ kind: 'error', text: `${f.name}: el archivo es demasiado grande para un capítulo.` });
        continue;
      }
      let lines: SubLine[] = [];
      try {
        lines = parseSubtitles(await readText(f));
      } catch {
        lines = [];
      }
      if (lines.length < 5) {
        out.push({ kind: 'error', text: `${f.name}: no encontré diálogos dentro. ¿Seguro que es un archivo de subtítulos?` });
        continue;
      }
      const title = titleFromFile(f.name);
      if (episodes.some((e) => e.fileName === f.name && e.lines.length === lines.length)) {
        out.push({ kind: 'warn', text: `${title} ya estaba en tu biblioteca.` });
        continue;
      }
      lastId = add({ title, fileName: f.name, lines: lines.slice(0, MAX_LINES) });
      out.push(
        looksEnglish(lines)
          ? { kind: 'ok', text: `${title}: ${lines.length} frases listas para estudiar.`, id: lastId }
          : { kind: 'warn', text: `${title} no parece estar en inglés. Lo guardé, pero el vocabulario saldrá casi vacío.`, id: lastId },
      );
    }
    setNotices(out);
    setBusy(false);
    sfx(out.some((n) => n.kind === 'ok') ? 'correct' : 'tap');
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
    importFiles(e.dataTransfer.files);
  };

  return (
    <div className="page subs-page">
      <div className="subs-hero">
        <BluStage mood="happy" size={130} className="subs-stage">
          <div className="teacher-hello">Aprende con tus series</div>
          Trae los subtítulos en inglés de un capítulo y lo convierto en una clase: palabras de tu nivel, ejercicios con frases reales y un examen al final.
        </BluStage>

        <label
          className={`subs-drop${drag ? ' over' : ''}${busy ? ' busy' : ''}`}
          onDragOver={(e) => (e.preventDefault(), setDrag(true))}
          onDragLeave={() => setDrag(false)}
          onDrop={onDrop}
        >
          <input
            ref={input}
            type="file"
            accept=".srt,.vtt"
            multiple
            hidden
            onChange={(e) => {
              if (e.target.files) importFiles(e.target.files);
              e.target.value = '';
            }}
          />
          <span className="subs-drop-icon">
            <Upload size={26} />
          </span>
          <strong>Arrastra aquí tus archivos .srt o .vtt</strong>
          <span className="muted small">o haz clic para elegirlos en tu computadora. Puedes traer varios capítulos a la vez.</span>
          <span className="subs-drop-note">Los archivos se quedan solo en este equipo. La app no descarga nada de internet.</span>
        </label>
      </div>

      {(notices.length > 0 || full) && (
        <div className="subs-notices">
          {full && (
            <div className="subs-notice error">
              <AlertTriangle size={16} /> Ya no hay espacio para guardar más capítulos. Elimina alguno que ya terminaste.
            </div>
          )}
          {notices.map((n, i) => (
            <div key={i} className={`subs-notice ${n.kind}`}>
              {n.kind === 'ok' ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
              <span>{n.text}</span>
              {n.id && (
                <button className="btn btn-sm" onClick={() => navigate(`/subtitles/${n.id}`)}>
                  Abrir
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="row-between subs-head">
        <h2>Tu biblioteca</h2>
        {episodes.length > 0 && (
          <span className="muted small">
            {episodes.length} {episodes.length === 1 ? 'capítulo' : 'capítulos'} · palabras elegidas para nivel {level}
          </span>
        )}
      </div>

      {episodes.length ? (
        <div className="grid grid-3 stagger subs-grid">
          {episodes.map((e) => (
            <div key={e.id} className="card card-hover ep-card" onClick={() => navigate(`/subtitles/${e.id}`)}>
              <div className="ep-card-top">
                <EpisodeCover title={e.title} />
                <div style={{ minWidth: 0 }}>
                  <div className="ep-title">{e.title}</div>
                  <div className="muted small">
                    {e.lines.length} frases · {mineCount[e.id] ?? 0} palabras de tu nivel
                  </div>
                </div>
              </div>
              <ProgressBar value={episodeProgress(e)} />
              <EpisodeSteps ep={e} />
              <div className="ep-card-foot" onClick={(ev) => ev.stopPropagation()}>
                <span className="muted small">{Object.keys(e.saved).length} guardadas en tus tarjetas</span>
                {confirm === e.id ? (
                  <span className="row" style={{ gap: 6 }}>
                    <button className="btn btn-sm btn-danger" onClick={() => (remove(e.id), setConfirm(null))}>
                      Eliminar
                    </button>
                    <button className="btn btn-sm btn-ghost" onClick={() => setConfirm(null)}>
                      No
                    </button>
                  </span>
                ) : (
                  <button className="icon-btn" title="Eliminar de la biblioteca" onClick={() => setConfirm(e.id)}>
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-3 stagger subs-how">
          {[
            { icon: FileText, t: '1. Consigue los subtítulos', d: 'Busca los subtítulos en inglés del capítulo que vas a ver y guárdalos en tu computadora.' },
            { icon: Upload, t: '2. Tráelos aquí', d: 'Arrástralos a este recuadro. Blu saca las palabras que te sirven según tu nivel.' },
            { icon: Trophy, t: '3. Estudia y ve el capítulo', d: 'Practica con frases reales, guarda palabras en tus tarjetas y pasa el examen de Blu.' },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="card subs-how-card">
              <span className="stat-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent-text)' }}>
                <Icon size={20} />
              </span>
              <strong>{t}</strong>
              <span className="muted small">{d}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

