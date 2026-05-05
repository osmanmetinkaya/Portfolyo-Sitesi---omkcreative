import { ReactNode, useCallback, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useReducedMotion,
} from 'motion/react';
import { useI18n } from '../i18n';

type Props = {
  /** Fired when the gate is successfully cleared (drag past threshold,
   *  Enter/Space, ArrowRight to threshold, or Skip click). */
  onEnter: () => void;
  /** Skip link handler. Defaults to onEnter. */
  onSkip?: () => void;
  /** Optional content rendered above the slider (logo, glow, etc.). */
  children?: ReactNode;
};

const TRACK_W = 280;
const TRACK_H = 56;
const HANDLE = 48;
const PAD = (TRACK_H - HANDLE) / 2; // 4
const MAX_X = TRACK_W - HANDLE - PAD * 2; // 224
const THRESHOLD = 0.7;

export default function EntryGate({ onEnter, onSkip, children }: Props) {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const [isDragging, setDragging] = useState(false);
  const [done, setDone] = useState(false);
  const constraintsRef = useRef<HTMLDivElement>(null);

  const fillW = useTransform(x, (v) => v + HANDLE);
  const labelOpacity = useTransform(x, [0, MAX_X * 0.4, MAX_X], [0.55, 0.25, 0]);
  const chevOpacity = useTransform(x, [0, MAX_X * 0.6], [0.5, 0]);

  const complete = useCallback(() => {
    if (done) return;
    setDone(true);
    animate(x, MAX_X, { type: 'spring', stiffness: 360, damping: 32 });
    window.setTimeout(onEnter, 220);
  }, [done, onEnter, x]);

  const handleSkip = onSkip ?? onEnter;

  const handleDragEnd = useCallback(() => {
    setDragging(false);
    if (x.get() >= MAX_X * THRESHOLD) {
      complete();
    } else {
      animate(x, 0, { type: 'spring', stiffness: 420, damping: 36 });
    }
  }, [complete, x]);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (done) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        complete();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = Math.min(MAX_X, x.get() + MAX_X / 6);
        animate(x, next, { duration: 0.18 });
        if (next >= MAX_X * THRESHOLD) complete();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        animate(x, Math.max(0, x.get() - MAX_X / 6), { duration: 0.18 });
      }
    },
    [complete, done, x]
  );

  // Reduced-motion fallback: bar yerine basit pill button
  if (reduce) {
    return (
      <GateShell onSkip={handleSkip} skipLabel={t('entry_gate_skip')}>
        {children}
        <button
          type="button"
          onClick={onEnter}
          className="h-14 px-8 rounded-full bg-[#F0FFC2] text-neutral-900 text-[10px] tracking-[0.4em] uppercase font-medium hover:bg-[#e6f5af] transition"
        >
          {t('entry_gate_tap')}
        </button>
      </GateShell>
    );
  }

  return (
    <GateShell onSkip={handleSkip} skipLabel={t('entry_gate_skip')}>
      {children}

      <div
        ref={constraintsRef}
        className="relative rounded-full overflow-hidden bg-white/[0.04] ring-1 ring-white/10 backdrop-blur-sm"
        style={{ width: TRACK_W, height: TRACK_H }}
        role="slider"
        aria-label={t('entry_gate_label')}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round((x.get() / MAX_X) * 100)}
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        {/* Fill */}
        <motion.div
          aria-hidden
          className="absolute top-0 bottom-0 left-0 rounded-full pointer-events-none"
          style={{
            width: fillW,
            background:
              'linear-gradient(90deg, rgba(240,255,194,0.25), rgba(240,255,194,0.10))',
          }}
        />

        {/* Etiket */}
        <motion.span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center text-[10px] tracking-[0.4em] uppercase pointer-events-none text-[#F0FFC2]"
          style={{ opacity: labelOpacity }}
        >
          {t('entry_gate_slide')}
        </motion.span>

        {/* Chevrons */}
        <motion.div
          aria-hidden
          className="absolute right-5 top-0 bottom-0 flex items-center gap-0.5 pointer-events-none text-[#F0FFC2]"
          style={{ opacity: chevOpacity }}
        >
          <span>›</span>
          <span>›</span>
          <span>›</span>
        </motion.div>

        {/* Handle */}
        <motion.div
          drag="x"
          dragConstraints={constraintsRef}
          dragElastic={0.04}
          dragMomentum={false}
          onDragStart={() => setDragging(true)}
          onDragEnd={handleDragEnd}
          style={{ x, width: HANDLE, height: HANDLE, top: PAD, left: PAD }}
          whileTap={{ scale: 0.96 }}
          whileHover={{ scale: 1.04 }}
          className={[
            'absolute touch-none select-none rounded-full',
            'bg-[#F0FFC2] text-neutral-900 shadow-lg shadow-[#F0FFC2]/20',
            'flex items-center justify-center',
            'ring-2 ring-[#F0FFC2]/40 ring-offset-0',
            isDragging ? 'cursor-grabbing' : 'cursor-grab',
            'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F0FFC2]/60',
            !isDragging && !done
              ? 'animate-[gate-pulse_2.4s_ease-in-out_infinite]'
              : '',
          ].join(' ')}
        >
          <ArrowIcon />
        </motion.div>
      </div>
    </GateShell>
  );
}

function GateShell({
  children,
  onSkip,
  skipLabel,
}: {
  children: ReactNode;
  onSkip: () => void;
  skipLabel: string;
}) {
  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center select-none"
      style={{ backgroundColor: '#0a0a0c' }}
    >
      <div className="relative flex flex-col items-center gap-12">
        {children}
        <button
          type="button"
          onClick={onSkip}
          className="text-[10px] tracking-[0.4em] uppercase text-[#F0FFC2]/55 hover:text-[#F0FFC2] transition"
        >
          {skipLabel}
        </button>
      </div>
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}
