import { useState } from 'react';

type Props = {
  lit: boolean;
  disabled?: boolean;
  onClick: () => void;
  hint: string;
};

export default function MushroomLamp({ lit, disabled, onClick, hint }: Props) {
  const [hover, setHover] = useState(false);

  const shadeFill = lit
    ? '#fffacc'
    : hover
    ? 'rgba(240, 255, 194, 0.32)'
    : 'rgba(240, 255, 194, 0.18)';

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      disabled={disabled}
      aria-label={hint}
      className={[
        'group relative flex flex-col items-center gap-3 rounded-3xl p-3',
        'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F0FFC2]/40',
        'transition-transform duration-300',
        disabled ? 'cursor-default' : 'cursor-pointer',
      ].join(' ')}
      style={{ transform: hover && !disabled ? 'translateY(-2px)' : 'translateY(0)' }}
    >
      <svg
        width="200"
        height="280"
        viewBox="0 0 200 280"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
        className="overflow-visible"
      >
        {/* Cord — decorative, hangs from out-of-frame */}
        <line
          x1="100"
          y1="0"
          x2="100"
          y2="40"
          stroke="rgba(240,255,194,0.28)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Outer halo (only visible when lit) */}
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="rgba(240,255,194,0.45)"
          style={{
            filter: 'blur(28px)',
            opacity: lit ? 1 : 0,
            transition: 'opacity 0.7s ease',
          }}
        />

        {/* Inner glow inside the cap */}
        <ellipse
          cx="100"
          cy="115"
          rx="62"
          ry="22"
          fill="#ffe39a"
          style={{
            filter: 'blur(10px)',
            opacity: lit ? 0.85 : hover ? 0.18 : 0,
            transition: 'opacity 0.45s ease',
          }}
        />

        {/* Lamp shade (mushroom) */}
        <path
          d="M30 110 C 30 50, 170 50, 170 110 C 170 125, 30 125, 30 110 Z"
          fill={shadeFill}
          stroke="rgba(240,255,194,0.30)"
          strokeWidth="0.9"
          style={{
            transition: 'fill 0.45s ease',
            filter: lit ? 'drop-shadow(0 0 24px rgba(240,255,194,0.7))' : 'none',
          }}
        />

        {/* Stand */}
        <rect
          x="92"
          y="100"
          width="16"
          height="160"
          rx="8"
          fill="rgba(240,255,194,0.22)"
        />

        {/* Base */}
        <rect
          x="60"
          y="252"
          width="80"
          height="12"
          rx="6"
          fill="rgba(240,255,194,0.28)"
        />

        {/* Idle ripple — subtle pulsing ring around the lamp inviting interaction */}
        {!lit && !disabled && (
          <circle
            cx="100"
            cy="90"
            r="80"
            fill="none"
            stroke="rgba(240,255,194,0.20)"
            strokeWidth="0.6"
            className="animate-[lamp-ripple_2.8s_ease-out_infinite]"
          />
        )}
      </svg>

      <span
        className="text-[10px] tracking-[0.4em] uppercase whitespace-nowrap transition-colors"
        style={{ color: lit ? 'rgba(240,255,194,0.85)' : hover ? 'rgba(240,255,194,0.7)' : 'rgba(240,255,194,0.35)' }}
      >
        {hint}
      </span>
    </button>
  );
}
