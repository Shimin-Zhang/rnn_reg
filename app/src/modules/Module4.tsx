import { useState } from 'react';
import { Link } from 'react-router-dom';
import { M, EquationWithLegend, EQUATION_COLORS, Code } from '../components';
import { useProgressStore } from '../store/progress';

export function Module4() {
  const { markModuleComplete, modules } = useProgressStore();
  const isComplete = modules[4]?.completed;

  // Code exercise state
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div className="module-page">
      <header className="module-header">
        <span className="module-badge">Module 4</span>
        <h1>The Zaremba Solution</h1>
        <p className="module-description">
          Correct dropout for LSTMs: where to apply it and where NOT to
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
              State the key principle of Zaremba et al.'s dropout regularization
            </li>
            <li>
              <span className="goal-icon">✓</span>
              Write the modified LSTM equations with correct dropout placement
            </li>
            <li>
              <span className="goal-icon">✓</span>
              Explain why dropout on recurrent connections destroys memory
            </li>
            <li>
              <span className="goal-icon">✓</span>
              Apply dropout correctly to multi-layer LSTM architectures
            </li>
          </ul>
          <div className="technique-tag">
            <span className="tag goals">Setting Goals</span>
          </div>
        </section>

        {/* Section 4.1: The Core Innovation */}
        <section className="content-section">
          <h2>The Core Innovation</h2>

          <div className="key-insight highlight">
            <h3>The Zaremba Principle</h3>
            <p>
              <strong>Apply dropout ONLY to non-recurrent connections.</strong>
            </p>
            <p>
              This single principle is the key insight from the 2014 paper. It sounds simple,
              but it makes all the difference for successful LSTM regularization.
            </p>
          </div>

          <p>
            In Module 3, we saw how naive dropout destroys RNN memory by applying random masks
            to the recurrent connection <M>{`h_{t-1}`}</M>. Zaremba et al. discovered that
            you can get all the benefits of dropout regularization by applying it only to:
          </p>

          <ul className="benefits-list">
            <li><strong>Inputs</strong> — Apply dropout to <M>{`x_t`}</M></li>
            <li><strong>Between layers</strong> — Apply dropout between LSTM layers in deep networks</li>
            <li><strong>Outputs</strong> — Apply dropout before the final projection layer</li>
          </ul>

          <p>
            But <strong>never</strong> apply dropout to the recurrent connection <M>{`h_{t-1}`}</M> within
            a layer. This preserves the LSTM's ability to carry information across time steps.
          </p>

          <div className="technique-tag">
            <span className="tag active">Active Learning</span>
            <span className="tag constructivism">Constructivism</span>
          </div>
        </section>

        {/* Section 4.2: Modified LSTM Equations */}
        <section className="content-section">
          <h2>Modified LSTM Equations with Dropout</h2>

          <p>
            Here are the LSTM equations modified to include the dropout operator <M>{`D`}</M>.
            Notice where <M>{`D`}</M> appears — and more importantly, where it <em>doesn't</em>.
          </p>

          {/* Modified Forget Gate */}
          <div className="equation-section">
            <h3>Modified Forget Gate</h3>

            <EquationWithLegend
              legend={[
                { symbol: 'f_t', color: EQUATION_COLORS.blue, description: 'Forget gate output' },
                { symbol: 'D(x_t)', color: EQUATION_COLORS.red, description: 'Dropout applied to INPUT' },
                { symbol: 'h_{t-1}', color: EQUATION_COLORS.green, description: 'NO dropout on recurrent connection' },
              ]}
            >
              {`\\blue{f_t} = \\sigma(W_f \\cdot \\red{D(x_t)} + U_f \\cdot \\green{h_{t-1}} + b_f)`}
            </EquationWithLegend>
          </div>

          {/* Modified Input Gate */}
          <div className="equation-section">
            <h3>Modified Input Gate</h3>

            <EquationWithLegend
              legend={[
                { symbol: 'i_t', color: EQUATION_COLORS.blue, description: 'Input gate output' },
                { symbol: 'D(x_t)', color: EQUATION_COLORS.red, description: 'Dropout applied to INPUT' },
                { symbol: 'h_{t-1}', color: EQUATION_COLORS.green, description: 'NO dropout on recurrent connection' },
              ]}
            >
              {`\\blue{i_t} = \\sigma(W_i \\cdot \\red{D(x_t)} + U_i \\cdot \\green{h_{t-1}} + b_i)`}
            </EquationWithLegend>
          </div>

          {/* Modified Candidate Cell State */}
          <div className="equation-section">
            <h3>Modified Candidate Cell State</h3>

            <EquationWithLegend
              legend={[
                { symbol: '\\tilde{c}_t', color: EQUATION_COLORS.blue, description: 'Candidate cell state' },
                { symbol: 'D(x_t)', color: EQUATION_COLORS.red, description: 'Dropout applied to INPUT' },
                { symbol: 'h_{t-1}', color: EQUATION_COLORS.green, description: 'NO dropout on recurrent connection' },
              ]}
            >
              {`\\blue{\\tilde{c}_t} = \\tanh(W_c \\cdot \\red{D(x_t)} + U_c \\cdot \\green{h_{t-1}} + b_c)`}
            </EquationWithLegend>
          </div>

          {/* Modified Output Gate */}
          <div className="equation-section">
            <h3>Modified Output Gate</h3>

            <EquationWithLegend
              legend={[
                { symbol: 'o_t', color: EQUATION_COLORS.blue, description: 'Output gate output' },
                { symbol: 'D(x_t)', color: EQUATION_COLORS.red, description: 'Dropout applied to INPUT' },
                { symbol: 'h_{t-1}', color: EQUATION_COLORS.green, description: 'NO dropout on recurrent connection' },
              ]}
            >
              {`\\blue{o_t} = \\sigma(W_o \\cdot \\red{D(x_t)} + U_o \\cdot \\green{h_{t-1}} + b_o)`}
            </EquationWithLegend>
          </div>

          <div className="pattern-highlight">
            <h4>The Pattern</h4>
            <p>
              In every equation: <span style={{ color: EQUATION_COLORS.red }}><M>{`D(x_t)`}</M></span> (dropout on input)
              but <span style={{ color: EQUATION_COLORS.green }}><M>{`h_{t-1}`}</M></span> remains untouched.
            </p>
          </div>

          <div className="technique-tag">
            <span className="tag scaffolding">Scaffolding</span>
            <span className="tag cognitive">Cognitive Load</span>
          </div>
        </section>

        {/* Section 4.3: Visual Comparison */}
        <section className="content-section">
          <h2>Visualizing the Difference</h2>

          <p>
            The difference between naive and correct dropout placement is best understood visually.
            Compare these two approaches:
          </p>

          <div className="comparison-diagrams">
            <div className="diagram-wrong">
              <h4 style={{ color: EQUATION_COLORS.red }}>Wrong: Naive Dropout</h4>
              <pre className="architecture-diagram">
{`    x_t ─────────┐
                 │
    ┌────────────┴────────┐
    │        LSTM         │
    └────────────┬────────┘
                 │
    h_{t-1} ─[D]─┘
         ↑
    DROPOUT HERE
    (DESTROYS MEMORY!)`}
              </pre>
              <p className="diagram-caption">
                Dropout on <M>{`h_{t-1}`}</M> corrupts the memory pathway.
                Information decays exponentially: <M>{`(1-p)^T`}</M> after T steps.
              </p>
            </div>

            <div className="diagram-correct">
              <h4 style={{ color: EQUATION_COLORS.green }}>Correct: Zaremba Dropout</h4>
              <pre className="architecture-diagram">
{`    x_t ──[D]──┐
               │
    ┌──────────┴──────────┐
    │        LSTM         │
    └──────────┬──────────┘
               │
    h_{t-1} ───┘
         ↑
    NO DROPOUT HERE
    (PRESERVES MEMORY!)`}
              </pre>
              <p className="diagram-caption">
                Dropout on <M>{`x_t`}</M> regularizes without corrupting memory.
                Long-term dependencies are preserved.
              </p>
            </div>
          </div>

          <div className="technique-tag">
            <span className="tag multimodal">Multimodal Learning</span>
          </div>
        </section>

        {/* Section 4.4: Multi-Layer LSTM */}
        <section className="content-section">
          <h2>Multi-Layer LSTM with Dropout</h2>

          <p>
            For deep LSTMs with multiple layers, dropout is applied <strong>between layers</strong>
            but still NOT on recurrent connections within each layer.
          </p>

          <div className="equation-section">
            <h3>General Formula for Layer l</h3>

            <EquationWithLegend
              legend={[
                { symbol: 'h_t^{l}', color: EQUATION_COLORS.blue, description: 'Hidden state at layer l, time t' },
                { symbol: 'D(h_t^{l-1})', color: EQUATION_COLORS.red, description: 'Dropout on input FROM previous layer' },
                { symbol: 'h_{t-1}^{l}', color: EQUATION_COLORS.green, description: 'NO dropout on recurrent from same layer' },
              ]}
            >
              {`\\blue{h_t^{l}} = \\text{LSTM}^{l}(\\red{D(h_t^{l-1})}, \\green{h_{t-1}^{l}})`}
            </EquationWithLegend>
          </div>

          <div className="multilayer-diagram">
            <h4>4-Layer LSTM Architecture (as in the paper)</h4>
            <pre className="architecture-diagram">
{`Input: x_t
    │
   [D]  ← Dropout on input
    │
┌───┴───┐
│LSTM L1│ ──→ h_{t-1}^1 (NO dropout)
└───┬───┘
    │
   [D]  ← Dropout between layers
    │
┌───┴───┐
│LSTM L2│ ──→ h_{t-1}^2 (NO dropout)
└───┬───┘
    │
   [D]  ← Dropout between layers
    │
┌───┴───┐
│LSTM L3│ ──→ h_{t-1}^3 (NO dropout)
└───┬───┘
    │
   [D]  ← Dropout between layers
    │
┌───┴───┐
│LSTM L4│ ──→ h_{t-1}^4 (NO dropout)
└───┬───┘
    │
   [D]  ← Dropout before output
    │
  Output`}
            </pre>
          </div>

          <div className="examples-box">
            <h4>Examples of Correct Dropout Placement</h4>

            <div className="example">
              <strong>Example 1 — 2-Layer LSTM:</strong>
              <div className="example-equations">
                <p>Layer 1: <M>{`h_t^1 = \\text{LSTM}^1(D(x_t), h_{t-1}^1)`}</M></p>
                <p>Layer 2: <M>{`h_t^2 = \\text{LSTM}^2(D(h_t^1), h_{t-1}^2)`}</M></p>
              </div>
              <p className="example-insight">
                Dropout is applied to <M>{`x_t`}</M> and <M>{`h_t^1`}</M> (vertical connections),
                but NOT to <M>{`h_{t-1}^1`}</M> or <M>{`h_{t-1}^2`}</M> (horizontal connections).
              </p>
            </div>

            <div className="example">
              <strong>Example 2 — 4-Layer LSTM (Paper Configuration):</strong>
              <div className="example-lists">
                <div className="list-column">
                  <p><strong>Dropout applied to:</strong></p>
                  <ul>
                    <li><M>{`x_t`}</M> (input)</li>
                    <li><M>{`h_t^1`}</M> (L1 → L2)</li>
                    <li><M>{`h_t^2`}</M> (L2 → L3)</li>
                    <li><M>{`h_t^3`}</M> (L3 → L4)</li>
                    <li><M>{`h_t^4`}</M> (L4 → output)</li>
                  </ul>
                </div>
                <div className="list-column">
                  <p><strong>NO dropout on:</strong></p>
                  <ul>
                    <li><M>{`h_{t-1}^1`}</M></li>
                    <li><M>{`h_{t-1}^2`}</M></li>
                    <li><M>{`h_{t-1}^3`}</M></li>
                    <li><M>{`h_{t-1}^4`}</M></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="example">
              <strong>Example 3 — Output Layer:</strong>
              <div className="example-equations">
                <p>Final output: <M>{`y_t = \\text{softmax}(W_y \\cdot D(h_t^L) + b_y)`}</M></p>
              </div>
              <p className="example-insight">
                Dropout is also applied before the final projection layer, helping prevent
                co-adaptation of the output neurons.
              </p>
            </div>
          </div>

          <div className="technique-tag">
            <span className="tag scaffolding">Scaffolding</span>
            <span className="tag constructivism">Constructivism</span>
          </div>
        </section>

        {/* Section 4.5: Code Implementation */}
        <section className="content-section">
          <h2>Hands-On: PyTorch Implementation</h2>

          <p>
            Let's see how to implement this correctly in PyTorch. The key is understanding
            where to place dropout layers in your model.
          </p>

          <div className="code-exercise">
            <h4>Implementation Pattern</h4>

            <Code language="python" title="LSTM with Correct Dropout (PyTorch)">
{`import torch
import torch.nn as nn

class LSTMWithDropout(nn.Module):
    def __init__(self, vocab_size, embed_size, hidden_size,
                 num_layers, dropout_prob=0.5):
        super().__init__()

        self.embedding = nn.Embedding(vocab_size, embed_size)

        # Dropout on input embeddings
        self.input_dropout = nn.Dropout(dropout_prob)

        # LSTM with dropout BETWEEN layers (not on recurrent)
        # PyTorch's dropout param applies dropout between layers
        self.lstm = nn.LSTM(
            input_size=embed_size,
            hidden_size=hidden_size,
            num_layers=num_layers,
            dropout=dropout_prob if num_layers > 1 else 0,
            batch_first=True
        )

        # Dropout before output projection
        self.output_dropout = nn.Dropout(dropout_prob)
        self.fc = nn.Linear(hidden_size, vocab_size)

    def forward(self, x, hidden=None):
        # x shape: (batch_size, seq_length)

        # 1. Embed and apply input dropout
        embedded = self.embedding(x)
        embedded = self.input_dropout(embedded)  # D(x_t)

        # 2. Pass through LSTM
        # PyTorch handles between-layer dropout internally
        # Recurrent connections are NOT dropped (correct!)
        output, hidden = self.lstm(embedded, hidden)

        # 3. Apply dropout before output projection
        output = self.output_dropout(output)  # D(h_t^L)

        # 4. Project to vocabulary
        logits = self.fc(output)

        return logits, hidden`}
            </Code>

            <div className="code-explanation">
              <h4>Key Points</h4>
              <ul>
                <li>
                  <strong>Line 12-13:</strong> <code>input_dropout</code> applies <M>{`D(x_t)`}</M>
                </li>
                <li>
                  <strong>Line 17:</strong> PyTorch's <code>dropout</code> parameter applies dropout
                  <em> between</em> layers, not on recurrent connections — exactly what we want!
                </li>
                <li>
                  <strong>Line 22-23:</strong> <code>output_dropout</code> applies <M>{`D(h_t^L)`}</M>
                  before the final projection
                </li>
              </ul>
            </div>
          </div>

          <div className="warning-box">
            <h4>Common Mistake</h4>
            <p>
              Don't manually apply dropout to the hidden state when passing it between time steps!
              If you're implementing a custom LSTM loop, make sure you only apply dropout to the
              <em> vertical</em> connections (between layers), never to the <em>horizontal</em>
              connections (same layer, across time).
            </p>
          </div>

          <div className="exercise-prompt">
            <h4>Exercise: Verify Your Understanding</h4>
            <p>Consider this code snippet:</p>
            <Code language="python" title="Is this correct?">
{`# Inside a training loop
for t in range(seq_length):
    h_t, c_t = lstm_cell(x[:, t], (h_prev, c_prev))
    h_prev = dropout(h_t)  # <-- Is this correct?
    c_prev = c_t`}
            </Code>

            <div className="exercise-answer">
              <button
                className="reveal-button"
                onClick={() => setShowSolution(!showSolution)}
              >
                {showSolution ? 'Hide Answer' : 'Reveal Answer'}
              </button>

              {showSolution && (
                <div className="answer-content">
                  <p><strong>No, this is WRONG!</strong></p>
                  <p>
                    This applies dropout to <M>{`h_t`}</M> before it becomes <M>{`h_{t-1}`}</M>
                    for the next time step. This is exactly the naive approach that destroys memory.
                  </p>
                  <p><strong>Correct approach:</strong></p>
                  <Code language="python" title="Correct implementation">
{`# Inside a training loop
for t in range(seq_length):
    x_dropped = dropout(x[:, t])  # Dropout on INPUT only
    h_t, c_t = lstm_cell(x_dropped, (h_prev, c_prev))
    h_prev = h_t  # NO dropout on recurrent connection
    c_prev = c_t`}
                  </Code>
                </div>
              )}
            </div>
          </div>

          <div className="technique-tag">
            <span className="tag active">Active Learning</span>
            <span className="tag constructivism">Constructivism</span>
          </div>
        </section>

        {/* Section 4.6: Why This Works */}
        <section className="content-section">
          <h2>Why This Works</h2>

          <div className="concept-card">
            <h3>The Intuition</h3>
            <p>
              Dropout on non-recurrent connections still provides regularization because:
            </p>
            <ul>
              <li>
                <strong>Input dropout</strong> prevents the model from relying too heavily on any
                single input feature
              </li>
              <li>
                <strong>Between-layer dropout</strong> prevents co-adaptation between layers,
                forcing each layer to learn robust representations
              </li>
              <li>
                <strong>Output dropout</strong> prevents the final classifier from overfitting
                to specific hidden state patterns
              </li>
            </ul>
            <p>
              Meanwhile, the recurrent connections remain intact, allowing the LSTM to maintain
              its long-term memory capability.
            </p>
          </div>

          <div className="key-insight">
            <h3>Quote from the Paper</h3>
            <blockquote>
              "The main idea is to apply the dropout operator only to the non-recurrent connections...
              By not using dropout on the recurrent connections, the LSTM can benefit from dropout
              regularization without sacrificing its valuable memorization ability."
            </blockquote>
            <p className="quote-citation">— Zaremba, Sutskever & Vinyals, 2014</p>
          </div>

          <div className="technique-tag">
            <span className="tag metacognition">Metacognition</span>
          </div>
        </section>

        {/* Key Takeaways */}
        <section className="content-section">
          <h2>Key Takeaways</h2>
          <ul className="takeaways">
            <li>
              <strong>The Zaremba Principle:</strong> Apply dropout only to non-recurrent connections
            </li>
            <li>
              <strong>Where to apply dropout:</strong> inputs (<M>{`x_t`}</M>), between layers,
              and before outputs
            </li>
            <li>
              <strong>Where NOT to apply:</strong> recurrent connections (<M>{`h_{t-1}`}</M>)
              within the same layer
            </li>
            <li>
              <strong>PyTorch's LSTM:</strong> The <code>dropout</code> parameter correctly applies
              dropout between layers, not on recurrent connections
            </li>
            <li>
              <strong>The result:</strong> Effective regularization while preserving long-term memory
            </li>
          </ul>
        </section>

        {/* Looking Ahead */}
        <section className="content-section">
          <h2>Looking Ahead</h2>
          <div className="key-insight">
            <h3>Next Up: Experimental Results</h3>
            <p>
              In Module 5, we'll examine the experimental results from the paper:
            </p>
            <ul>
              <li>How much does correct dropout improve perplexity?</li>
              <li>What dropout rates work best?</li>
              <li>How does a single dropout model compare to an ensemble?</li>
            </ul>
            <p>
              You'll see concrete numbers that demonstrate the power of this simple but elegant solution.
            </p>
          </div>
        </section>
      </div>

      {/* Module Actions */}
      <div className="module-actions">
        {!isComplete ? (
          <button
            className="complete-button"
            onClick={() => markModuleComplete(4)}
          >
            Mark as Complete
          </button>
        ) : (
          <span className="completed-badge">✓ Completed</span>
        )}
      </div>

      {/* Navigation */}
      <nav className="module-nav">
        <Link to="/module/3" className="nav-link prev">
          ← Module 3: The Dropout Dilemma
        </Link>
        <Link to="/module/5" className="nav-link next">
          Module 5: Experimental Results →
        </Link>
      </nav>
    </div>
  );
}
