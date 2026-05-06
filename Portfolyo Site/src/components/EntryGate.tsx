import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  animate,
  useReducedMotion,
} from 'motion/react';
import { useI18n } from '../i18n';
import MushroomLamp from './MushroomLamp';

type Props = {
  /** Fired right after lamp click — parent can start fading site content in. */
  onReveal: () => void;
  /** Fired when reveal animation finishes — parent can unmount the gate. */
  onEnter: () => void;
  /** Optional content (logo) rendered in the upper region of the gate. */
  children?: ReactNode;
};

const REVEAL_DELAY = 280; // ms after click before mask starts expanding
const REVEAL_DURATION = 2200; // ms full reveal sweep
const HANDOFF = REVEAL_DELAY + REVEAL_DURATION + 100; // total before onEnter

export default function EntryGate({ onReveal, onEnter, children }: Props) {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<'idle' | 'lit' | 'revealing'>('idle');
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Three blob radii — animated independently for organic, liquid expansion
  const r1 = useMotionValue(0);
  const r2 = useMotionValue(0);
  const r3 = useMotionValue(0);

  const playClick = () => {
    try {
      const Ctor =
        (window as any).AudioContext || (window as any).webkitAudioContext;
      if (!Ctor) return;
      audioCtxRef.current ??= new Ctor();
      const ctx = audioCtxRef.current!;
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;

      // Soft "tup" — two short bursts to read as a switch click
      const burst = (freq: number, t0: number, dur: number, vol: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(vol, t0);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + dur);
      };
      burst(880, now, 0.04, 0.18);
      burst(420, now + 0.045, 0.06, 0.10);
    } catch {}
  };

  const triggerReveal = () => {
    if (phase !== 'idle') return;
    setPhase('lit');
    playClick();

    if (reduce) {
      // Reduced-motion: no blob morph, fast snap to revealed state
      window.setTimeout(() => {
        setPhase('revealing');
        onReveal();
        animate(r1, 1400, { duration: 0.35 });
        animate(r2, 1400, { duration: 0.35 });
        animate(r3, 1400, { duration: 0.35 });
      }, 80);
      window.setTimeout(onEnter, 550);
      return;
    }

    window.setTimeout(() => {
      setPhase('revealing');
      onReveal();
      // Three blobs grow at slightly different rates → liquid morph
      const ease = [0.65, 0, 0.35, 1] as const;
      animate(r1, 1300, { duration: REVEAL_DURATION / 1000, ease });
      animate(r2, 1200, { duration: (REVEAL_DURATION + 200) / 1000, ease });
      animate(r3, 1400, { duration: (REVEAL_DURATION + 400) / 1000, ease });
    }, REVEAL_DELAY);

    window.setTimeout(onEnter, HANDOFF);
  };

  // Esc as a hidden a11y bypass — visible Skip button is intentionally removed.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && phase === 'idle') triggerReveal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  return (
    <>
      {/* SVG mask defs — referenced via mask-image: url(#blob-reveal) */}
      <svg
        width="0"
        height="0"
        aria-hidden
        style={{ position: 'absolute', pointerEvents: 'none' }}
      >
        <defs>
          {/* "Goo" filter merges overlapping blobs into one liquid shape */}
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" />
            <feColorMatrix
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
          <mask id="blob-reveal">
            <rect width="100%" height="100%" fill="white" />
            <g filter="url(#goo)">
              <motion.circle cx="50%" cy="58%" r={r1} fill="black" />
              <motion.circle cx="42%" cy="54%" r={r2} fill="black" />
              <motion.circle cx="58%" cy="62%" r={r3} fill="black" />
            </g>
          </mask>
        </defs>
      </svg>

      {/* The gate itself — masked from the inside out as the blobs grow. */}
      <motion.div
        className="fixed inset-0 z-[300] flex flex-col items-center justify-between select-none px-6 py-12 sm:py-20"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
        style={{
          backgroundColor: '#0a0a0c',
          maskImage: 'url(#blob-reveal)',
          WebkitMaskImage: 'url(#blob-reveal)',
        }}
        role="dialog"
        aria-label={t('entry_gate_label')}
      >
        {/* Logo region — kept well above the lamp so they don't crowd */}
        <div className="pt-6 sm:pt-12">{children}</div>

        {/* Lamp — the only interactive element */}
        <div className="flex-1 flex items-end justify-center pb-4 sm:pb-12">
          <MushroomLamp
            lit={phase !== 'idle'}
            disabled={phase !== 'idle'}
            onClick={triggerReveal}
            hint={t('entry_gate_lamp_hint')}
          />
        </div>

        <div aria-hidden className="h-2" />
      </motion.div>
    </>
  );
}
