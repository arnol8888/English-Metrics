import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Brain, Search } from 'lucide-react';
import { LEVEL_IDS } from '../content';
import { useCourse } from '../lib/course';
import Flashcards, { type Card } from '../components/Flashcards';
import Pron from '../components/Pron';
import { SpeakButton } from '../components/ui';
import { cardKey, today, unitStatus, useProgress } from '../store/progress';
import { subCardKey, useSubtitles } from '../store/subtitles';

function norm(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

export default function VocabPage() {
  const cards = useProgress((s) => s.cards);
  const units = useProgress((s) => s.units);
  const [tab, setTab] = useState<'review' | 'dict'>('review');
  const [session, setSession] = useState<Card[] | null>(null);
  const [q, setQ] = useState('');
  const [lv, setLv] = useState<string>('all');
  const course = useCourse();

  const all = useMemo(
    () =>
      course.units.flatMap((u) =>
        (u.vocab ?? []).map((v) => ({ key: cardKey(u.id, v.en), en: v.en, es: v.es, ex: v.ex, tag: `${u.level} · ${u.titleEs}`, level: u.level, unitId: u.id })),
      ),
    [course],
  );

  // Words the learner saved from their own subtitles go into the same review boxes.
  const allEpisodes = useSubtitles((s) => s.episodes);
  const episodes = course.lang === 'en' ? allEpisodes : [];
  const fromSubs = useMemo(
    () =>
      episodes.flatMap((e) =>
        Object.entries(e.saved).map(([k, w]) => ({ key: subCardKey(e.id, k), en: w.word, es: w.es || 'Mira la frase del capítulo', ex: w.ex, tag: e.title })),
      ),
    [episodes],
  );

  const d = today();
  const due = [...all, ...fromSubs].filter((c) => cards[c.key] && cards[c.key].due <= d);
  const freshSubs = fromSubs.filter((c) => !cards[c.key]);
  const fresh = [...freshSubs, ...all.filter((c) => !cards[c.key] && unitStatus(units[c.unitId]) !== 'new')];
  const learned = all.filter((c) => (cards[c.key]?.box ?? 0) >= 3).length;

  const filtered = useMemo(() => {
    const t = norm(q.trim());
    return all.filter((c) => (lv === 'all' || c.level === lv) && (!t || norm(`${c.en} ${c.es}`).includes(t))).slice(0, 300);
  }, [all, q, lv]);

  if (session) {
    return (
      <div className="page fade-in">
        <button className="btn btn-ghost btn-sm mb" onClick={() => setSession(null)}>← Volver</button>
        <Flashcards cards={session} onDone={() => setSession(null)} />
      </div>
    );
  }

  return (
    <div className="page fade-in">
      <h1>Vocabulario</h1>
      <p className="subtitle">{all.length} palabras y expresiones en todo el curso. Repasa con tarjetas: las que sabes vuelven en unos días, las que no, vuelven hoy.</p>
      <div className="tabs">
        <button className={`tab${tab === 'review' ? ' active' : ''}`} onClick={() => setTab('review')}>Repaso</button>
        <button className={`tab${tab === 'dict' ? ' active' : ''}`} onClick={() => setTab('dict')}>Diccionario</button>
      </div>

      {tab === 'review' ? (
        <div className="grid grid-3">
          <div className="card stat">
            <div className="stat-value">{due.length}</div>
            <div className="stat-label">Para repasar hoy</div>
            <button className="btn btn-primary mt" disabled={!due.length} onClick={() => setSession(due.slice(0, 30))}>
              <Brain size={16} /> Repasar
            </button>
          </div>
          <div className="card stat">
            <div className="stat-value">{fresh.length}</div>
            <div className="stat-label">{freshSubs.length ? `Nuevas de tus temas y ${freshSubs.length} de tus subtítulos` : 'Nuevas de los temas que empezaste'}</div>
            <button className="btn mt" disabled={!fresh.length} onClick={() => setSession(fresh.slice(0, 20))}>
              Aprender 20 nuevas
            </button>
          </div>
          <div className="card stat">
            <div className="stat-value">{learned}</div>
            <div className="stat-label">Palabras bien aprendidas</div>
            <Link to="/levels" className="btn btn-ghost mt">Abrir un tema</Link>
          </div>
        </div>
      ) : (
        <>
          <div className="row mb">
            <div className="search" style={{ flex: 1, marginBottom: 0 }}>
              <Search size={16} />
              <input placeholder={`Buscar en ${course.langName} o español…`} value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <select className="select" value={lv} onChange={(e) => setLv(e.target.value)}>
              <option value="all">Todos los niveles</option>
              {LEVEL_IDS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div className="vocab-grid">
            {filtered.map((c) => (
              <div key={c.key} className="vocab-item">
                <SpeakButton text={c.en} />
                <div>
                  <div className="vocab-en">{c.en}</div>
                  <Pron text={c.en} />
                  <div className="vocab-es">{c.es}</div>
                  {c.ex && <div className="vocab-ex">{c.ex}</div>}
                  <Link to={`/unit/${c.unitId}/vocab`} className="small muted">{c.tag}</Link>
                </div>
              </div>
            ))}
          </div>
          {!filtered.length && <div className="empty">Sin resultados.</div>}
        </>
      )}
    </div>
  );
}
