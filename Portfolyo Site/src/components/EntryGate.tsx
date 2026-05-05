import { useEffect, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
} from 'motion/react';
import { useI18n } from '../i18n';

const STORAGE_KEY = 'omk-entered-v2';
const TRACK_WIDTH = 280;
const HANDLE_SIZE = 48;
const DRAG_RANGE = TRACK_WIDTH - HANDLE_SIZE - 8; // 224
const THRESHOLD = DRAG_RANGE - 14;

type Phase = 'idle' | 'unlocking' | 'revealing' | 'closed';

function initialPhase(): Phase {
  if (typeof window === 'undefined') return 'closed';
  try {
    if (window.sessionStorage.getItem(STORAGE_KEY) === '1') return 'closed';
    if (new URLSearchParams(window.location.search).has('skip-gate')) return 'closed';
  } catch {}
  return 'idle';
}

export default function EntryGate() {
  const { t } = useI18n();
  const [phase, setPhase] = useState<Phase>(initialPhase);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const x = useMotionValue(0);
  const progress = useTransform(x, [0, DRAG_RANGE], [0, 1]);
  const fillWidth = useTransform(progress, (p) => `${Math.min(100, p * 100)}%`);
  const labelOpacity = useTransform(progress, [0, 0.45], [1, 0]);
  const hintOpacity = useTransform(progress, [0, 0.3], [0.5, 0]);
  const handleGlow = useTransform(progress, (p) =>
    `0 0 ${10 + p * 30}px rgba(240,255,194,${0.3 + p * 0.55}), inset 0 -2px 4px rgba(0,0,0,0.25)`
  );
  const logoOpacity = useTransform(progress, [0, 1], [0.22, 1]);
  const logoFilter = useTransform(progress, [0, 1], [
    'drop-shadow(0 0 0 rgba(240,255,194,0))',
    'drop-shadow(0 0 22px rgba(240,255,194,0.7))',
  ]);

  // Radial reveal mask — drives gate's mask-image
  const revealRadius = useMotionValue(0);
  const maskImage = useTransform(
    revealRadius,
    (r) =>
      `radial-gradient(circle at 50% 50%, transparent 0%, transparent ${r}%, black ${r + 8}%)`
  );

  // While the gate is up: lock scroll + dim/blur the page beneath via body class
  useEffect(() => {
    if (phase === 'closed') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('omk-gate-active');
    if (phase === 'revealing') {
      document.body.classList.remove('omk-gate-active');
      document.body.classList.add('omk-gate-revealing');
    }
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('omk-gate-active');
      document.body.classList.remove('omk-gate-revealing');
    };
  }, [phase]);

  // Reduced-motion: keep the gate visible but downgrade drag to a single
  // tap. Auto-skipping made the homepage feel "broken" for users who
  // just have OS-level animations turned down.

  const triggerReveal = () => {
    setPhase('unlocking');
    animate(x, DRAG_RANGE, { type: 'spring', stiffness: 220, damping: 22 });
    // Brief hold while bar pulses
    window.setTimeout(() => {
      setPhase('revealing');
      animate(revealRadius, 160, {
        duration: 1.3,
        ease: [0.7, 0, 0.3, 1],
      });
    }, 220);
    window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {}
      setPhase('closed');
    }, 1800);
  };

  const handleDragEnd = () => {
    if (x.get() >= THRESHOLD) triggerReveal();
    else animate(x, 0, { type: 'spring', stiffness: 320, damping: 24 });
  };

  // Escape hatch — if drag/tap somehow fails (extension blocking events,
  // a rare runtime bug), Esc and a small "skip" link still let the user in.
  useEffect(() => {
    if (phase !== 'idle') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') triggerReveal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase]);

  // Final safety net — if this component is removed for any reason, make
  // sure body classes/overflow don't stay locked.
  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('omk-gate-active');
      document.body.classList.remove('omk-gate-revealing');
    };
  }, []);

  return (
    <AnimatePresence>
        {phase !== 'closed' && (
          <motion.div
            key="entry-gate"
            className="fixed inset-0 z-[300] flex items-center justify-center select-none"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            style={{
              backgroundColor: '#0a0a0c',
              WebkitMaskImage: maskImage,
              maskImage: maskImage,
            }}
            role="dialog"
            aria-label={t('entry_gate_label')}
          >
            {/* Ambient warm glow that grows with drag */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(240,255,194,0.55), transparent 55%)',
                opacity: progress,
              }}
            />

            {/* Vignette */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.85) 100%)',
              }}
            />

            <div className="relative flex flex-col items-center gap-12">
              {/* Logo lit by progress */}
              <motion.img
                src="/logo/logo-light-svg.svg"
                alt=""
                aria-hidden="true"
                className="h-16 sm:h-20 w-auto"
                style={{
                  opacity: logoOpacity,
                  filter: logoFilter,
                }}
                animate={
                  phase === 'unlocking'
                    ? { scale: [1, 1.06, 1] }
                    : undefined
                }
                transition={{ duration: 0.55, ease: 'easeOut' }}
              />

              {/* Slide bar */}
              <div
                className="relative rounded-full overflow-hidden"
                style={{
                  width: TRACK_WIDTH,
                  height: HANDLE_SIZE + 8,
                  border: '1px solid rgba(240,255,194,0.18)',
                  background:
                    'linear-gradient(180deg, rgba(240,255,194,0.04), rgba(240,255,194,0.01))',
                  boxShadow:
                    'inset 0 1px 1px rgba(255,255,255,0.06), inset 0 -1px 2px rgba(0,0,0,0.4)',
                }}
              >
                {/* Liquid fill */}
                <motion.div
                  className="absolute top-0 bottom-0 left-0 rounded-full pointer-events-none"
                  style={{
                    width: fillWidth,
                    background:
                      'linear-gradient(90deg, rgba(240,255,194,0.08) 0%, rgba(240,255,194,0.35) 60%, rgba(240,255,194,0.7) 100%)',
                    boxShadow:
                      '0 0 24px rgba(240,255,194,0.35), inset 0 0 16px rgba(240,255,194,0.25)',
                  }}
                />

                {/* Animated shimmer across the track */}
                <motion.div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 pointer-events-none"
                  style={{
                    width: '40%',
                    background:
                      'linear-gradient(90deg, transparent, rgba(240,255,194,0.15), transparent)',
                    mixBlendMode: 'screen' as any,
                    opacity: hintOpacity,
                  }}
                  animate={{ x: [-TRACK_WIDTH * 0.5, TRACK_WIDTH] }}
                  transition={{
                    duration: 2.4,
                    ease: 'easeInOut',
                    repeat: Infinity,
                    repeatDelay: 0.4,
                  }}
                />

                {/* Hint label */}
                <motion.span
                  className="absolute inset-0 flex items-center justify-center text-[10px] tracking-[0.4em] uppercase pointer-events-none"
                  style={{
                    color: 'rgba(240,255,194,0.55)',
                    opacity: labelOpacity,
                  }}
                >
                  {reducedMotion ? t('entry_gate_tap') : t('entry_gate_slide')}
                </motion.span>

                {/* Direction chevrons */}
                <motion.div
                  aria-hidden="true"
                  className="absolute right-5 top-0 bottom-0 flex items-center pointer-events-none"
                  style={{ opacity: hintOpacity }}
                >
                  <ChevronRow />
                </motion.div>

                {/* Handle */}
                <motion.div
                  className="absolute touch-none"
                  style={{
                    top: 4,
                    left: 4,
                    width: HANDLE_SIZE,
                    height: HANDLE_SIZE,
                    x,
                  }}
                  drag={phase === 'idle' && !reducedMotion ? 'x' : false}
                  dragConstraints={{ left: 0, right: DRAG_RANGE }}
                  dragElastic={0.04}
                  dragMomentum={false}
                  onDragEnd={handleDragEnd}
                  whileTap={{ scale: 1.06 }}
                  onClick={() => {
                    if (phase === 'idle' && reducedMotion) triggerReveal();
                  }}
                >
                  <motion.div
                    className="w-full h-full rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 30%, #ffffea 0%, #f0ffc2 35%, #c4d378 80%, #8fa248 100%)',
                      boxShadow: handleGlow,
                    }}
                  >
                    <ArrowRight />
                  </motion.div>
                </motion.div>
              </div>

              {/* Skip link — fail-safe for any case where drag/tap doesn't
                  trigger. Tucked under the bar, not loud. */}
              <button
                type="button"
                onClick={() => phase === 'idle' && triggerReveal()}
                className="text-[9px] tracking-[0.4em] uppercase opacity-30 hover:opacity-70 transition-opacity"
                style={{ color: 'rgba(240,255,194,0.7)' }}
              >
                {t('entry_gate_skip')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
  );
}

function ChevronRow() {
  return (
    <div className="flex gap-1">
      {[0, 1, 2].map((i) => (
        <motion.svg
          key={i}
          width="10"
          height="10"
          viewBox="0 0 10 10"
          animate={{ opacity: [0.2, 0.7, 0.2] }}
          transition={{
            duration: 1.4,
            ease: 'easeInOut',
            repeat: Infinity,
            delay: i * 0.18,
          }}
        >
          <path
            d="M2 1L7 5L2 9"
            stroke="rgba(240,255,194,0.7)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </motion.svg>
      ))}
    </div>
  );
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="#28396c"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
