import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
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

  // Two reveal radii driven independently — composing them as two radial
  // gradients with a tiny lateral offset gives an asymmetric, liquid edge.
  // r is in viewport-percent units (0 → ~140 covers the screen diagonally).
  const r1 = useMotionValue(0);
  const r2 = useMotionValue(0);

  const maskImage = useTransform([r1, r2], ([v1, v2]) => {
    const a = v1 as number;
    const b = v2 as number;
    return [
      `radial-gradient(ellipse 65% 70% at 48% 56%, transparent 0% ${a}%, black ${a + 12}%)`,
      `radial-gradient(ellipse 70% 65% at 54% 62%, transparent 0% ${b}%, black ${b + 12}%)`,
    ].join(', ');
  });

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
      window.setTimeout(() => {
        setPhase('revealing');
        onReveal();
        animate(r1, 140, { duration: 0.35 });
        animate(r2, 140, { duration: 0.35 });
      }, 80);
      window.setTimeout(onEnter, 550);
      return;
    }

    window.setTimeout(() => {
      setPhase('revealing');
      onReveal();
      const ease = [0.65, 0, 0.35, 1] as const;
      animate(r1, 140, { duration: REVEAL_DURATION / 1000, ease });
      animate(r2, 140, { duration: (REVEAL_DURATION + 250) / 1000, ease });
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
    <motion.div
      className="fixed inset-0 z-[300] flex flex-col items-center justify-between select-none px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      style={{
        backgroundColor: '#0a0a0c',
        maskImage,
        WebkitMaskImage: maskImage,
        // Respect notch / home indicator on iOS — fall back to a sensible
        // 3rem when env() isn't available
        paddingTop: 'max(3rem, env(safe-area-inset-top) + 1.5rem)',
        paddingBottom: 'max(2rem, env(safe-area-inset-bottom) + 1rem)',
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
  );
}
