import { useEffect, useMemo, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { BarChart3, BookOpen, Captions, Compass, Dumbbell, Flame, GraduationCap, Home, Layers, Moon, Search, Settings, Sun } from 'lucide-react';
import { ALL_UNITS } from '../content';
import { liveStreak, today, useProgress } from '../store/progress';
import { Slime } from './Slime';
import { CountUp, ProgressBar } from './ui';

type NavItem = { to: string; label: string; icon: typeof Home; end?: boolean };

const groups: { title: string; links: NavItem[] }[] = [
  { title: '', links: [{ to: '/', label: 'Inicio', icon: Home, end: true }] },
  {
    title: 'Aprender',
    links: [
      { to: '/levels', label: 'Niveles y temas', icon: Layers },
      { to: '/practice', label: 'Práctica libre', icon: Dumbbell },
      { to: '/vocab', label: 'Vocabulario', icon: BookOpen },
      { to: '/subtitles', label: 'Subtítulos', icon: Captions },
    ],
  },
  {
    title: 'Medir',
    links: [
      { to: '/placement', label: 'Test de nivel', icon: Compass },
      { to: '/progress', label: 'Mi progreso', icon: BarChart3 },
    ],
  },
];

function normalizeSearch(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

export default function Sidebar() {
  const xp = useProgress((s) => s.xp);
  const streak = useProgress((s) => liveStreak(s.streak));
  // The XP number gives a little hop each time you earn points.
  const [bump, setBump] = useState(0);
  const prevXp = useRef(xp);
  useEffect(() => {
    if (xp > prevXp.current) setBump((b) => b + 1);
    prevXp.current = xp;
  }, [xp]);
  const todayXp = useProgress((s) => s.activity[today()] ?? 0);
  const goal = useProgress((s) => s.settings.dailyGoal);
  const theme = useProgress((s) => s.settings.theme ?? 'dark');
  const updateSettings = useProgress((s) => s.updateSettings);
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
        <div className="brand-logo"><Slime size={44} track /></div>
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

      {groups.map((g) => (
        <nav key={g.title || 'home'} className="nav-group">
          {g.title && <div className="nav-section">{g.title}</div>}
          {g.links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      ))}
      <div className="nav-bottom">
        <NavLink to="/settings" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <Settings size={18} />
          Ajustes
        </NavLink>
        <button
          className="theme-toggle"
          onClick={() => updateSettings({ theme: theme === 'dark' ? 'light' : 'dark' })}
          title={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        >
          <span className="theme-icon" key={theme}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</span>
        </button>
      </div>

      <NavLink to="/progress" className="sidebar-footer" title="Ver mi progreso">
        <div className="row-between small" style={{ marginBottom: 6 }}>
          <span className="muted">Meta de hoy</span>
          <span>{Math.min(todayXp, goal)}/{goal} XP</span>
        </div>
        <ProgressBar value={todayXp / goal} style={{ marginBottom: 10 }} />
        <div className="row-between">
          <div className="row" style={{ gap: 8 }}>
            <Flame size={18} color="var(--orange)" />
            <strong><CountUp value={streak} /></strong>
            <span className="muted small">{streak === 1 ? 'día' : 'días'}</span>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <GraduationCap size={18} color="var(--accent-text)" />
            <strong className={bump ? `xp-num bump-${bump % 2}` : 'xp-num'}><CountUp value={xp} /></strong>
            <span className="muted small">XP</span>
          </div>
        </div>
      </NavLink>
    </aside>
  );
}
