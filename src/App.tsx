import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { IntroOverlay, RouteGlitchOverlay, ThemeTurnOverlay } from './components/Transitions';
import { profile } from './data/portfolioData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ContentCreatorPage } from './pages/ContentCreatorPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SkillsPage } from './pages/SkillsPage';
import { WelcomePage } from './pages/WelcomePage';

const CURRENT_YEAR = new Date().getFullYear();

function AppShell() {
  const location = useLocation();
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('nk-theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [turnEvent, setTurnEvent] = useState<{
    id: number;
    fromTheme: 'dark' | 'light';
    direction: 'rtl' | 'ltr';
  } | null>(null);
  const turnTimerRef = useRef<number | null>(null);
  const turnCounterRef = useRef(0);

  const handleToggleTheme = () => {
    const nextTheme: 'dark' | 'light' = theme === 'dark' ? 'light' : 'dark';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduced) {
      turnCounterRef.current += 1;
      const fromTheme = theme;
      const direction = fromTheme === 'dark' ? 'rtl' : 'ltr';
      setTurnEvent({ id: turnCounterRef.current, fromTheme, direction });

      if (turnTimerRef.current) window.clearTimeout(turnTimerRef.current);
      turnTimerRef.current = window.setTimeout(() => setTurnEvent(null), 540);
    }

    setTheme(nextTheme);
  };

  useEffect(() => {
    return () => {
      if (turnTimerRef.current) window.clearTimeout(turnTimerRef.current);
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('nk-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Subtle cursor-following light-blue spotlight on desktop pointer devices
  useEffect(() => {
    const mediaPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const mediaReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mediaPointer.matches || mediaReduced.matches) return;

    const handleMove = (event: PointerEvent) => {
      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  // Scroll to top when changing routes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const isWelcome = location.pathname === '/';

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="ambient-backdrop" aria-hidden="true" />
      <div className="cursor-spotlight" aria-hidden="true" />

      <div className="site-content">
        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main id="main-content">
          <div key={location.pathname} className="page-transition">
            <Routes location={location}>
              <Route path="/" element={<WelcomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/content-creator" element={<ContentCreatorPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route
                path="*"
                element={
                  <section className="page-section">
                    <div className="container">
                      <div className="detail-hero-card">
                        <span className="section-label">404</span>
                        <h1 className="page-title" style={{ marginTop: '0.4rem' }}>
                          Page not found
                        </h1>
                        <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
                          The page you are looking for does not exist.
                        </p>
                        <Link to="/" className="btn btn-primary">
                          Return to Welcome
                        </Link>
                      </div>
                    </div>
                  </section>
                }
              />
            </Routes>
          </div>
        </main>

        {!isWelcome && (
          <footer className="footer">
            <div className="container footer-inner">
              <span>© {CURRENT_YEAR} {profile.name}. All rights reserved.</span>
              <div className="footer-links">
                <Link to="/">Welcome</Link>
                <Link to="/about">About</Link>
                <Link to="/projects">Projects</Link>
                <Link to="/contact">Contact</Link>
              </div>
            </div>
          </footer>
        )}
      </div>

      <IntroOverlay />
      <RouteGlitchOverlay triggerKey={location.pathname} />
      <ThemeTurnOverlay turnEvent={turnEvent} />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
