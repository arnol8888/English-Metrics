import { Link } from 'react-router-dom';
import { getLevel, getUnit, LEVELS } from '../content';
import { levelStats, overallStats } from '../lib/stats';
import { PASS_MARK } from '../lib/exams';
import { useProgress } from '../store/progress';
import { LevelChip, ProgressBar, Ring, pct } from '../components/ui';

export default function ProgressPage() {
  const s = useProgress();
  const overall = overallStats(s.units);
  const history = [...s.history].reverse().slice(0, 25);
  const exams = Object.values(s.units).filter((u) => u.examAttempts > 0);
  const avg = exams.length ? exams.reduce((n, u) => n + u.examBest, 0) / exams.length : 0;

  return (
    <div className="page fade-in">
      <h1>Mi progreso</h1>
      <p className="subtitle">Todo se guarda en este equipo.</p>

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
              const ex = s.levelExams[l.id];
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
            const name =
              h.kind === 'unit'
                ? `${getUnit(h.ref)?.level ?? ''} · ${getUnit(h.ref)?.titleEs ?? h.ref}`
                : h.kind === 'level'
                  ? `Examen final ${h.ref} · ${getLevel(h.ref)?.nameEs ?? ''}`
                  : `Test de nivel → ${h.ref}`;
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
