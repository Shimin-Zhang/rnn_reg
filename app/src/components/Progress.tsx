interface ProgressProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  showPercentage?: boolean;
  className?: string;
}

export function Progress({
  value,
  max = 100,
  size = 'md',
  label,
  showPercentage = false,
  className = '',
}: ProgressProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  const sizeClass = size === 'md' ? '' : `progress-${size}`;

  if (label || showPercentage) {
    return (
      <div className={`progress-labeled ${className}`}>
        {label && <span className="progress-label">{label}</span>}
        <div className={`progress ${sizeClass}`}>
          <div
            className="progress-bar"
            style={{ width: `${percentage}%` }}
            role="progressbar"
            aria-valuenow={value}
            aria-valuemin={0}
            aria-valuemax={max}
          />
        </div>
        {showPercentage && (
          <span className="progress-label">{Math.round(percentage)}%</span>
        )}
      </div>
    );
  }

  return (
    <div className={`progress ${sizeClass} ${className}`}>
      <div
        className="progress-bar"
        style={{ width: `${percentage}%` }}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      />
    </div>
  );
}
