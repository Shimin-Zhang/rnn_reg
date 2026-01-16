import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useState, useEffect } from 'react';

type ThemeMode = 'dark' | 'light' | 'auto';

interface CodeProps {
  children: string;
  language?: string;
  showLineNumbers?: boolean;
  title?: string;
  theme?: ThemeMode;
}

function usePreferredTheme(): 'dark' | 'light' {
  const [prefersDark, setPrefersDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setPrefersDark(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return prefersDark ? 'dark' : 'light';
}

export function Code({
  children,
  language = 'python',
  showLineNumbers = true,
  title,
  theme = 'dark'
}: CodeProps) {
  const [copied, setCopied] = useState(false);
  const systemTheme = usePreferredTheme();

  const resolvedTheme = theme === 'auto' ? systemTheme : theme;
  const syntaxTheme = resolvedTheme === 'dark' ? oneDark : oneLight;
  const isDark = resolvedTheme === 'dark';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`code-block ${isDark ? 'code-block-dark' : 'code-block-light'}`}>
      {title && <div className="code-title">{title}</div>}
      <div className="code-header">
        <span className="code-language">{language}</span>
        <button
          className="code-copy"
          onClick={handleCopy}
          aria-label={copied ? 'Copied to clipboard' : 'Copy code to clipboard'}
        >
          {copied ? (
            <>
              <CheckIcon /> Copied!
            </>
          ) : (
            <>
              <CopyIcon /> Copy
            </>
          )}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={syntaxTheme}
        showLineNumbers={showLineNumbers}
        wrapLines={true}
        customStyle={{
          margin: 0,
          borderRadius: '0 0 8px 8px',
          fontSize: '14px',
          padding: '1rem',
        }}
        lineNumberStyle={{
          minWidth: '3em',
          paddingRight: '1em',
          color: isDark ? '#636d83' : '#999',
          userSelect: 'none',
        }}
      >
        {children.trim()}
      </SyntaxHighlighter>
    </div>
  );
}

function CopyIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
