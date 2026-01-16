import type { ReactNode } from 'react';

type CardVariant = 'default' | 'success' | 'warning' | 'error';

interface CardProps {
  variant?: CardVariant;
  interactive?: boolean;
  children: ReactNode;
  className?: string;
}

export function Card({ variant = 'default', interactive = false, children, className = '' }: CardProps) {
  const variantClass = variant === 'default' ? '' : `card-${variant}`;
  const interactiveClass = interactive ? 'card-interactive' : '';

  return (
    <div className={`card ${variantClass} ${interactiveClass} ${className}`}>
      {children}
    </div>
  );
}

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export function CardHeader({ title, subtitle, children }: CardHeaderProps) {
  return (
    <div className="card-header">
      <h3 className="card-title">{title}</h3>
      {subtitle && <p className="card-subtitle">{subtitle}</p>}
      {children}
    </div>
  );
}
