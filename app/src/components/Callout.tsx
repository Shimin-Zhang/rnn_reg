import type { ReactNode } from 'react';

type CalloutVariant = 'tip' | 'note' | 'warning' | 'important';

interface CalloutProps {
  variant?: CalloutVariant;
  title?: string;
  children: ReactNode;
  className?: string;
}

const defaultTitles: Record<CalloutVariant, string> = {
  tip: 'Tip',
  note: 'Note',
  warning: 'Warning',
  important: 'Important',
};

const icons: Record<CalloutVariant, string> = {
  tip: '\u{1F4A1}', // lightbulb
  note: '\u{1F4DD}', // memo
  warning: '\u26A0\uFE0F', // warning sign
  important: '\u2757', // exclamation
};

export function Callout({ variant = 'note', title, children, className = '' }: CalloutProps) {
  return (
    <div className={`callout callout-${variant} ${className}`}>
      <div className="callout-header">
        <span>{icons[variant]}</span>
        <span>{title || defaultTitles[variant]}</span>
      </div>
      <div className="callout-content">{children}</div>
    </div>
  );
}

// Shorthand components
export function Tip({ children, title, className }: Omit<CalloutProps, 'variant'>) {
  return <Callout variant="tip" title={title} className={className}>{children}</Callout>;
}

export function Note({ children, title, className }: Omit<CalloutProps, 'variant'>) {
  return <Callout variant="note" title={title} className={className}>{children}</Callout>;
}

export function Warning({ children, title, className }: Omit<CalloutProps, 'variant'>) {
  return <Callout variant="warning" title={title} className={className}>{children}</Callout>;
}

export function Important({ children, title, className }: Omit<CalloutProps, 'variant'>) {
  return <Callout variant="important" title={title} className={className}>{children}</Callout>;
}
