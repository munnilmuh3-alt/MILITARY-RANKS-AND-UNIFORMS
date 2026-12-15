import React, { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { AppStateProvider } from './context/AppStateContext';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/HomePage';
import { TopicMapPage } from './pages/TopicMapPage';
import { TopicStudioPage } from './pages/TopicStudioPage';
import { GamesArenaPage } from './pages/GamesArenaPage';
import { TeacherRoomPage } from './pages/TeacherRoomPage';
import { ResultsPage } from './pages/ResultsPage';

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/map" element={<TopicMapPage />} />
        <Route path="/topic" element={<TopicStudioPage />} />
        <Route path="/topic/:stepId" element={<TopicStudioPage />} />
        <Route path="/arena" element={<GamesArenaPage />} />
        <Route path="/teacher" element={<TeacherRoomPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppStateProvider>
        <HashRouter>
          <AppShell>
            <AnimatedRoutes />
          </AppShell>
        </HashRouter>
      </AppStateProvider>
    </MotionConfig>
  );
}
