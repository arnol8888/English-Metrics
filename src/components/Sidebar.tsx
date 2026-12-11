import { useMemo, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { BarChart3, BookOpen, Compass, Flame, GraduationCap, Home, Layers, ListTree, Search, Settings } from 'lucide-react';
import { ALL_UNITS } from '../content';
import { liveStreak, useProgress } from '../store/progress';

const links = [
  { to: '/', label: 'Inicio', icon: Home, end: true },
  { to: '/levels', label: 'Niveles y temas', icon: Layers },
  { to: '/vocab', label: 'Vocabulario', icon: BookOpen },
  { to: '/placement', label: 'Test de nivel', icon: Compass },
  { to: '/progress', label: 'Mi progreso', icon: BarChart3 },
  { to: '/syllabus', label: 'Temario completo', icon: ListTree },
];

function normalizeSearch(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

export default function Sidebar() {
  const xp = useProgress((s) => s.xp);
  const streak = useProgress((s) => liveStreak(s.streak));
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  const results = useMemo(() => {
    const t = normalizeSearch(q.trim());
    if (t.length < 2) return [];
    return ALL_UNITS.filter((u) =>
      normalizeSearch(`${u.level} ${u.title} ${u.titleEs} ${u.summary}`).includes(t),
    ).slice(0, 12);
  }, [q]);

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-logo">EM</div>
        <div>
          <div className="brand-name">English Metrics</div>
          <div className="brand-sub">Tu maestro de inglés</div>
        </div>
      </div>

      <div className="search">
        <Search size={16} />
        <input
          placeholder="Buscar tema…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && results[0]) {
              navigate(`/unit/${results[0].id}`);
              setQ('');
            }
            if (e.key === 'Escape') setQ('');
          }}
        />
        {results.length > 0 && (
          <div className="search-results">
            {results.map((u) => (
              <a
                key={u.id}
                href={`#/unit/${u.id}`}
                onClick={() => setQ('')}
              >
                <span className="badge" style={{ marginRight: 8 }}>{u.level}</span>
                {u.titleEs}
              </a>
            ))}
          </div>
        )}
      </div>

      {links.map(({ to, label, icon: Icon, end }) => (
        <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <Icon size={18} />
          {label}
        </NavLink>
      ))}
      <NavLink to="/settings" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
        <Settings size={18} />
        Ajustes
      </NavLink>

      <div className="sidebar-footer">
        <div className="row-between">
          <div className="row" style={{ gap: 8 }}>
            <Flame size={18} color="#ff9f43" />
            <strong>{streak}</strong>
            <span className="muted small">{streak === 1 ? 'día' : 'días'}</span>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <GraduationCap size={18} color="#a995ff" />
            <strong>{xp}</strong>
            <span className="muted small">XP</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
