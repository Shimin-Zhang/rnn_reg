import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useProgressStore } from '../store/progress';
import { Module1 } from './Module1';
import { Module2 } from './Module2';
import { Module3 } from './Module3';
import { Module4 } from './Module4';

const moduleInfo = [
  {
    id: 1,
    title: 'The Overfitting Problem in RNNs',
    description: 'Understanding why RNNs overfit and introduction to regularization techniques.',
    status: 'coming-soon',
  },
  {
    id: 2,
    title: 'Understanding LSTM Architecture',
    description: 'Complete breakdown of LSTM equations with color-coded notation.',
    status: 'coming-soon',
  },
  {
    id: 3,
    title: 'The Dropout Dilemma',
    description: 'Why standard dropout fails with RNNs and corrupts memory.',
    status: 'coming-soon',
  },
  {
    id: 4,
    title: 'The Zaremba Solution',
    description: 'The correct way to apply dropout to LSTMs.',
    status: 'coming-soon',
  },
  {
    id: 5,
    title: 'Experimental Results and Insights',
    description: 'Penn Treebank benchmarks and key findings.',
    status: 'coming-soon',
  },
  {
    id: 6,
    title: 'Practical Applications',
    description: 'Implementation guidelines for real-world tasks.',
    status: 'coming-soon',
  },
  {
    id: 7,
    title: 'Beyond Zaremba - Modern Developments',
    description: 'Variational dropout, Zoneout, AWD-LSTM, and more.',
    status: 'coming-soon',
  },
  {
    id: 8,
    title: 'Assessment and Certification',
    description: 'Quiz, capstone project, and learning reflection.',
    status: 'coming-soon',
  },
];

export function ModulePage() {
  const { id } = useParams<{ id: string }>();
  const moduleId = parseInt(id || '1', 10);
  const { setCurrentModule, modules: progress, markModuleComplete } = useProgressStore();

  const module = moduleInfo.find((m) => m.id === moduleId);
  const prevModule = moduleId > 1 ? moduleId - 1 : null;
  const nextModule = moduleId < 8 ? moduleId + 1 : null;

  useEffect(() => {
    setCurrentModule(moduleId);
  }, [moduleId, setCurrentModule]);

  if (!module) {
    return <div className="module-page">Module not found</div>;
  }

  // Render specific module content if available
  if (moduleId === 1) {
    return <Module1 />;
  }
  if (moduleId === 2) {
    return <Module2 />;
  }
  if (moduleId === 3) {
    return <Module3 />;
  }
  if (moduleId === 4) {
    return <Module4 />;
  }

  return (
    <div className="module-page">
      <header className="module-header">
        <span className="module-badge">Module {module.id}</span>
        <h1>{module.title}</h1>
        <p className="module-description">{module.description}</p>
      </header>

      <div className="module-content">
        <div className="coming-soon-notice">
          <h2>Content Coming Soon</h2>
          <p>This module is currently under development.</p>
          <p>Check back soon for interactive lessons, equations, and exercises!</p>
        </div>

        {/* Placeholder for module content */}
        <div className="module-placeholder">
          <div className="placeholder-box">
            <span>Lesson Content</span>
          </div>
          <div className="placeholder-box">
            <span>Interactive Elements</span>
          </div>
          <div className="placeholder-box">
            <span>Knowledge Check</span>
          </div>
        </div>
      </div>

      <div className="module-actions">
        {!progress[moduleId]?.completed && (
          <button
            className="complete-button"
            onClick={() => markModuleComplete(moduleId)}
          >
            Mark as Complete
          </button>
        )}
        {progress[moduleId]?.completed && (
          <span className="completed-badge">Completed!</span>
        )}
      </div>

      <nav className="module-nav">
        {prevModule && (
          <Link to={`/module/${prevModule}`} className="nav-link prev">
            &larr; Module {prevModule}
          </Link>
        )}
        {nextModule && (
          <Link to={`/module/${nextModule}`} className="nav-link next">
            Module {nextModule} &rarr;
          </Link>
        )}
      </nav>
    </div>
  );
}
