import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Flame, GraduationCap, Target } from 'lucide-react';
import { getUnit } from '../content';
import { useCourse } from '../lib/course';
import { levelStats, overallStats } from '../lib/stats';
import { PASS_MARK } from '../lib/exams';
import { addDays, liveStreak, today, useProgress } from '../store/progress';
import { CountUp, LevelChip, ProgressBar, Ring, pct } from '../components/ui';

const DAY_NAMES = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];

function StatCard({ icon, color, value, label }: { icon: ReactNode; color: string; value: ReactNode; label: string }) {
  return (
    <div className="card stat">
      <div className="stat-icon" style={{ background: `${color}22`, color }}>{icon}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function ProgressPage() {
  const s = useProgress();
  const course = useCourse();
  const LEVELS = course.levels;
  const overall = overallStats(s.units, course.lang);
  // Only this course's exams: French refs start with "fr-"
  const inCourse = (ref: string) => (ref.startsWith('fr-') ? 'fr' : 'en') === course.lang;
  const history = [...s.history].reverse().filter((h) => inCourse(h.ref)).slice(0, 25);
  const exams = course.units.map((u) => s.units[u.id]).filter((u) => u && u.examAttempts > 0);
  const avg = exams.length ? exams.reduce((n, u) => n + u.examBest, 0) / exams.length : 0;
  const todayXp = s.activity[today()] ?? 0;
  const week = Array.from({ length: 7 }, (_, k) => {
    const d = addDays(today(), k - 6);
    const [y, m, dd] = d.split('-').map(Number);
    return { d, xp: s.activity[d] ?? 0, name: DAY_NAMES[new Date(y, m - 1, dd).getDay()] };
  });
  const maxXp = Math.max(s.settings.dailyGoal, ...week.map((w) => w.xp));

  return (
    <div className="page fade-in">
      <h1>Mi progreso</h1>
      <p className="subtitle">Tus números, tu racha y tus exámenes. Todo se guarda en este equipo.</p>

      <div className="grid grid-4 mb">
        <StatCard icon={<Target size={20} />} color="#7c5cff" value={<><CountUp value={todayXp} />/{s.settings.dailyGoal}</>} label="XP de hoy (meta diaria)" />
        <StatCard icon={<Flame size={20} />} color="#ff9f43" value={<CountUp value={liveStreak(s.streak)} />} label="Días seguidos" />
        <StatCard icon={<GraduationCap size={20} />} color="#9b7bff" value={<CountUp value={s.xp} />} label="Puntos de experiencia" />
        <StatCard icon={<BookOpen size={20} />} color="#3fb6ff" value={<CountUp value={Object.keys(s.cards).length} />} label="Palabras en repaso" />
      </div>

      <div className="card mb">
        <h2>Esta semana</h2>
        <div className="activity-bars">
          {week.map((w) => (
            <div key={w.d} className="activity-bar" title={`${w.xp} XP`}>
              <div style={{ height: `${(w.xp / maxXp) * 80}%`, opacity: w.xp ? 1 : 0.25 }} />
              <span>{w.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-3 mb">
        <div className="card row">
          <Ring value={overall.ratio} size={80} />
          <div>
            <div className="stat-value">{overall.passed}/{overall.total}</div>
            <div className="stat-label">Temas aprobados</div>
          </div>
        </div>
        <div className="card row">
          <Ring value={avg} size={80} color="#3ddc97" />
          <div>
            <div className="stat-value">{exams.length}</div>
            <div className="stat-label">Exámenes hechos · nota media</div>
          </div>
        </div>
        <div className="card row">
          <Ring value={Math.min(1, s.xp / 5000)} size={80} color="#ff9f43" label={<span style={{ fontSize: 14 }}>{s.xp}</span>} />
          <div>
            <div className="stat-value">{s.xp} XP</div>
            <div className="stat-label">Experiencia total</div>
          </div>
        </div>
      </div>

      <div className="card mb">
        <h2>Por nivel</h2>
        <table className="table">
          <thead>
            <tr><th>Nivel</th><th>Temas aprobados</th><th style={{ width: '35%' }}>Avance</th><th>Examen final</th></tr>
          </thead>
          <tbody>
            {LEVELS.map((l) => {
              const st = levelStats(l, s.units);
              const ex = s.levelExams[course.key(l.id)];
              return (
                <tr key={l.id}>
                  <td><Link to={`/level/${l.id}`} className="row" style={{ gap: 10 }}><LevelChip id={l.id} color={l.color} size={30} /> {l.nameEs}</Link></td>
                  <td>{st.passed} / {st.total}</td>
                  <td><ProgressBar value={st.ratio} color={l.color} /></td>
                  <td>{ex ? `${pct(ex.best)} ${ex.best >= PASS_MARK ? '✅' : ''}` : '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2>Últimos exámenes</h2>
        {!history.length && <div className="empty">Aún no has hecho ningún examen.</div>}
        <div className="stack" style={{ gap: 8 }}>
          {history.map((h, i) => {
            const ref = h.ref.replace(/^fr-/, '');
            const name =
              h.kind === 'unit'
                ? `${getUnit(h.ref)?.level ?? ''} · ${getUnit(h.ref)?.titleEs ?? h.ref}`
                : h.kind === 'level'
                  ? `Examen final ${ref} · ${course.getLevel(ref)?.nameEs ?? ''}`
                  : `Test de nivel → ${ref}`;
            return (
              <div key={i} className="row-between" style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                <span>{name}</span>
                <span className="row" style={{ gap: 12 }}>
                  <span className="small muted">{new Date(h.date).toLocaleDateString('es')}</span>
                  {h.kind !== 'placement' && (
                    <span className={`badge ${h.score >= PASS_MARK ? 'badge-success' : 'badge-warning'}`}>{pct(h.score)}</span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
