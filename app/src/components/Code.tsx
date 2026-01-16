import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useState } from 'react';

interface CodeProps {
  children: string;
  language?: string;
  showLineNumbers?: boolean;
  title?: string;
}

export function Code({
  children,
  language = 'python',
  showLineNumbers = true,
  title
}: CodeProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block">
      {title && <div className="code-title">{title}</div>}
      <div className="code-header">
        <span className="code-language">{language}</span>
        <button className="code-copy" onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={oneDark}
        showLineNumbers={showLineNumbers}
        customStyle={{
          margin: 0,
          borderRadius: '0 0 8px 8px',
          fontSize: '14px',
        }}
      >
        {children.trim()}
      </SyntaxHighlighter>
    </div>
  );
}
