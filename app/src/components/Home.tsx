import { Link } from 'react-router-dom';
import { useProgressStore } from '../store/progress';
import { EquationWithLegend, EQUATION_COLORS } from './Math';
import { Code } from './Code';

export function Home() {
  const { modules, getCompletionPercentage } = useProgressStore();
  const completion = getCompletionPercentage();

  return (
    <div className="home">
      <section className="hero">
        <h1>Recurrent Neural Network Regularization</h1>
        <p className="lead">
          Master the art of applying dropout to LSTMs through this interactive course
          based on the influential 2014 paper by Zaremba, Sutskever & Vinyals.
        </p>

        <EquationWithLegend
          legend={[
            { symbol: 'h_t', color: EQUATION_COLORS.orange, description: 'Hidden state output' },
            { symbol: 'o_t', color: EQUATION_COLORS.cyan, description: 'Output gate' },
            { symbol: 'c_t', color: EQUATION_COLORS.purple, description: 'Cell state' },
          ]}
        >
          {`\\textcolor{#f97316}{h_t} = \\textcolor{#06b6d4}{o_t} \\odot \\tanh(\\textcolor{#a855f7}{c_t})`}
        </EquationWithLegend>

        <Link to="/module/1" className="cta-button">
          {completion > 0 ? 'Continue Learning' : 'Start Learning'}
        </Link>
      </section>

      <section className="overview">
        <h2>What You'll Learn</h2>
        <div className="learning-grid">
          <div className="learning-card">
            <h3>LSTM Architecture</h3>
            <p>Understand the mathematical foundations of Long Short-Term Memory networks and their gating mechanisms.</p>
          </div>
          <div className="learning-card">
            <h3>The Dropout Problem</h3>
            <p>Learn why standard dropout fails with RNNs and corrupts long-term memory.</p>
          </div>
          <div className="learning-card">
            <h3>The Solution</h3>
            <p>Master the correct way to apply dropout: only to non-recurrent connections.</p>
          </div>
          <div className="learning-card">
            <h3>Practical Skills</h3>
            <p>Implement regularized LSTMs for language modeling, translation, and more.</p>
          </div>
        </div>
      </section>

      <section className="code-preview">
        <h2>Interactive Code Examples</h2>
        <p>Learn by doing with syntax-highlighted code examples you can copy and run:</p>
        <Code language="python" title="LSTM with Dropout (PyTorch)">
{`import torch.nn as nn

class RegularizedLSTM(nn.Module):
    def __init__(self, input_size, hidden_size, dropout=0.5):
        super().__init__()
        self.lstm = nn.LSTM(input_size, hidden_size,
                           dropout=dropout, batch_first=True)
        self.dropout = nn.Dropout(dropout)

    def forward(self, x):
        # Dropout applied to non-recurrent connections
        output, (h_n, c_n) = self.lstm(x)
        return self.dropout(output)`}
        </Code>
      </section>

      <section className="modules-overview">
        <h2>Course Modules</h2>
        <div className="module-grid">
          {[
            { id: 1, title: 'The Overfitting Problem in RNNs', desc: 'Why RNNs overfit and intro to regularization' },
            { id: 2, title: 'Understanding LSTM Architecture', desc: 'Complete breakdown of LSTM equations' },
            { id: 3, title: 'The Dropout Dilemma', desc: 'Why standard dropout fails with RNNs' },
            { id: 4, title: 'The Zaremba Solution', desc: 'Correct dropout placement for LSTMs' },
            { id: 5, title: 'Experimental Results', desc: 'Penn Treebank benchmarks and insights' },
            { id: 6, title: 'Practical Applications', desc: 'Real-world implementation guidelines' },
            { id: 7, title: 'Modern Developments', desc: 'Variational dropout, Zoneout, AWD-LSTM' },
            { id: 8, title: 'Assessment & Certification', desc: 'Quiz, capstone project, and reflection' },
          ].map((mod) => (
            <Link
              key={mod.id}
              to={`/module/${mod.id}`}
              className={`module-card ${modules[mod.id]?.completed ? 'complete' : ''}`}
            >
              <span className="module-num">{mod.id}</span>
              <h3>{mod.title}</h3>
              <p>{mod.desc}</p>
              {modules[mod.id]?.completed && <span className="badge">Complete</span>}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
