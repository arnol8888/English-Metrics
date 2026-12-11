import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, Flame, GraduationCap, Target, Trophy } from 'lucide-react';
import { getUnit, LEVELS } from '../content';
import { liveStreak, today, addDays, useProgress } from '../store/progress';
import { levelStats, nextRecommended, overallStats } from '../lib/stats';
import { LevelChip, ProgressBar, Ring } from '../components/ui';

const DAY_NAMES = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Buenos días';
  if (h < 19) return 'Buenas tardes';
  return 'Buenas noches';
}

export default function Dashboard() {
  const s = useProgress();
  const navigate = useNavigate();
  const streak = liveStreak(s.streak);
  const overall = overallStats(s.units);
  const todayXp = s.activity[today()] ?? 0;
  const last = s.lastUnit ? getUnit(s.lastUnit) : undefined;
  const continueUnit = last && !s.units[last.id]?.passedAt ? last : nextRecommended(s.units, s.placement?.level);
  const isNew = s.xp === 0 && !s.placement;

  const week = Array.from({ length: 7 }, (_, k) => {
    const d = addDays(today(), k - 6);
    const [y, m, dd] = d.split('-').map(Number);
    return { d, xp: s.activity[d] ?? 0, name: DAY_NAMES[new Date(y, m - 1, dd).getDay()] };
  });
  const maxXp = Math.max(s.settings.dailyGoal, ...week.map((w) => w.xp));

  return (
    <div className="page fade-in">
      <div className="hero mb">
        <div className="row-between" style={{ alignItems: 'flex-start' }}>
          <div>
            <div className="muted">{greeting()}{s.settings.name ? `, ${s.settings.name}` : ''} 👋</div>
            <h1 style={{ fontSize: 32 }}>
              {isNew ? (
                <>Bienvenido a <span className="grad-text">English Metrics</span></>
              ) : (
                <>Sigamos aprendiendo <span className="grad-text">inglés</span></>
              )}
            </h1>
            <p className="subtitle" style={{ marginBottom: 18, maxWidth: 560 }}>
              {isNew
                ? 'Tu curso completo de inglés, de A1 a C2: lecciones claras, práctica variada y un examen al final de cada tema.'
                : `Llevas ${overall.passed} de ${overall.total} temas aprobados. Cada día cuenta.`}
            </p>
            <div className="row" style={{ flexWrap: 'wrap' }}>
              {continueUnit && (
                <button className="btn btn-primary btn-lg" onClick={() => navigate(`/unit/${continueUnit.id}`)}>
                  {isNew ? 'Empezar con A1' : 'Continuar'} <ArrowRight size={18} />
                </button>
              )}
              {isNew && (
                <button className="btn btn-lg" onClick={() => navigate('/placement')}>
                  <Compass size={18} /> Hacer test de nivel
                </button>
              )}
            </div>
            {continueUnit && !isNew && (
              <div className="small muted" style={{ marginTop: 10 }}>
                Siguiente tema: <strong style={{ color: 'var(--text)' }}>{continueUnit.level} · {continueUnit.titleEs}</strong>
              </div>
            )}
          </div>
          <Ring value={Math.min(1, todayXp / s.settings.dailyGoal)} size={110} stroke={10} label={<div style={{ textAlign: 'center', lineHeight: 1.1 }}><div style={{ fontSize: 22 }}>{todayXp}</div><div className="muted" style={{ fontSize: 11, fontWeight: 500 }}>de {s.settings.dailyGoal} XP</div></div>} />
        </div>
      </div>

      <div className="grid grid-4 mb">
        <StatCard icon={<Flame size={20} />} color="#ff9f43" value={streak} label="Días seguidos" />
        <StatCard icon={<GraduationCap size={20} />} color="#9b7bff" value={s.xp} label="Puntos de experiencia" />
        <StatCard icon={<Trophy size={20} />} color="#3ddc97" value={`${overall.passed}/${overall.total}`} label="Temas aprobados" />
        <StatCard icon={<BookOpen size={20} />} color="#3fb6ff" value={Object.keys(s.cards).length} label="Palabras en repaso" />
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1.5fr 1fr' }}>
        <div className="card">
          <div className="row-between" style={{ marginBottom: 14 }}>
            <h2 style={{ margin: 0 }}>Tu camino A1 → C2</h2>
            <Link to="/levels" className="small muted">Ver todo →</Link>
          </div>
          <div className="stack">
            {LEVELS.map((l) => {
              const st = levelStats(l, s.units);
              return (
                <Link key={l.id} to={`/level/${l.id}`} className="row" style={{ gap: 14 }}>
                  <LevelChip id={l.id} color={l.color} size={38} />
                  <div style={{ flex: 1 }}>
                    <div className="row-between">
                      <span style={{ fontWeight: 600 }}>{l.nameEs}</span>
                      <span className="small muted">{st.passed}/{st.total} temas</span>
                    </div>
                    <ProgressBar value={st.ratio} color={l.color} style={{ marginTop: 6 }} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
        <div className="stack">
          <div className="card">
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
          <div className="card card-hover" onClick={() => navigate(s.placement ? `/level/${s.placement.level}` : '/placement')}>
            <div className="row">
              <div className="stat-icon" style={{ background: 'rgba(63,182,255,0.12)', color: '#3fb6ff', marginBottom: 0 }}>
                <Target size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 600 }}>{s.placement ? `Tu nivel recomendado: ${s.placement.level}` : '¿No sabes tu nivel?'}</div>
                <div className="small muted">{s.placement ? 'Según tu test de nivel' : 'Haz el test de nivel en 10 minutos'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, color, value, label }: { icon: ReactNode; color: string; value: ReactNode; label: string }) {
  return (
    <div className="card stat">
      <div className="stat-icon" style={{ background: `${color}22`, color }}>{icon}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
