import { useState } from 'react';

type Props = {
  lit: boolean;
  disabled?: boolean;
  onClick: () => void;
  hint: string;
};

const COLOR = '#F0FFC2';

export default function MushroomLamp({ lit, disabled, onClick, hint }: Props) {
  const [hover, setHover] = useState(false);

  // Single source of truth for tone — line-art lamp uses opaque strokes/fills,
  // letting hover/lit states modulate global opacity instead of per-element alpha.
  const baseOpacity = lit ? 1 : hover && !disabled ? 0.9 : 0.7;

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      disabled={disabled}
      aria-label={hint}
      className={[
        'group relative flex flex-col items-center gap-4 rounded-3xl p-3',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0FFC2]/50',
        'transition-transform duration-300 ease-out',
        disabled ? 'cursor-default' : 'cursor-pointer',
      ].join(' ')}
      style={{
        transform: hover && !disabled ? 'translateY(-3px)' : 'translateY(0)',
      }}
    >
      <svg
        width="160"
        height="220"
        viewBox="0 0 160 220"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
        className="overflow-visible"
        style={{
          color: COLOR,
          opacity: baseOpacity,
          transition: 'opacity 0.4s ease',
        }}
      >
        {/* Halo glow — only when lit */}
        <circle
          cx="80"
          cy="60"
          r="56"
          fill={COLOR}
          style={{
            opacity: lit ? 0.28 : 0,
            filter: 'blur(28px)',
            transition: 'opacity 0.7s ease',
          }}
        />

        {/* Cord above — single thin line, just a hint of where the lamp hangs from */}
        <line
          x1="80"
          y1="0"
          x2="80"
          y2="22"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.4"
        />

        {/* Lamp shade — half-pill shape, line-art only when off, fills when on */}
        <path
          d="M 22 76 Q 22 36, 80 36 Q 138 36, 138 76 L 138 84 L 22 84 Z"
          fill={lit ? COLOR : 'transparent'}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          style={{
            transition: 'fill 0.45s ease',
            filter: lit ? `drop-shadow(0 0 16px ${COLOR})` : 'none',
          }}
        />

        {/* Light source rim — thin warm stripe under the shade when on */}
        <line
          x1="26"
          y1="84"
          x2="134"
          y2="84"
          stroke="#fff5b3"
          strokeWidth="2"
          strokeLinecap="round"
          style={{
            opacity: lit ? 1 : 0,
            filter: 'blur(2px)',
            transition: 'opacity 0.5s ease',
          }}
        />

        {/* Stand — slim vertical line */}
        <line
          x1="80"
          y1="84"
          x2="80"
          y2="190"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Base plate — flat horizontal */}
        <line
          x1="58"
          y1="192"
          x2="102"
          y2="192"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Pull cord — small detail off the side, the "switch" affordance */}
        <line
          x1="120"
          y1="84"
          x2="120"
          y2="106"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.55"
        />
        <circle
          cx="120"
          cy="110"
          r="2.4"
          fill="currentColor"
          style={{
            opacity: lit ? 1 : hover ? 0.85 : 0.55,
            transition: 'opacity 0.3s ease',
          }}
        />

        {/* Idle ripple — soft, only while lamp is off */}
        {!lit && !disabled && (
          <circle
            cx="80"
            cy="60"
            r="50"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            opacity="0.18"
            className="origin-[80px_60px] animate-[lamp-ripple_2.8s_ease-out_infinite]"
          />
        )}
      </svg>

      <span
        className="text-[10px] tracking-[0.4em] uppercase whitespace-nowrap transition-opacity duration-300"
        style={{
          color: COLOR,
          opacity: lit ? 0.9 : hover ? 0.7 : 0.32,
        }}
      >
        {hint}
      </span>
    </button>
  );
}
