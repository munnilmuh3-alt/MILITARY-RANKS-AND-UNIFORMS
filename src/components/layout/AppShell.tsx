import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { AnimatedCounter } from '../common/AnimatedCounter';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/map', label: 'Topic Map' },
  { to: '/arena', label: 'Games Arena' },
  { to: '/teacher', label: 'Teacher Room' },
  { to: '/results', label: 'My Results' },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const {
    progress,
    totalXp,
    totalStars,
    maxPossibleStars,
    toggleTheme,
    toggleProjectorMode,
  } = useAppState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#091322] dark:text-slate-100 transition-colors duration-200">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="border-b border-slate-200 dark:border-slate-800/90 bg-white/95 dark:bg-[#0B172A]/95 backdrop-blur-sm">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <Link
            to="/"
            className="font-display text-xl font-extrabold tracking-tight text-[#0F2342] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded"
          >
            EMGLISH
          </Link>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                    isActive
                      ? 'border-amber-600 dark:border-amber-400 text-[#0F2342] dark:text-white font-semibold'
                      : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-[#0F2342] dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (plus mobile menu button on small screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/topic/step-1-enlisted-sergeants"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg bg-[#0F2342] text-white hover:bg-[#16325C] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              Start Lesson
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B172A] px-4 py-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'bg-slate-100 dark:bg-slate-800 text-[#0F2342] dark:text-amber-400 font-semibold'
                      : 'text-slate-700 dark:text-slate-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/topic/step-1-enlisted-sergeants"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-4 py-2.5 mt-2 rounded-lg text-sm font-semibold bg-[#0F2342] text-white dark:bg-amber-500 dark:text-slate-950"
            >
              Start Lesson
            </Link>
          </div>
        )}
      </header>

      {/* Non-sticky Classroom Utility Strip (Theme, Projector Scale, XP & Stars) */}
      <div className="border-b border-slate-200/80 dark:border-slate-800/70 bg-slate-100/70 dark:bg-[#0D1A30]/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-2 text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-[#0F2342] dark:text-slate-100">
              Academy of Internal Affairs
            </span>
            <span aria-hidden="true">·</span>
            <span>1st Course (CEFR B1)</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-slate-700 dark:text-amber-300">
              <AnimatedCounter value={totalXp} suffix=" XP" />
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
              {totalStars}/{maxPossibleStars} Stars
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleProjectorMode}
              aria-pressed={progress.projectorMode}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                progress.projectorMode
                  ? 'bg-[#0F2342] text-white border-[#0F2342] dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
                  : 'bg-white dark:bg-[#0F1E36] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              {progress.projectorMode ? 'Projector Text: Large' : 'Projector Text'}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${progress.theme === 'light' ? 'dark' : 'light'} theme`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-white dark:bg-[#0F1E36] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              {progress.theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  Dark Mode
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                  Light Mode
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main key={location.pathname} className="flex-1">
        {children}
      </main>

      {/* Restrained Academic Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B172A] mt-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-400">
          <div>
            <p className="font-display font-bold text-[#0F2342] dark:text-slate-100">
              EMGLISH — English for Internal Affairs Cadets
            </p>
            <p className="text-xs mt-1">
              Topic 01: Police Personnel Ranks and Uniforms in Uzbekistan · CEFR B1 Academic Curriculum
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
            <Link to="/map" className="hover:text-[#0F2342] dark:hover:text-white transition-colors">
              Topic Map
            </Link>
            <Link to="/arena" className="hover:text-[#0F2342] dark:hover:text-white transition-colors">
              Projector Arena
            </Link>
            <Link to="/teacher" className="hover:text-[#0F2342] dark:hover:text-white transition-colors">
              Teacher Room
            </Link>
            <Link to="/results" className="hover:text-[#0F2342] dark:hover:text-white transition-colors">
              My Results
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
