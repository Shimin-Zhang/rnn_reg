import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useProgressStore } from '../store/progress';

const modules = [
  { id: 1, title: 'The Overfitting Problem', short: 'Overfitting' },
  { id: 2, title: 'LSTM Architecture', short: 'LSTM' },
  { id: 3, title: 'The Dropout Dilemma', short: 'Dropout' },
  { id: 4, title: 'The Zaremba Solution', short: 'Solution' },
  { id: 5, title: 'Experimental Results', short: 'Results' },
  { id: 6, title: 'Practical Applications', short: 'Applications' },
  { id: 7, title: 'Modern Developments', short: 'Modern' },
  { id: 8, title: 'Assessment', short: 'Assessment' },
];

export function Layout() {
  const location = useLocation();
  const { modules: moduleProgress, getCompletionPercentage } = useProgressStore();
  const completion = getCompletionPercentage();
  const [navOpen, setNavOpen] = useState(false);

  // Close nav when route changes
  useEffect(() => {
    setNavOpen(false);
  }, [location.pathname]);

  // Close nav on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNavOpen(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <div className="app-layout">
      <header className="app-header">
        <button
          className="mobile-menu-btn"
          onClick={() => setNavOpen(!navOpen)}
          aria-label={navOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={navOpen}
        >
          {navOpen ? '\u2715' : '\u2630'}
        </button>
        <Link to="/" className="logo">
          <h1>RNN Regularization</h1>
          <span className="subtitle">Learning Dropout for LSTMs</span>
        </Link>
        <div className="header-progress">
          <div className="progress">
            <div
              className="progress-bar"
              style={{ width: `${completion}%` }}
              role="progressbar"
              aria-valuenow={completion}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
          <span className="progress-text">{completion}% Complete</span>
        </div>
      </header>

      <nav className={`app-nav ${navOpen ? 'open' : ''}`} aria-label="Module navigation">
        <ul className="module-list">
          {modules.map((module) => {
            const isActive = location.pathname === `/module/${module.id}`;
            const isComplete = moduleProgress[module.id]?.completed;

            return (
              <li key={module.id}>
                <Link
                  to={`/module/${module.id}`}
                  className={`module-link ${isActive ? 'active' : ''} ${isComplete ? 'complete' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="module-number">{module.id}</span>
                  <span className="module-title">{module.short}</span>
                  {isComplete && <span className="check-mark" aria-label="Completed">&#10003;</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      {navOpen && (
        <div
          className="app-nav-overlay"
          onClick={() => setNavOpen(false)}
          aria-hidden="true"
        />
      )}

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <p>Based on "Recurrent Neural Network Regularization" by Zaremba, Sutskever &amp; Vinyals (2014)</p>
      </footer>
    </div>
  );
}
