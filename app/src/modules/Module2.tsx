import { Link } from 'react-router-dom';
import { M, EquationWithLegend, EQUATION_COLORS } from '../components';
import { useProgressStore } from '../store/progress';

export function Module2() {
  const { markModuleComplete, modules } = useProgressStore();
  const isComplete = modules[2]?.completed;

  return (
    <div className="module-page">
      <header className="module-header">
        <span className="module-badge">Module 2</span>
        <h1>Understanding LSTM Architecture</h1>
        <p className="module-description">
          Complete breakdown of LSTM equations with color-coded notation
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
              Explain the vanishing gradient problem and why it affects RNNs
            </li>
            <li>
              <span className="goal-icon">✓</span>
              Identify the four main components of an LSTM cell
            </li>
            <li>
              <span className="goal-icon">✓</span>
              Understand and interpret each of the 6 LSTM equations
            </li>
            <li>
              <span className="goal-icon">✓</span>
              Describe how information flows through an LSTM at each time step
            </li>
          </ul>
          <div className="technique-tag">
            <span className="tag goals">Setting Goals</span>
          </div>
        </section>

        {/* Section 2.1: Vanishing Gradient Problem */}
        <section className="content-section">
          <h2>The Vanishing Gradient Problem</h2>

          <p>
            Before we dive into LSTMs, we need to understand the fundamental problem they were designed to solve.
            Standard RNNs suffer from the <strong>vanishing gradient problem</strong> when learning long-term dependencies.
          </p>

          <div className="concept-card">
            <h3>What Goes Wrong?</h3>
            <p>
              When training an RNN, gradients are backpropagated through time. At each time step, gradients are
              multiplied by the recurrent weight matrix. If these weights are small (less than 1), the gradients
              <strong> shrink exponentially</strong> as they flow backward through time.
            </p>

            <div className="gradient-visualization">
              <div className="gradient-step">
                <span className="step-label">t = T</span>
                <div className="gradient-bar" style={{ width: '100%', background: EQUATION_COLORS.green }}></div>
                <span className="gradient-value">Gradient: 1.0</span>
              </div>
              <div className="gradient-step">
                <span className="step-label">t = T-5</span>
                <div className="gradient-bar" style={{ width: '60%', background: EQUATION_COLORS.lime }}></div>
                <span className="gradient-value">Gradient: 0.6</span>
              </div>
              <div className="gradient-step">
                <span className="step-label">t = T-10</span>
                <div className="gradient-bar" style={{ width: '30%', background: EQUATION_COLORS.orange }}></div>
                <span className="gradient-value">Gradient: 0.3</span>
              </div>
              <div className="gradient-step">
                <span className="step-label">t = T-20</span>
                <div className="gradient-bar" style={{ width: '5%', background: EQUATION_COLORS.red }}></div>
                <span className="gradient-value">Gradient: 0.05</span>
              </div>
            </div>

            <p>
              After just 20 time steps, the gradient has nearly vanished! This means the network cannot learn
              dependencies that span more than a few time steps.
            </p>
          </div>

          <div className="key-insight">
            <h3>The LSTM Solution</h3>
            <p>
              LSTMs solve this by introducing a <strong>cell state</strong> — a "highway" that allows
              gradients to flow unchanged across many time steps. Gates control what information enters,
              leaves, and persists in this cell state.
            </p>
          </div>

          <div className="technique-tag">
            <span className="tag constructivism">Constructivism</span>
            <span className="tag active">Active Learning</span>
          </div>
        </section>

        {/* Section 2.2: LSTM Cell Architecture */}
        <section className="content-section">
          <h2>The LSTM Cell: A Memory Machine</h2>

          <p>
            The LSTM introduces a <strong>cell state</strong> <M>{`c_t`}</M> that acts as a "conveyor belt"
            carrying information across time steps, regulated by three gates.
          </p>

          <div className="lstm-diagram">
            <pre className="architecture-diagram">
{`┌─────────────────────────────────────────────────────────────────┐
│                          LSTM Cell                               │
│                                                                   │
│    ┌─────────────┐   ┌─────────────┐   ┌─────────────┐          │
│    │   Forget    │   │    Input    │   │   Output    │          │
│    │    Gate     │   │    Gate     │   │    Gate     │          │
│    │    (f_t)    │   │    (i_t)    │   │    (o_t)    │          │
│    └──────┬──────┘   └──────┬──────┘   └──────┬──────┘          │
│           │                 │                  │                 │
│           │          ┌──────┴──────┐          │                 │
│           │          │  Candidate  │          │                 │
│           │          │ Cell State  │          │                 │
│           │          │   (c̃_t)    │          │                 │
│           │          └──────┬──────┘          │                 │
│           │                 │                  │                 │
│    ───────┴─────────────────┴──────────────────┴─────────────   │
│                             │                                    │
│                     Cell State (c_t)                            │
│                             │                                    │
│                     Hidden State (h_t)                          │
│                             │                                    │
└─────────────────────────────┴───────────────────────────────────┘
                              │
                         Output to
                      next layer/timestep`}
            </pre>
          </div>

          <h3>The Four Components</h3>

          <div className="components-grid">
            <div className="component-card forget">
              <h4 style={{ color: EQUATION_COLORS.red }}>Forget Gate (f_t)</h4>
              <p>
                Decides what information to <strong>discard</strong> from the cell state.
                Outputs values between 0 (forget completely) and 1 (keep entirely).
              </p>
            </div>

            <div className="component-card input">
              <h4 style={{ color: EQUATION_COLORS.green }}>Input Gate (i_t)</h4>
              <p>
                Decides which values to <strong>update</strong>. Controls how much of the
                new candidate values should be added to the cell state.
              </p>
            </div>

            <div className="component-card candidate">
              <h4 style={{ color: EQUATION_COLORS.purple }}>Candidate Cell State (c̃_t)</h4>
              <p>
                Creates a vector of <strong>new candidate values</strong> that could be
                added to the cell state. Uses tanh to keep values between -1 and 1.
              </p>
            </div>

            <div className="component-card output">
              <h4 style={{ color: EQUATION_COLORS.cyan }}>Output Gate (o_t)</h4>
              <p>
                Decides what parts of the cell state to <strong>output</strong>.
                Filters the cell state to produce the hidden state.
              </p>
            </div>
          </div>

          <div className="technique-tag">
            <span className="tag multimodal">Multimodal Learning</span>
            <span className="tag scaffolding">Scaffolding</span>
          </div>
        </section>

        {/* Section 2.3: LSTM Equations */}
        <section className="content-section">
          <h2>LSTM Equations: Complete Breakdown</h2>

          <p>
            Now let's examine each equation that defines the LSTM. Pay attention to the color-coded
            elements — they'll help you understand what each part does.
          </p>

          {/* Equation 1: Forget Gate */}
          <div className="equation-section">
            <h3>Equation 1: Forget Gate</h3>
            <p>The forget gate determines what information to discard from the previous cell state:</p>

            <EquationWithLegend
              legend={[
                { symbol: 'f_t', color: EQUATION_COLORS.blue, description: 'Forget gate output (what to discard from cell state)' },
                { symbol: 'W_f', color: EQUATION_COLORS.green, description: 'Weight matrix for current input' },
                { symbol: 'x_t', color: EQUATION_COLORS.orange, description: 'Current input at time step t' },
                { symbol: 'U_f', color: EQUATION_COLORS.purple, description: 'Weight matrix for previous hidden state' },
                { symbol: 'h_{t-1}', color: EQUATION_COLORS.red, description: 'Hidden state from previous time step' },
                { symbol: 'b_f', color: EQUATION_COLORS.gray, description: 'Bias term' },
              ]}
            >
              {`\\blue{f_t} = \\sigma(\\green{W_f} \\cdot \\orange{x_t} + \\purple{U_f} \\cdot \\red{h_{t-1}} + \\gray{b_f})`}
            </EquationWithLegend>

            <div className="examples-box">
              <h4>Examples</h4>

              <div className="example">
                <strong>Example 1 — Language Model:</strong>
                <p>
                  In the sentence "The cat sat on the ___", when predicting the next word, <M>{`f_t`}</M> might
                  output 0.9 for "cat" (keep it, it's the subject) and 0.1 for "The" (forget it, just an article).
                </p>
              </div>

              <div className="example">
                <strong>Example 2 — Stock Prediction:</strong>
                <p>
                  When processing daily stock prices, <M>{`f_t`}</M> might output 0.8 for yesterday's trend
                  but 0.2 for last week's data if recent patterns diverge.
                </p>
              </div>

              <div className="example">
                <strong>Example 3 — Speech Recognition:</strong>
                <p>
                  Processing the word "hello", <M>{`f_t`}</M> might keep the "hel-" sounds (0.95) while
                  discarding silence markers (0.05).
                </p>
              </div>
            </div>
          </div>

          {/* Equation 2: Input Gate */}
          <div className="equation-section">
            <h3>Equation 2: Input Gate</h3>
            <p>The input gate decides which values to update:</p>

            <EquationWithLegend
              legend={[
                { symbol: 'i_t', color: EQUATION_COLORS.blue, description: 'Input gate output (what new info to store)' },
                { symbol: 'W_i', color: EQUATION_COLORS.green, description: 'Weight matrix for current input' },
                { symbol: 'x_t', color: EQUATION_COLORS.orange, description: 'Current input at time step t' },
                { symbol: 'U_i', color: EQUATION_COLORS.purple, description: 'Weight matrix for previous hidden state' },
                { symbol: 'h_{t-1}', color: EQUATION_COLORS.red, description: 'Hidden state from previous time step' },
                { symbol: 'b_i', color: EQUATION_COLORS.gray, description: 'Bias term' },
              ]}
            >
              {`\\blue{i_t} = \\sigma(\\green{W_i} \\cdot \\orange{x_t} + \\purple{U_i} \\cdot \\red{h_{t-1}} + \\gray{b_i})`}
            </EquationWithLegend>

            <div className="examples-box">
              <h4>Examples</h4>

              <div className="example">
                <strong>Example 1 — Sentiment Analysis:</strong>
                <p>
                  Reading "The movie was absolutely ___", <M>{`i_t`}</M> outputs high values (0.9) when encountering
                  "fantastic" or "terrible" — words that strongly indicate sentiment.
                </p>
              </div>

              <div className="example">
                <strong>Example 2 — Machine Translation:</strong>
                <p>
                  Translating "Je mange" (I eat), <M>{`i_t`}</M> outputs 0.85 for "mange" (critical verb)
                  and 0.4 for "Je" (pronoun already captured).
                </p>
              </div>

              <div className="example">
                <strong>Example 3 — Music Generation:</strong>
                <p>
                  Composing a melody, <M>{`i_t`}</M> outputs 0.95 for a key change note but 0.3 for
                  a repeated rhythm pattern.
                </p>
              </div>
            </div>
          </div>

          {/* Equation 3: Candidate Cell State */}
          <div className="equation-section">
            <h3>Equation 3: Candidate Cell State</h3>
            <p>The candidate cell state creates new values that could be added:</p>

            <EquationWithLegend
              legend={[
                { symbol: '\\tilde{c}_t', color: EQUATION_COLORS.blue, description: 'Candidate values to potentially add to cell state' },
                { symbol: 'W_c', color: EQUATION_COLORS.green, description: 'Weight matrix for current input' },
                { symbol: 'x_t', color: EQUATION_COLORS.orange, description: 'Current input at time step t' },
                { symbol: 'U_c', color: EQUATION_COLORS.purple, description: 'Weight matrix for previous hidden state' },
                { symbol: 'h_{t-1}', color: EQUATION_COLORS.red, description: 'Hidden state from previous time step' },
                { symbol: 'b_c', color: EQUATION_COLORS.gray, description: 'Bias term' },
              ]}
            >
              {`\\blue{\\tilde{c}_t} = \\tanh(\\green{W_c} \\cdot \\orange{x_t} + \\purple{U_c} \\cdot \\red{h_{t-1}} + \\gray{b_c})`}
            </EquationWithLegend>

            <div className="examples-box">
              <h4>Examples</h4>

              <div className="example">
                <strong>Example 1 — Language Modeling:</strong>
                <p>
                  For input "The quick brown", <M>{`\\tilde{c}_t`}</M> might encode [-0.8, 0.5, 0.9, ...] representing
                  semantic features like [formality: low, motion: present, color: yes, ...].
                </p>
              </div>

              <div className="example">
                <strong>Example 2 — Time Series:</strong>
                <p>
                  For stock price $150.25, <M>{`\\tilde{c}_t`}</M> might compute [0.7, -0.3, 0.2, ...] encoding
                  [above_average: yes, volatile: somewhat, trending: slightly_up].
                </p>
              </div>

              <div className="example">
                <strong>Example 3 — Text Generation:</strong>
                <p>
                  Processing the word "sunset", <M>{`\\tilde{c}_t`}</M> encodes semantic features
                  [-0.2, 0.95, 0.6, ...] for [time: evening, visual: yes, emotion: calm].
                </p>
              </div>
            </div>
          </div>

          {/* Equation 4: Cell State Update */}
          <div className="equation-section">
            <h3>Equation 4: Cell State Update</h3>
            <p>The cell state is updated by forgetting old information and adding new:</p>

            <EquationWithLegend
              legend={[
                { symbol: 'c_t', color: EQUATION_COLORS.blue, description: 'New cell state' },
                { symbol: 'f_t', color: EQUATION_COLORS.cyan, description: 'Forget gate output (filter for old state)' },
                { symbol: 'c_{t-1}', color: EQUATION_COLORS.magenta, description: 'Previous cell state' },
                { symbol: 'i_t', color: EQUATION_COLORS.lime, description: 'Input gate output (filter for new info)' },
                { symbol: '\\tilde{c}_t', color: EQUATION_COLORS.yellow, description: 'Candidate cell state' },
                { symbol: '\\odot', color: EQUATION_COLORS.gray, description: 'Element-wise (Hadamard) product' },
              ]}
            >
              {`\\blue{c_t} = \\cyan{f_t} \\odot \\mgt{c_{t-1}} + \\lime{i_t} \\odot \\textcolor{#eab308}{\\tilde{c}_t}`}
            </EquationWithLegend>

            <div className="examples-box">
              <h4>Examples</h4>

              <div className="example">
                <strong>Example 1 — Story Understanding:</strong>
                <p>
                  Reading "John went to Paris. He visited the Eiffel Tower."
                </p>
                <ul>
                  <li><M>{`f_t \\odot c_{t-1}`}</M> keeps "John" and "Paris" (0.9 × previous)</li>
                  <li><M>{`i_t \\odot \\tilde{c}_t`}</M> adds "Eiffel Tower" (0.95 × new)</li>
                  <li>Result: <M>{`c_t`}</M> contains [John, Paris, Eiffel Tower]</li>
                </ul>
              </div>

              <div className="example">
                <strong>Example 2 — Dialogue System:</strong>
                <p>
                  Processing "User: Book a flight" → "Bot: Where to?" → "User: NYC"
                </p>
                <ul>
                  <li><M>{`f_t \\odot c_{t-1}`}</M> retains "book flight" intent (0.85)</li>
                  <li><M>{`i_t \\odot \\tilde{c}_t`}</M> adds "NYC" destination (0.92)</li>
                  <li>Result: <M>{`c_t`}</M> contains [intent: book_flight, destination: NYC]</li>
                </ul>
              </div>

              <div className="example">
                <strong>Example 3 — Video Captioning:</strong>
                <p>
                  Frame sequence showing a person walking → sitting
                </p>
                <ul>
                  <li><M>{`f_t \\odot c_{t-1}`}</M> partially forgets "walking" (0.4)</li>
                  <li><M>{`i_t \\odot \\tilde{c}_t`}</M> adds "sitting" (0.9)</li>
                  <li>Result: <M>{`c_t`}</M> transitions from [walking] to [sitting]</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Equation 5: Output Gate */}
          <div className="equation-section">
            <h3>Equation 5: Output Gate</h3>
            <p>The output gate decides what to expose from the cell state:</p>

            <EquationWithLegend
              legend={[
                { symbol: 'o_t', color: EQUATION_COLORS.blue, description: 'Output gate (what to expose from cell state)' },
                { symbol: 'W_o', color: EQUATION_COLORS.green, description: 'Weight matrix for current input' },
                { symbol: 'x_t', color: EQUATION_COLORS.orange, description: 'Current input at time step t' },
                { symbol: 'U_o', color: EQUATION_COLORS.purple, description: 'Weight matrix for previous hidden state' },
                { symbol: 'h_{t-1}', color: EQUATION_COLORS.red, description: 'Hidden state from previous time step' },
                { symbol: 'b_o', color: EQUATION_COLORS.gray, description: 'Bias term' },
              ]}
            >
              {`\\blue{o_t} = \\sigma(\\green{W_o} \\cdot \\orange{x_t} + \\purple{U_o} \\cdot \\red{h_{t-1}} + \\gray{b_o})`}
            </EquationWithLegend>

            <div className="examples-box">
              <h4>Examples</h4>

              <div className="example">
                <strong>Example 1 — Question Answering:</strong>
                <p>
                  For "What color is the sky?", <M>{`o_t`}</M> outputs high values for color-related
                  neurons (0.95) and low for irrelevant features (0.1).
                </p>
              </div>

              <div className="example">
                <strong>Example 2 — Named Entity Recognition:</strong>
                <p>
                  Processing "Apple announced...", <M>{`o_t`}</M> exposes company-related features (0.9)
                  rather than fruit features (0.1).
                </p>
              </div>

              <div className="example">
                <strong>Example 3 — Summarization:</strong>
                <p>
                  Reading a long paragraph, <M>{`o_t`}</M> outputs high (0.85) for main topic neurons
                  and low (0.2) for detail neurons.
                </p>
              </div>
            </div>
          </div>

          {/* Equation 6: Hidden State Output */}
          <div className="equation-section">
            <h3>Equation 6: Hidden State Output</h3>
            <p>Finally, the hidden state is computed by filtering the cell state through the output gate:</p>

            <EquationWithLegend
              legend={[
                { symbol: 'h_t', color: EQUATION_COLORS.blue, description: 'Hidden state output (passed to next layer/timestep)' },
                { symbol: 'o_t', color: EQUATION_COLORS.cyan, description: 'Output gate (filter)' },
                { symbol: 'c_t', color: EQUATION_COLORS.magenta, description: 'Current cell state' },
                { symbol: '\\tanh', color: EQUATION_COLORS.gray, description: 'Squashes cell state to [-1, 1]' },
              ]}
            >
              {`\\blue{h_t} = \\cyan{o_t} \\odot \\tanh(\\mgt{c_t})`}
            </EquationWithLegend>

            <div className="examples-box">
              <h4>Examples</h4>

              <div className="example">
                <strong>Example 1 — Next Word Prediction:</strong>
                <p>
                  Cell state contains [subject: cat, action: sitting, location: mat]. Output gate filters to
                  expose only [subject, action] → <M>{`h_t`}</M> feeds into softmax for word prediction.
                </p>
              </div>

              <div className="example">
                <strong>Example 2 — Sequence Classification:</strong>
                <p>
                  Cell state accumulated over entire sentence. Final <M>{`h_t`}</M> is a compressed
                  representation used for sentiment classification.
                </p>
              </div>

              <div className="example">
                <strong>Example 3 — Encoder-Decoder:</strong>
                <p>
                  Final <M>{`h_t`}</M> from encoder becomes the "context vector" that decoder uses
                  to generate translations.
                </p>
              </div>
            </div>
          </div>

          <div className="technique-tag">
            <span className="tag cognitive">Cognitive Load</span>
            <span className="tag multimodal">Multimodal Learning</span>
          </div>
        </section>

        {/* Section 2.4: Knowledge Check */}
        <section className="content-section">
          <h2>Knowledge Check</h2>

          <div className="concept-card">
            <h3>Quick Review Questions</h3>
            <p>Test your understanding of the LSTM architecture:</p>

            <div className="review-questions">
              <div className="question">
                <strong>1. Why do standard RNNs struggle with long sequences?</strong>
                <p className="hint">Think about what happens to gradients during backpropagation through time.</p>
              </div>

              <div className="question">
                <strong>2. What are the three gates in an LSTM, and what does each do?</strong>
                <p className="hint">Each gate controls a different aspect of information flow.</p>
              </div>

              <div className="question">
                <strong>3. What's the difference between the cell state (<M>{`c_t`}</M>) and the hidden state (<M>{`h_t`}</M>)?</strong>
                <p className="hint">Consider: which one is the "long-term memory" and which is the "output"?</p>
              </div>

              <div className="question">
                <strong>4. Why does the cell state update equation use element-wise multiplication (<M>{`\\odot`}</M>)?</strong>
                <p className="hint">Think about how gates filter information.</p>
              </div>
            </div>
          </div>

          <div className="key-insight">
            <h3>Key Takeaway</h3>
            <p>
              The LSTM's gated architecture allows it to learn when to remember and when to forget.
              The cell state provides a direct path for gradients to flow, solving the vanishing gradient problem.
              In the next module, we'll see why this architecture makes applying dropout tricky —
              and how to do it correctly.
            </p>
          </div>

          <div className="technique-tag">
            <span className="tag active">Active Learning</span>
            <span className="tag feedback">Feedback</span>
          </div>
        </section>

        {/* Key Takeaways */}
        <section className="content-section">
          <h2>Key Takeaways</h2>
          <ul className="takeaways">
            <li>
              <strong>Vanishing gradients</strong> prevent standard RNNs from learning long-term dependencies
            </li>
            <li>
              <strong>LSTMs</strong> solve this with a cell state that acts as a gradient "highway"
            </li>
            <li>
              <strong>Three gates</strong> (forget, input, output) control information flow
            </li>
            <li>
              <strong>The cell state update</strong> selectively forgets old info and adds new info
            </li>
            <li>
              <strong>The hidden state</strong> is a filtered version of the cell state for output
            </li>
          </ul>
        </section>
      </div>

      {/* Module Actions */}
      <div className="module-actions">
        {!isComplete ? (
          <button
            className="complete-button"
            onClick={() => markModuleComplete(2)}
          >
            Mark as Complete
          </button>
        ) : (
          <span className="completed-badge">✓ Completed</span>
        )}
      </div>

      {/* Navigation */}
      <nav className="module-nav">
        <Link to="/module/1" className="nav-link prev">
          ← Module 1: The Overfitting Problem
        </Link>
        <Link to="/module/3" className="nav-link next">
          Module 3: The Dropout Dilemma →
        </Link>
      </nav>
    </div>
  );
}
