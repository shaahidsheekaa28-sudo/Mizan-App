import React from 'react';

interface ProgressRingProps {
  value: number; // 0 to 100
  size?: number;
  strokeWidth?: number;
  tone?: 'emerald' | 'gold' | 'rose';
  label?: string;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  value,
  size = 48,
  strokeWidth = 4.5,
  tone = 'emerald',
  label,
}) => {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  const strokeClass =
    tone === 'gold'
      ? 'stroke-[#C99A2E] dark:stroke-[#E2B857]'
      : tone === 'rose'
        ? 'stroke-[#9F1239] dark:stroke-[#FB7185]'
        : 'stroke-[#065F46] dark:stroke-[#34D399]';

  return (
    <div className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-[#E3ECE7] dark:stroke-[#1E352D]"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={`${strokeClass} transition-[stroke-dashoffset] duration-300`}
        />
      </svg>
      {label !== undefined && (
        <span className="absolute text-[11px] font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
          {label}
        </span>
      )}
    </div>
  );
};
