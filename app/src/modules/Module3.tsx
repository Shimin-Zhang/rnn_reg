import { useState } from 'react';
import { Link } from 'react-router-dom';
import { M, Eq, EquationWithLegend, EQUATION_COLORS } from '../components';
import { useProgressStore } from '../store/progress';

export function Module3() {
  const { markModuleComplete, modules } = useProgressStore();
  const isComplete = modules[3]?.completed;

  // Reflection prompt state
  const [hypothesis, setHypothesis] = useState('');
  const [showHypothesisHint, setShowHypothesisHint] = useState(false);

  return (
    <div className="module-page">
      <header className="module-header">
        <span className="module-badge">Module 3</span>
        <h1>The Dropout Dilemma</h1>
        <p className="module-description">
          Why standard dropout fails with RNNs and corrupts memory
        </p>
      </header>

      <div className="module-content">
        {/* Learning Goals */}
        <section className="content-section">
          <h2>Learning Goals</h2>
          <p>By the end of this module, you will be able to:</p>
          <ul className="learning-goals">
            <li>
              <span className="goal-icon">✓</span>
              Explain how standard dropout works and its mathematical formulation
            </li>
            <li>
              <span className="goal-icon">✓</span>
              Understand why naive dropout application destroys RNN memory
            </li>
            <li>
              <span className="goal-icon">✓</span>
              Visualize how information corruption compounds over time steps
            </li>
            <li>
              <span className="goal-icon">✓</span>
              Formulate hypotheses about how dropout might be fixed for RNNs
            </li>
          </ul>
          <div className="technique-tag">
            <span className="tag goals">Setting Goals</span>
          </div>
        </section>

        {/* Section 3.1: Standard Dropout Review */}
        <section className="content-section">
          <h2>Standard Dropout: A Quick Review</h2>

          <p>
            Before we understand why dropout fails with RNNs, let's review how standard dropout
            works in feedforward networks. Dropout is one of the most effective regularization
            techniques, but it comes with a critical assumption that breaks down in sequential models.
          </p>

          <div className="concept-card">
            <h3>The Dropout Operator</h3>
            <p>
              Standard dropout randomly sets activations to zero during training, then scales
              the remaining values to maintain the expected output:
            </p>

            <EquationWithLegend
              legend={[
                { symbol: 'D(x)', color: EQUATION_COLORS.blue, description: 'Dropout operator output' },
                { symbol: 'm', color: EQUATION_COLORS.green, description: 'Binary mask (0 or 1 for each element, randomly sampled)' },
                { symbol: 'x', color: EQUATION_COLORS.orange, description: 'Input activations' },
                { symbol: 'p', color: EQUATION_COLORS.red, description: 'Dropout probability (fraction of neurons to drop)' },
                { symbol: '\\frac{1}{1-p}', color: EQUATION_COLORS.gray, description: 'Scaling factor to maintain expected values' },
              ]}
            >
              {`\\blue{D(x)} = \\green{m} \\odot \\orange{x} \\cdot \\gray{\\frac{1}{1-\\red{p}}}`}
            </EquationWithLegend>

            <p>
              The mask <M>{`m`}</M> is sampled from a Bernoulli distribution:
            </p>
            <Eq>{`m_i \\sim \\text{Bernoulli}(1-p)`}</Eq>
            <p>
              Each element <M>{`m_i`}</M> is 1 with probability <M>{`(1-p)`}</M> and 0 with probability <M>{`p`}</M>.
            </p>
          </div>

          <div className="technique-tag">
            <span className="tag scaffolding">Scaffolding</span>
            <span className="tag cognitive">Cognitive Load</span>
          </div>
        </section>

        {/* Examples of Standard Dropout */}
        <section className="content-section">
          <h2>Standard Dropout in Action</h2>

          <div className="examples-box">
            <h4>Three Examples of How Dropout Works</h4>

            <div className="example">
              <strong>Example 1 — Basic Dropout Operation:</strong>
              <p>
                With dropout probability <M>{`p=0.5`}</M> and input <M>{`x = [1.0, 2.0, 3.0, 4.0]`}</M>:
              </p>
              <div className="example-calculation">
                <div className="calc-step">
                  <span className="step-label">Mask sampled:</span>
                  <M>{`m = [1, 0, 1, 0]`}</M>
                </div>
                <div className="calc-step">
                  <span className="step-label">After masking:</span>
                  <M>{`m \\odot x = [1.0, 0, 3.0, 0]`}</M>
                </div>
                <div className="calc-step">
                  <span className="step-label">After scaling:</span>
                  <M>{`D(x) = [1.0, 0, 3.0, 0] \\cdot \\frac{1}{0.5} = [2.0, 0, 6.0, 0]`}</M>
                </div>
              </div>
              <p className="example-insight">
                The scaling by <M>{`\\frac{1}{1-p} = 2`}</M> ensures the expected value of each
                active neuron stays the same during training and inference.
              </p>
            </div>

            <div className="example">
              <strong>Example 2 — Training vs. Inference:</strong>
              <p>
                Consider a hidden layer with 100 neurons and <M>{`p=0.3`}</M>:
              </p>
              <div className="comparison-grid">
                <div className="comparison-item">
                  <h4>During Training</h4>
                  <ul>
                    <li>~30 neurons dropped per forward pass</li>
                    <li>Active neurons scaled by <M>{`\\frac{1}{0.7} \\approx 1.43`}</M></li>
                    <li>Different mask each batch</li>
                  </ul>
                </div>
                <div className="comparison-item">
                  <h4>During Inference</h4>
                  <ul>
                    <li>All 100 neurons active</li>
                    <li>No scaling needed</li>
                    <li>Uses "averaged" network</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="example">
              <strong>Example 3 — Ensemble Interpretation:</strong>
              <p>
                Dropout with <M>{`p=0.5`}</M> on a layer with 4 neurons creates an implicit ensemble:
              </p>
              <div className="ensemble-viz">
                <p>
                  Total possible sub-networks: <M>{`2^4 = 16`}</M>
                </p>
                <div className="subnetwork-grid">
                  <span className="subnetwork">[1,1,1,1]</span>
                  <span className="subnetwork">[1,1,1,0]</span>
                  <span className="subnetwork">[1,1,0,1]</span>
                  <span className="subnetwork">[1,0,1,1]</span>
                  <span className="subnetwork">...</span>
                  <span className="subnetwork">[0,0,0,0]</span>
                </div>
                <p className="example-insight">
                  The final model approximates an ensemble of all <M>{`2^n`}</M> sub-networks,
                  weighted by their probability of being sampled!
                </p>
              </div>
            </div>
          </div>

          <div className="technique-tag">
            <span className="tag constructivism">Constructivism</span>
          </div>
        </section>

        {/* Section 3.2: Why Dropout Fails with RNNs */}
        <section className="content-section">
          <h2>Why Standard Dropout Fails with RNNs</h2>

          <div className="key-insight warning">
            <h3>The Core Problem</h3>
            <p>
              When dropout is applied to <strong>recurrent connections</strong>, it "disrupts the
              RNN's ability to retain long-term dependencies." — Zaremba et al., 2014
            </p>
          </div>

          <p>
            In feedforward networks, each layer processes independent samples. But in RNNs, the
            hidden state <M>{`h_t`}</M> carries information across time steps. When we apply dropout
            to this recurrent connection, something catastrophic happens.
          </p>

          <h3>The Information Destruction Problem</h3>

          <p>
            Consider what happens when we naively apply dropout to the hidden state at each time step:
          </p>

          <div className="corruption-diagram">
            <pre className="architecture-diagram">
{`Naive Dropout on Recurrent Connections:

Time step 1:  h₁ = f(x₁, h₀)           ← Initial hidden state
                    │
                   [D]                  ← Dropout applied (mask m₁)
                    ↓
Time step 2:  h₂ = f(x₂, D(h₁))        ← Some information lost
                    │
                   [D]                  ← New dropout (mask m₂)
                    ↓
Time step 3:  h₃ = f(x₃, D(h₂))        ← More information lost
                    │
                   [D]                  ← Another dropout (mask m₃)
                    ↓
     ...          ...
                    │
                   [D]                  ← Different mask every time!
                    ↓
Time step T:  hₜ = f(xₜ, D(h_{T-1}))   ← Information completely scrambled!`}
            </pre>
          </div>

          <div className="technique-tag">
            <span className="tag curiosity">Curiosity</span>
            <span className="tag constructivism">Constructivism</span>
          </div>
        </section>

        {/* Information Corruption Visualization */}
        <section className="content-section">
          <h2>Visualizing Information Corruption</h2>

          <p>
            The random masks at each time step compound, effectively erasing long-term memory.
            Let's see this visually:
          </p>

          <div className="corruption-visualization">
            <h4>Information Survival Rate Over Time</h4>
            <p>
              With dropout probability <M>{`p=0.5`}</M>, what percentage of the original hidden
              state information survives?
            </p>

            <div className="survival-chart">
              <div className="survival-step">
                <span className="step-label">t = 1</span>
                <div className="survival-bar" style={{ width: '100%', background: EQUATION_COLORS.green }}>
                  <span className="survival-value">100%</span>
                </div>
                <span className="survival-note">Original information</span>
              </div>
              <div className="survival-step">
                <span className="step-label">t = 2</span>
                <div className="survival-bar" style={{ width: '50%', background: EQUATION_COLORS.lime }}>
                  <span className="survival-value">50%</span>
                </div>
                <span className="survival-note">After 1st dropout</span>
              </div>
              <div className="survival-step">
                <span className="step-label">t = 3</span>
                <div className="survival-bar" style={{ width: '25%', background: EQUATION_COLORS.yellow }}>
                  <span className="survival-value">25%</span>
                </div>
                <span className="survival-note">After 2nd dropout</span>
              </div>
              <div className="survival-step">
                <span className="step-label">t = 5</span>
                <div className="survival-bar" style={{ width: '6.25%', background: EQUATION_COLORS.orange }}>
                  <span className="survival-value">6.25%</span>
                </div>
                <span className="survival-note">After 4th dropout</span>
              </div>
              <div className="survival-step">
                <span className="step-label">t = 10</span>
                <div className="survival-bar" style={{ width: '0.2%', background: EQUATION_COLORS.red }}>
                  <span className="survival-value">~0.2%</span>
                </div>
                <span className="survival-note">Nearly destroyed!</span>
              </div>
            </div>

            <div className="math-explanation">
              <p>
                <strong>The Math:</strong> Each dropout application keeps <M>{`(1-p)`}</M> of the
                information. After <M>{`T`}</M> time steps:
              </p>
              <Eq>{`\\text{Survival Rate} = (1-p)^T`}</Eq>
              <p>
                With <M>{`p=0.5`}</M> and <M>{`T=10`}</M>: <M>{`(0.5)^{10} = 0.00098 \\approx 0.1\\%`}</M>
              </p>
            </div>
          </div>

          <div className="concept-card warning">
            <h3>Why This Is Catastrophic</h3>
            <p>
              RNNs are designed to capture <strong>long-range dependencies</strong> — relationships
              between elements that are many time steps apart. If the hidden state information
              decays exponentially with each time step, the network cannot:
            </p>
            <ul>
              <li>Remember the subject of a sentence when predicting the verb</li>
              <li>Track a character's name across paragraphs in story understanding</li>
              <li>Maintain context in long conversations</li>
              <li>Learn dependencies spanning more than a few time steps</li>
            </ul>
          </div>

          <div className="technique-tag">
            <span className="tag multimodal">Multimodal Learning</span>
            <span className="tag cognitive">Cognitive Load</span>
          </div>
        </section>

        {/* Concrete Example */}
        <section className="content-section">
          <h2>A Concrete Example: Language Modeling</h2>

          <p>
            Let's see how naive dropout destroys memory in a real task:
          </p>

          <div className="example-scenario">
            <div className="scenario-header">
              <h4>Task: Predict the missing word</h4>
              <p className="sentence">
                "The <strong style={{ color: EQUATION_COLORS.blue }}>cat</strong> that I saw yesterday
                at the park near the old oak tree was very hungry, so <strong>___</strong> ate the food quickly."
              </p>
            </div>

            <div className="scenario-analysis">
              <div className="analysis-good">
                <h5>Without Dropout on Recurrent Connections</h5>
                <p>
                  The LSTM correctly tracks that "cat" is the subject. Despite 15 intervening
                  words, the model predicts <strong>"it"</strong> correctly.
                </p>
                <div className="memory-state">
                  <span className="memory-label">Memory at prediction:</span>
                  <span className="memory-content" style={{ color: EQUATION_COLORS.green }}>
                    [subject: cat, gender: it, number: singular]
                  </span>
                </div>
              </div>

              <div className="analysis-bad">
                <h5>With Naive Dropout (p=0.5) on Recurrent Connections</h5>
                <p>
                  After 15 time steps, information survival: <M>{`(0.5)^{15} \\approx 0.003\\%`}</M>
                </p>
                <p>
                  The model has effectively forgotten "cat" and might predict random pronouns
                  or nouns: <strong>"she"</strong>, <strong>"they"</strong>, or <strong>"dog"</strong>.
                </p>
                <div className="memory-state">
                  <span className="memory-label">Memory at prediction:</span>
                  <span className="memory-content" style={{ color: EQUATION_COLORS.red }}>
                    [subject: ???, gender: ???, number: ???]
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="technique-tag">
            <span className="tag narrative">Narrative Learning</span>
          </div>
        </section>

        {/* Section 3.3: Reflection Checkpoint */}
        <section className="content-section">
          <h2>Reflection Checkpoint</h2>

          <div className="reflection-box">
            <h3>Before You See the Solution...</h3>
            <p>
              You now understand the problem: standard dropout destroys RNN memory by applying
              different random masks at each time step, causing information to decay exponentially.
            </p>
            <p>
              <strong>Challenge:</strong> Take a moment to hypothesize — how might you modify
              dropout to work with RNNs? What constraint would you add?
            </p>

            <div className="hypothesis-input">
              <label htmlFor="hypothesis">Write your hypothesis (2-3 sentences):</label>
              <textarea
                id="hypothesis"
                value={hypothesis}
                onChange={(e) => setHypothesis(e.target.value)}
                placeholder="I think dropout could work with RNNs if..."
                rows={4}
              />
            </div>

            <div className="hypothesis-actions">
              <button
                className="hint-button"
                onClick={() => setShowHypothesisHint(!showHypothesisHint)}
              >
                {showHypothesisHint ? 'Hide Hint' : 'Need a Hint?'}
              </button>
            </div>

            {showHypothesisHint && (
              <div className="hint-box">
                <h4>Hint</h4>
                <p>
                  Think about <em>which</em> connections are causing the problem. The issue isn't
                  dropout itself — it's <em>where</em> dropout is applied. What if you could keep
                  the benefits of dropout while protecting the memory pathway?
                </p>
              </div>
            )}

            {hypothesis.length > 20 && (
              <div className="hypothesis-feedback">
                <p>
                  <strong>Great thinking!</strong> In Module 4, we'll reveal the elegant solution
                  that Zaremba et al. discovered. You might be surprised how simple it is!
                </p>
              </div>
            )}
          </div>

          <div className="technique-tag">
            <span className="tag metacognition">Metacognition</span>
            <span className="tag self-reg">Self-Regulation</span>
          </div>
        </section>

        {/* Key Takeaways */}
        <section className="content-section">
          <h2>Key Takeaways</h2>
          <ul className="takeaways">
            <li>
              <strong>Standard dropout</strong> randomly zeros activations and scales remaining
              values: <M>{`D(x) = m \\odot x \\cdot \\frac{1}{1-p}`}</M>
            </li>
            <li>
              <strong>Naive application</strong> to RNN recurrent connections causes exponential
              information decay: <M>{`(1-p)^T`}</M> survival after <M>{`T`}</M> steps
            </li>
            <li>
              <strong>The core problem:</strong> different dropout masks at each time step
              scramble the hidden state, destroying long-term memory
            </li>
            <li>
              <strong>The result:</strong> RNNs with naive dropout cannot learn dependencies
              spanning more than a few time steps
            </li>
            <li>
              <strong>Coming up:</strong> In Module 4, we'll learn the correct way to apply
              dropout to LSTMs while preserving memory
            </li>
          </ul>
        </section>

        {/* Looking Ahead */}
        <section className="content-section">
          <h2>Looking Ahead</h2>
          <div className="key-insight">
            <h3>The Solution Preview</h3>
            <p>
              The key insight from Zaremba et al. (2014) is surprisingly elegant: <strong>apply
              dropout only to non-recurrent connections</strong>. This means:
            </p>
            <ul>
              <li>Dropout on inputs <M>{`x_t`}</M> ✓</li>
              <li>Dropout between LSTM layers ✓</li>
              <li>Dropout on outputs ✓</li>
              <li>Dropout on recurrent connections <M>{`h_{t-1}`}</M> ✗</li>
            </ul>
            <p>
              In the next module, we'll see exactly how this works and why it's so effective.
            </p>
          </div>
        </section>
      </div>

      {/* Module Actions */}
      <div className="module-actions">
        {!isComplete ? (
          <button
            className="complete-button"
            onClick={() => markModuleComplete(3)}
          >
            Mark as Complete
          </button>
        ) : (
          <span className="completed-badge">✓ Completed</span>
        )}
      </div>

      {/* Navigation */}
      <nav className="module-nav">
        <Link to="/module/2" className="nav-link prev">
          ← Module 2: LSTM Architecture
        </Link>
        <Link to="/module/4" className="nav-link next">
          Module 4: The Zaremba Solution →
        </Link>
      </nav>
    </div>
  );
}
