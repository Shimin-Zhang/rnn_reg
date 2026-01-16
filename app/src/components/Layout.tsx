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

  return (
    <div className="app-layout">
      <header className="app-header">
        <Link to="/" className="logo">
          <h1>RNN Regularization</h1>
          <span className="subtitle">Learning Dropout for LSTMs</span>
        </Link>
        <div className="progress-indicator">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${completion}%` }}
            />
          </div>
          <span className="progress-text">{completion}% Complete</span>
        </div>
      </header>

      <nav className="app-nav">
        <ul className="module-list">
          {modules.map((module) => {
            const isActive = location.pathname === `/module/${module.id}`;
            const isComplete = moduleProgress[module.id]?.completed;

            return (
              <li key={module.id}>
                <Link
                  to={`/module/${module.id}`}
                  className={`module-link ${isActive ? 'active' : ''} ${isComplete ? 'complete' : ''}`}
                >
                  <span className="module-number">{module.id}</span>
                  <span className="module-title">{module.short}</span>
                  {isComplete && <span className="check-mark">&#10003;</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <p>Based on "Recurrent Neural Network Regularization" by Zaremba, Sutskever & Vinyals (2014)</p>
      </footer>
    </div>
  );
}
