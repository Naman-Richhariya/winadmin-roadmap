import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header';
import Home from '@/pages/Home';
import ModulePage from '@/pages/Module';
import Dashboard from '@/pages/Dashboard';
import Badges from '@/pages/Badges';
import Export from '@/pages/Export';
import Settings from '@/pages/Settings';
import { useProgress } from '@/hooks/useProgress';

export default function App() {
  const {
    progress,
    getModuleProgress,
    updateModuleProgress,
    addXp,
    completeModule,
    setLabCompleted,
    setQuizResult,
    setInterviewConfidence,
    getModuleStatus,
    setTheme,
    setUserName,
    importProgress,
    resetProgress,
  } = useProgress();

  // Apply theme class to document
  useEffect(() => {
    document.documentElement.classList.toggle('dark', progress.theme === 'dark');
    document.body.style.background = progress.theme === 'dark' ? '#0A0E27' : '#f8fafc';
    document.body.style.color = progress.theme === 'dark' ? '#e2e8f0' : '#0f172a';
  }, [progress.theme]);

  return (
    <BrowserRouter>
      <div
        className="min-h-screen"
        style={{
          background: progress.theme === 'dark'
            ? 'linear-gradient(135deg, #0A0E27 0%, #0D1235 50%, #0A0E27 100%)'
            : 'linear-gradient(135deg, #f0f4ff 0%, #e8f0fe 100%)',
        }}
      >
        <Header
          totalXp={progress.totalXp}
          completedCount={progress.completedModules.length}
          badgesCount={progress.earnedBadges.length}
          streak={progress.streak}
          theme={progress.theme}
          onToggleTheme={() => setTheme(progress.theme === 'dark' ? 'light' : 'dark')}
          masterBadgeEarned={progress.masterBadgeEarned}
        />

        <AnimatePresence mode="wait">
          <Routes>
            <Route
              path="/"
              element={
                <motion.div
                  key="home"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-[calc(100vh-56px)]"
                >
                  <Home
                    getModuleStatus={getModuleStatus}
                    completedCount={progress.completedModules.length}
                    totalXp={progress.totalXp}
                  />
                </motion.div>
              }
            />
            <Route
              path="/module/:id"
              element={
                <motion.div
                  key="module"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <ModulePage
                    getModuleProgress={getModuleProgress}
                    updateModuleProgress={updateModuleProgress}
                    setLabCompleted={setLabCompleted}
                    setQuizResult={setQuizResult}
                    setInterviewConfidence={setInterviewConfidence}
                    completeModule={completeModule}
                    addXp={addXp}
                    getModuleStatus={getModuleStatus}
                  />
                </motion.div>
              }
            />
            <Route
              path="/dashboard"
              element={
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <Dashboard progress={progress} />
                </motion.div>
              }
            />
            <Route
              path="/badges"
              element={
                <motion.div
                  key="badges"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <Badges progress={progress} />
                </motion.div>
              }
            />
            <Route
              path="/export"
              element={
                <motion.div
                  key="export"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <Export progress={progress} />
                </motion.div>
              }
            />
            <Route
              path="/settings"
              element={
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <Settings
                    progress={progress}
                    importProgress={importProgress}
                    resetProgress={resetProgress}
                    setUserName={setUserName}
                  />
                </motion.div>
              }
            />
          </Routes>
        </AnimatePresence>
      </div>
    </BrowserRouter>
  );
}
