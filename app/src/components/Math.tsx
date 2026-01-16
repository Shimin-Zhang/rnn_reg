import katex from 'katex';
import 'katex/dist/katex.min.css';
import { useMemo, useState, useCallback } from 'react';

/**
 * Color palette for equation color-coding.
 * Use these in LaTeX with \textcolor{name}{content} or \color{name}
 *
 * Available colors:
 * - blue: #3b82f6 - Often used for: weights (W), main operators
 * - green: #22c55e - Often used for: inputs (x), positive elements
 * - orange: #f97316 - Often used for: hidden states (h), biases (b)
 * - purple: #a855f7 - Often used for: cell states (c), special operators
 * - red: #ef4444 - Often used for: forget gate, dropout masks
 * - cyan: #06b6d4 - Often used for: output gate, secondary elements
 * - magenta: #ec4899 - Often used for: input gate, highlighting
 * - lime: #84cc16 - Often used for: activation functions
 * - yellow: #eab308 - Often used for: emphasis, warnings
 * - gray: #6b7280 - Often used for: subscripts, de-emphasized elements
 */
export const EQUATION_COLORS = {
  blue: '#3b82f6',
  green: '#22c55e',
  orange: '#f97316',
  purple: '#a855f7',
  red: '#ef4444',
  cyan: '#06b6d4',
  magenta: '#ec4899',
  lime: '#84cc16',
  yellow: '#eab308',
  gray: '#6b7280',
} as const;

interface MathProps {
  children: string;
  display?: boolean;
  className?: string;
  copyable?: boolean;
}

export function Math({ children, display = false, className = '', copyable = false }: MathProps) {
  const [copied, setCopied] = useState(false);

  const html = useMemo(() => {
    try {
      return katex.renderToString(children, {
        displayMode: display,
        throwOnError: false,
        trust: true,
        strict: false,
        macros: {
          // Custom macros for common notation
          // Note: ## escapes the # so it's not interpreted as a macro argument
          '\\blue': '\\textcolor{##3b82f6}{#1}',
          '\\green': '\\textcolor{##22c55e}{#1}',
          '\\orange': '\\textcolor{##f97316}{#1}',
          '\\purple': '\\textcolor{##a855f7}{#1}',
          '\\red': '\\textcolor{##ef4444}{#1}',
          '\\cyan': '\\textcolor{##06b6d4}{#1}',
          '\\mgt': '\\textcolor{##ec4899}{#1}', // magenta
          '\\lime': '\\textcolor{##84cc16}{#1}',
          '\\gray': '\\textcolor{##6b7280}{#1}',
          // Common symbols
          '\\hadamard': '\\odot',
        },
      });
    } catch (error) {
      console.error('KaTeX error:', error);
      return `<span class="katex-error">${children}</span>`;
    }
  }, [children, display]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }, [children]);

  if (display && copyable) {
    return (
      <div className={`math-container ${className}`}>
        <div
          className="math math-display"
          dangerouslySetInnerHTML={{ __html: html }}
        />
        <button
          className="math-copy-btn"
          onClick={handleCopy}
          title="Copy LaTeX"
          aria-label="Copy equation LaTeX"
        >
          {copied ? '✓ Copied' : 'Copy LaTeX'}
        </button>
      </div>
    );
  }

  return (
    <span
      className={`math ${display ? 'math-display' : 'math-inline'} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

// Inline math shorthand
export function M({ children }: { children: string }) {
  return <Math>{children}</Math>;
}

// Display math shorthand (with optional copy button)
export function Eq({ children, className = '', copyable = false }: { children: string; className?: string; copyable?: boolean }) {
  return <Math display className={className} copyable={copyable}>{children}</Math>;
}

// Equation with notation legend
interface EquationWithLegendProps {
  children: string;
  legend: Array<{ symbol: string; color: string; description: string }>;
  className?: string;
}

export function EquationWithLegend({ children, legend, className = '' }: EquationWithLegendProps) {
  return (
    <div className={`equation-block ${className}`}>
      <Eq copyable>{children}</Eq>
      <div className="equation-legend">
        {legend.map((item, idx) => (
          <div key={idx} className="legend-item">
            <span className="legend-symbol" style={{ color: item.color }}>
              <M>{item.symbol}</M>
            </span>
            <span className="legend-description">{item.description}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
