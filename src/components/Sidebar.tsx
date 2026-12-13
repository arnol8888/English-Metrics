import { useEffect, useMemo, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { BarChart3, BookOpen, Captions, Check, ChevronDown, Compass, Dumbbell, Flame, GraduationCap, Home, Layers, Moon, Search, Settings, Sparkles, Sun } from 'lucide-react';
import { ALL_UNITS } from '../content';
import { liveStreak, today, useProgress } from '../store/progress';
import { Slime } from './Slime';
import { CountUp, ProgressBar } from './ui';
import Flag from './Flag';
import { LANGUAGES, languageInfo } from '../lib/languages';
import { sfx } from '../lib/sfx';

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

/** French has no lessons yet, so its menu only has the home page. */
const frenchGroups: { title: string; links: NavItem[] }[] = [{ title: '', links: [{ to: '/', label: 'Inicio', icon: Home, end: true }] }];

/** The language being learned, under the logo. Click it to switch. */
function LanguageSwitch() {
  const lang = useProgress((s) => s.settings.language);
  const update = useProgress((s) => s.updateSettings);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const info = languageInfo(lang);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('pointerdown', away);
    window.addEventListener('keydown', esc);
    return () => {
      window.removeEventListener('pointerdown', away);
      window.removeEventListener('keydown', esc);
    };
  }, [open]);
  return (
    <div className="lang-switch" ref={box}>
      <button className={`lang-current${open ? ' open' : ''}`} onClick={() => setOpen((o) => !o)} aria-expanded={open} title="Cambiar el idioma que aprendes">
        <Flag lang={info.id} size={24} />
        <span className="lang-current-text">
          <span className="lang-current-label">Aprendiendo</span>
          <span className="lang-current-name">{info.name}</span>
        </span>
        <ChevronDown size={16} className="lang-chevron" />
      </button>
      {open && (
        <div className="lang-menu" role="menu">
          {LANGUAGES.map((l) => (
            <button
              key={l.id}
              role="menuitemradio"
              aria-checked={l.id === info.id}
              className={`lang-item${l.id === info.id ? ' on' : ''}`}
              onClick={() => {
                setOpen(false);
                if (l.id === info.id) return;
                sfx('whoosh');
                update({ language: l.id });
                navigate('/');
              }}
            >
              <Flag lang={l.id} size={26} />
              <span className="lang-item-text">
                <span className="lang-item-name">{l.name}</span>
                <span className="lang-item-native">{l.ready ? l.native : <><Sparkles size={11} /> Muy pronto</>}</span>
              </span>
              {l.id === info.id && <Check size={16} className="lang-check" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function normalizeSearch(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

/** Words only match from their start, so "hora" finds "la hora" but not "ahora". */
function searchText(s: string) {
  return ' ' + normalizeSearch(s).replace(/[^a-z0-9']+/g, ' ');
}

/** Searchable text per topic: its names and keywords, then its summary and lesson sections. */
const SEARCH_INDEX = new Map(
  ALL_UNITS.map((u) => [
    u.id,
    {
      main: searchText(`${u.level} ${u.title} ${u.titleEs} ${(u.keywords ?? []).join(' | ')}`),
      extra: searchText(`${u.summary} ${u.lesson.map((s) => s.title).join(' | ')}`),
    },
  ]),
);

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
  const lang = useProgress((s) => s.settings.language ?? 'en');
  const navGroups = lang === 'fr' ? frenchGroups : groups;
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  const results = useMemo(() => {
    const t = searchText(q).trimEnd();
    if (t.length < 3) return [];
    // Topics whose name or keywords match come first, then those where the
    // word only shows up in the summary or a lesson section (e.g. "hora").
    const strong: typeof ALL_UNITS = [];
    const weak: typeof ALL_UNITS = [];
    for (const u of ALL_UNITS) {
      const idx = SEARCH_INDEX.get(u.id)!;
      if (idx.main.includes(t)) strong.push(u);
      else if (idx.extra.includes(t)) weak.push(u);
    }
    return [...strong, ...weak].slice(0, 12);
  }, [q]);

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-logo"><Slime size={44} track /></div>
        <div>
          <div className="brand-name">English Metrics</div>
          <div className="brand-sub">{languageInfo(lang).teacher}</div>
        </div>
      </div>

      <LanguageSwitch />

      {lang === 'en' && (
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
      )}

      {navGroups.map((g) => (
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
