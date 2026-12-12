import { HashRouter, Route, Routes } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ScrollTop from './components/ScrollTop';
import Dashboard from './pages/Dashboard';
import LevelsPage from './pages/LevelsPage';
import LevelPage from './pages/LevelPage';
import UnitPage from './pages/UnitPage';
import LevelExamPage from './pages/LevelExamPage';
import VocabPage from './pages/VocabPage';
import PlacementPage from './pages/PlacementPage';
import ProgressPage from './pages/ProgressPage';
import SettingsPage from './pages/SettingsPage';
import SyllabusPage from './pages/SyllabusPage';
import { NoEnglishVoiceToast } from './components/VoiceNotice';

export default function App() {
  return (
    <HashRouter>
      <div className="app">
        <Sidebar />
        <main className="main" id="main-scroll">
          <ScrollTop />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/levels" element={<LevelsPage />} />
            <Route path="/level/:levelId" element={<LevelPage />} />
            <Route path="/level/:levelId/exam" element={<LevelExamPage />} />
            <Route path="/unit/:unitId" element={<UnitPage />} />
            <Route path="/unit/:unitId/:tab" element={<UnitPage />} />
            <Route path="/vocab" element={<VocabPage />} />
            <Route path="/placement" element={<PlacementPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/syllabus" element={<SyllabusPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </main>
        <NoEnglishVoiceToast />
      </div>
    </HashRouter>
  );
}
