import type { ReactNode } from 'react';

type AlertVariant = 'info' | 'success' | 'warning' | 'error';

interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: ReactNode;
  className?: string;
}

const icons: Record<AlertVariant, string> = {
  info: 'i',
  success: '\u2713',
  warning: '!',
  error: '\u2717',
};

export function Alert({ variant = 'info', title, children, className = '' }: AlertProps) {
  return (
    <div className={`alert alert-${variant} ${className}`} role="alert">
      <span className="alert-icon">{icons[variant]}</span>
      <div className="alert-content">
        {title && <div className="alert-title">{title}</div>}
        <div className="alert-text">{children}</div>
      </div>
    </div>
  );
}
