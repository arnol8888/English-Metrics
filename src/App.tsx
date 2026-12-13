import { useEffect, useLayoutEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ScrollTop from './components/ScrollTop';
import ScrollRail from './components/ScrollRail';
import Dashboard from './pages/Dashboard';
import LevelsPage from './pages/LevelsPage';
import LevelPage from './pages/LevelPage';
import UnitPage from './pages/UnitPage';
import LevelExamPage from './pages/LevelExamPage';
import SubtitlesPage from './pages/SubtitlesPage';
import SubtitleEpisodePage from './pages/SubtitleEpisodePage';
import VocabPage from './pages/VocabPage';
import PlacementPage from './pages/PlacementPage';
import ProgressPage from './pages/ProgressPage';
import SettingsPage from './pages/SettingsPage';
import SyllabusPage from './pages/SyllabusPage';
import PracticePage from './pages/PracticePage';
import LanguagePicker from './pages/LanguagePicker';
import FrenchHome from './pages/FrenchHome';
import { NoEnglishVoiceToast } from './components/VoiceNotice';
import { useProgress } from './store/progress';
import { startMotion } from './lib/motion';

/** Light or dark, from Ajustes. Dark is the default. */
function useTheme() {
  const theme = useProgress((s) => s.settings.theme ?? 'dark');
  useLayoutEffect(() => {
    const root = document.documentElement;
    const first = !root.dataset.theme;
    root.dataset.theme = theme;
    if (first) return;
    root.classList.add('theme-fade');
    const t = setTimeout(() => root.classList.remove('theme-fade'), 400);
    return () => clearTimeout(t);
  }, [theme]);
}

/** Full or soft motion, from Ajustes. */
function useMotion() {
  const motion = useProgress((s) => s.settings.motion ?? 'full');
  useLayoutEffect(() => {
    document.documentElement.dataset.motion = motion;
  }, [motion]);
  useEffect(() => startMotion(), []);
}

/** French has no lessons yet: its home page and Ajustes. */
function FrenchScreens() {
  const { pathname } = useLocation();
  return (
    <div className="screen" key={`fr${pathname}`}>
      <Routes>
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<FrenchHome />} />
      </Routes>
    </div>
  );
}

/** Pages fade and rise in when you move between sections. */
function Screens() {
  const { pathname } = useLocation();
  const key = pathname.split('/').slice(0, 3).join('/');
  return (
    <div className="screen" key={key}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/levels" element={<LevelsPage />} />
        <Route path="/level/:levelId" element={<LevelPage />} />
        <Route path="/level/:levelId/exam" element={<LevelExamPage />} />
        <Route path="/unit/:unitId" element={<UnitPage />} />
        <Route path="/unit/:unitId/:tab" element={<UnitPage />} />
        <Route path="/vocab" element={<VocabPage />} />
        <Route path="/practice" element={<PracticePage />} />
        <Route path="/practice/:mode" element={<PracticePage />} />
        <Route path="/subtitles" element={<SubtitlesPage />} />
        <Route path="/subtitles/:id" element={<SubtitleEpisodePage />} />
        <Route path="/subtitles/:id/:tab" element={<SubtitleEpisodePage />} />
        <Route path="/placement" element={<PlacementPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/syllabus" element={<SyllabusPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Dashboard />} />
      </Routes>
    </div>
  );
}

export default function App() {
  useTheme();
  useMotion();
  const language = useProgress((s) => s.settings.language);
  if (!language) {
    return (
      <HashRouter>
        <div className="app app-picker">
          <div className="aurora" aria-hidden>
            <i />
            <i />
            <i />
          </div>
          <main className="main">
            <LanguagePicker />
          </main>
        </div>
      </HashRouter>
    );
  }
  return (
    <HashRouter>
      <div className={`app lang-${language}`} key={language}>
        <div className="aurora" aria-hidden>
          <i />
          <i />
          <i />
        </div>
        <Sidebar />
        <main className="main" id="main-scroll">
          <ScrollTop />
          {language === 'fr' ? <FrenchScreens /> : <Screens />}
        </main>
        <ScrollRail />
        <NoEnglishVoiceToast />
      </div>
    </HashRouter>
  );
}
