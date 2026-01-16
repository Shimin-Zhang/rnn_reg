import { useState } from 'react';
import { Link } from 'react-router-dom';
import { M, Eq } from '../components';
import { useProgressStore } from '../store/progress';

interface SelfAssessmentState {
  neuralNetworks: number;
  backprop: number;
  overfitting: number;
  regularization: number;
}

export function Module1() {
  const { setSelfAssessment, selfAssessment, markModuleComplete, modules } = useProgressStore();
  const isComplete = modules[1]?.completed;

  const [assessment, setAssessment] = useState<SelfAssessmentState>({
    neuralNetworks: selfAssessment['module1-neuralNetworks'] || 0,
    backprop: selfAssessment['module1-backprop'] || 0,
    overfitting: selfAssessment['module1-overfitting'] || 0,
    regularization: selfAssessment['module1-regularization'] || 0,
  });

  const handleAssessmentChange = (topic: keyof SelfAssessmentState, value: number) => {
    setAssessment((prev) => ({ ...prev, [topic]: value }));
    setSelfAssessment(`module1-${topic}`, value);
  };

  const renderStars = (topic: keyof SelfAssessmentState) => {
    return (
      <div className="star-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            className={`star ${assessment[topic] >= star ? 'active' : ''}`}
            onClick={() => handleAssessmentChange(topic, star)}
            aria-label={`Rate ${star} stars`}
          >
            ★
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="module-page">
      <header className="module-header">
        <span className="module-badge">Module 1</span>
        <h1>The Overfitting Problem in RNNs</h1>
        <p className="module-description">
          Understanding why RNNs overfit and introduction to regularization techniques
        </p>
      </header>

      <div className="module-content">
        {/* Opening Hook - Curiosity & Narrative Learning */}
        <section className="content-section">
          <div className="narrative-box">
            <h2>🎭 A Real-World Mystery</h2>
            <div className="story-content">
              <p>
                <em>
                  Imagine you've spent weeks building a state-of-the-art machine translation system.
                  Your LSTM network achieves <strong>98% accuracy</strong> on the training data. You're
                  excited to deploy it...
                </em>
              </p>
              <p>
                <em>
                  But when real users start using it, complaints flood in. The translations are
                  <strong> gibberish</strong>. Sentences that should say "The weather is beautiful today"
                  come out as "The climate possess gorgeous now."
                </em>
              </p>
              <p>
                <em>
                  What went wrong? Your model <strong>memorized</strong> the training examples instead
                  of learning the underlying patterns. This is <strong>overfitting</strong> — and it's
                  particularly devastating for RNNs.
                </em>
              </p>
            </div>
            <div className="technique-tag">
              <span className="tag curiosity">Curiosity</span>
              <span className="tag narrative">Narrative Learning</span>
            </div>
          </div>
        </section>

        {/* Learning Goals - Setting Goals & Self-Regulation */}
        <section className="content-section">
          <h2>🎯 Learning Goals</h2>
          <p>By the end of this module, you will be able to:</p>
          <ul className="learning-goals">
            <li>
              <span className="goal-icon">✓</span>
              Define overfitting in the context of sequence models
            </li>
            <li>
              <span className="goal-icon">✓</span>
              Explain why RNNs are particularly prone to overfitting
            </li>
            <li>
              <span className="goal-icon">✓</span>
              Understand the intuition behind dropout as regularization
            </li>
            <li>
              <span className="goal-icon">✓</span>
              Recognize the signs of overfitting in training curves
            </li>
          </ul>
          <div className="technique-tag">
            <span className="tag goals">Setting Goals</span>
          </div>
        </section>

        {/* Self-Assessment - Self-Regulation */}
        <section className="content-section">
          <h2>📊 Self-Assessment</h2>
          <p>Before we begin, rate your familiarity with these concepts (1-5 stars):</p>

          <div className="self-assessment">
            <div className="assessment-item">
              <label>Neural Networks (feedforward, activation functions)</label>
              {renderStars('neuralNetworks')}
            </div>
            <div className="assessment-item">
              <label>Backpropagation</label>
              {renderStars('backprop')}
            </div>
            <div className="assessment-item">
              <label>Overfitting concepts</label>
              {renderStars('overfitting')}
            </div>
            <div className="assessment-item">
              <label>Regularization techniques</label>
              {renderStars('regularization')}
            </div>
          </div>

          <div className="assessment-feedback">
            {Object.values(assessment).every((v) => v >= 3) ? (
              <p className="feedback positive">
                ✅ Great! You have solid foundations. This module will be a good refresher.
              </p>
            ) : Object.values(assessment).some((v) => v > 0) ? (
              <p className="feedback neutral">
                📚 Some areas might need attention. We'll cover the essentials, but consider
                reviewing neural network basics if concepts feel unclear.
              </p>
            ) : (
              <p className="feedback prompt">
                👆 Rate your familiarity above to get personalized feedback.
              </p>
            )}
          </div>
          <div className="technique-tag">
            <span className="tag self-reg">Self-Regulation</span>
          </div>
        </section>

        {/* Regularization Review - Scaffolding & Cognitive Load */}
        <section className="content-section">
          <h2>📚 Review: What is Regularization?</h2>

          <p>
            In machine learning, <strong>regularization</strong> refers to techniques that prevent
            models from memorizing training data. Instead, we want models to learn{' '}
            <em>generalizable patterns</em> that work on new, unseen data.
          </p>

          <div className="concept-card">
            <h3>The Overfitting Problem</h3>
            <p>
              When a model overfits, it essentially "cheats" by memorizing specific examples rather
              than learning the underlying rules. Think of it like a student who memorizes test
              answers without understanding the material — they'll fail when questions are phrased
              differently.
            </p>

            <div className="comparison-grid">
              <div className="comparison-item good">
                <h4>✅ Good Generalization</h4>
                <p>Training accuracy: 85%</p>
                <p>Validation accuracy: 83%</p>
                <p className="gap">Gap: ~2%</p>
              </div>
              <div className="comparison-item bad">
                <h4>❌ Overfitting</h4>
                <p>Training accuracy: 98%</p>
                <p>Validation accuracy: 65%</p>
                <p className="gap">Gap: ~33%</p>
              </div>
            </div>
          </div>

          <h3>Common Regularization Techniques</h3>

          <div className="technique-grid">
            <div className="technique-card">
              <h4>L1/L2 Regularization</h4>
              <p>Add a penalty term to the loss function based on weight magnitudes:</p>
              <Eq>{`L_{total} = L_{data} + \\lambda ||W||^2`}</Eq>
              <p className="technique-desc">
                This discourages large weights, pushing the model toward simpler solutions.
              </p>
            </div>

            <div className="technique-card highlight">
              <h4>Dropout</h4>
              <p>Randomly "turn off" neurons during training:</p>
              <Eq>{`\\tilde{h} = m \\odot h, \\quad m_i \\sim \\text{Bernoulli}(1-p)`}</Eq>
              <p className="technique-desc">
                This prevents neurons from co-adapting and forces redundant representations.{' '}
                <strong>This is our focus!</strong>
              </p>
            </div>

            <div className="technique-card">
              <h4>Early Stopping</h4>
              <p>Stop training when validation performance starts degrading:</p>
              <p className="technique-desc">
                Simple but effective — just monitor the validation loss and stop at the minimum.
              </p>
            </div>
          </div>
          <div className="technique-tag">
            <span className="tag scaffolding">Scaffolding</span>
            <span className="tag cognitive">Cognitive Load</span>
          </div>
        </section>

        {/* Why RNNs Overfit - Building Understanding */}
        <section className="content-section">
          <h2>🔄 Why RNNs Are Prone to Overfitting</h2>

          <p>
            Recurrent Neural Networks present a unique challenge for regularization. Here's why
            they're particularly vulnerable to overfitting:
          </p>

          <div className="reason-list">
            <div className="reason-card">
              <div className="reason-number">1</div>
              <div className="reason-content">
                <h4>Massive Parameter Space</h4>
                <p>
                  RNNs share weights across time steps, but each hidden unit connects to every other
                  hidden unit. For an LSTM with 1500 hidden units, the recurrent weight matrix alone
                  has <M>{`1500 \\times 1500 = 2.25`}</M> million parameters — per gate!
                </p>
              </div>
            </div>

            <div className="reason-card">
              <div className="reason-number">2</div>
              <div className="reason-content">
                <h4>Sequential Dependencies Create Complexity</h4>
                <p>
                  Unlike feedforward networks that process independent samples, RNNs must learn
                  patterns across potentially hundreds of time steps. This exponentially increases
                  the space of possible patterns to memorize.
                </p>
              </div>
            </div>

            <div className="reason-card">
              <div className="reason-number">3</div>
              <div className="reason-content">
                <h4>Limited Training Data</h4>
                <p>
                  Many NLP tasks have limited training corpora. The Penn Treebank, a common
                  benchmark, has only about 930,000 training tokens. With millions of parameters,
                  overfitting is almost guaranteed without regularization.
                </p>
              </div>
            </div>
          </div>

          <div className="key-insight">
            <h3>💡 Key Insight</h3>
            <p>
              The 2014 paper by Zaremba et al. showed that <strong>dropout</strong> can be
              successfully applied to RNNs — but <em>only if applied correctly</em>. The naive
              approach of applying dropout to recurrent connections destroys the network's ability
              to learn long-term dependencies.
            </p>
            <p>
              <strong>The solution?</strong> Apply dropout only to <em>non-recurrent</em>{' '}
              connections. We'll explore exactly what this means in Module 4.
            </p>
          </div>
        </section>

        {/* Looking Ahead */}
        <section className="content-section">
          <h2>🔮 Looking Ahead</h2>
          <p>
            Now that you understand <em>why</em> overfitting is a critical problem for RNNs, we're
            ready to dive deeper. In the next module, we'll explore the <strong>LSTM architecture</strong>{' '}
            in detail — the gated memory mechanism that makes LSTMs so powerful for sequence
            modeling.
          </p>
          <p>
            Understanding the LSTM equations is essential before we can understand{' '}
            <em>where</em> to apply dropout and <em>why</em> certain placements work while others
            don't.
          </p>
        </section>

        {/* Key Takeaways */}
        <section className="content-section">
          <h2>📝 Key Takeaways</h2>
          <ul className="takeaways">
            <li>
              <strong>Overfitting</strong> occurs when models memorize training data instead of
              learning generalizable patterns
            </li>
            <li>
              <strong>RNNs</strong> are particularly prone to overfitting due to their large
              parameter space and sequential dependencies
            </li>
            <li>
              <strong>Dropout</strong> is a powerful regularization technique that randomly
              disables neurons during training
            </li>
            <li>
              <strong>The key challenge:</strong> naive dropout application destroys RNN memory;
              careful placement is required
            </li>
          </ul>
        </section>
      </div>

      {/* Module Actions */}
      <div className="module-actions">
        {!isComplete ? (
          <button
            className="complete-button"
            onClick={() => markModuleComplete(1)}
          >
            Mark as Complete
          </button>
        ) : (
          <span className="completed-badge">✓ Completed</span>
        )}
      </div>

      {/* Navigation */}
      <nav className="module-nav">
        <span />
        <Link to="/module/2" className="nav-link next">
          Module 2: LSTM Architecture →
        </Link>
      </nav>
    </div>
  );
}
