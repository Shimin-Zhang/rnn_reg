import katex from 'katex';
import 'katex/dist/katex.min.css';
import { useMemo } from 'react';

interface MathProps {
  children: string;
  display?: boolean;
  className?: string;
}

export function Math({ children, display = false, className = '' }: MathProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(children, {
        displayMode: display,
        throwOnError: false,
        trust: true,
        strict: false,
      });
    } catch (error) {
      console.error('KaTeX error:', error);
      return `<span class="katex-error">${children}</span>`;
    }
  }, [children, display]);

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

// Display math shorthand
export function Eq({ children, className = '' }: { children: string; className?: string }) {
  return <Math display className={className}>{children}</Math>;
}
