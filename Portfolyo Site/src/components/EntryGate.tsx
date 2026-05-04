import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'motion/react';
import { useI18n } from '../i18n';

const STORAGE_KEY = 'omk-entered';
const PULL_THRESHOLD = 60;
const PULL_MAX = 90;

function shouldShowGate(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.sessionStorage.getItem(STORAGE_KEY) === '1') return false;
  } catch {}
  return true;
}

export default function EntryGate() {
  const { t } = useI18n();
  const [open, setOpen] = useState(() => shouldShowGate());
  const [lit, setLit] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const y = useMotionValue(0);
  const litProgress = useTransform(y, [0, PULL_THRESHOLD], [0, 1]);
  const cordY2 = useTransform(y, (v) => 180 + v);
  const logoOpacity = useTransform(litProgress, [0, 1], [0.18, 1]);
  const logoFilter = useTransform(litProgress, [0, 1], [
    'drop-shadow(0 0 0 rgba(240,255,194,0))',
    'drop-shadow(0 0 18px rgba(240,255,194,0.6))',
  ]);

  const closingRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    setReducedMotion(reduced || touch);
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const lightUpAndClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setLit(true);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {}
    setTimeout(() => setOpen(false), 850);
  };

  const handleDragEnd = () => {
    if (y.get() >= PULL_THRESHOLD) {
      animate(y, PULL_MAX, { type: 'spring', stiffness: 220, damping: 18 });
      lightUpAndClose();
    } else {
      animate(y, 0, { type: 'spring', stiffness: 260, damping: 18 });
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="entry-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[300] flex items-center justify-center select-none"
          style={{ backgroundColor: '#0a0a0c' }}
          aria-label={t('entry_gate_label')}
          role="dialog"
        >
          {/* Radial glow that grows with pull */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(240,255,194,0.55), transparent 55%)',
              opacity: lit ? 1 : litProgress,
            }}
          />

          {/* Vignette */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.85) 100%)',
            }}
          />

          <div className="relative flex flex-col items-center" style={{ width: 280 }}>
            <motion.img
              src="/logo/logo-light-svg.svg"
              alt=""
              aria-hidden="true"
              className="h-20 w-auto mb-2"
              style={{
                opacity: lit ? 1 : logoOpacity,
                filter: lit
                  ? 'drop-shadow(0 0 28px rgba(240,255,194,0.85))'
                  : logoFilter,
              }}
              animate={lit ? { scale: [1, 1.06, 1] } : {}}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />

            {/* Cord SVG */}
            <svg
              width="60"
              height="240"
              viewBox="0 0 60 240"
              className="overflow-visible"
              aria-hidden="true"
            >
              <motion.line
                x1="30"
                y1="0"
                x2="30"
                y2={cordY2}
                stroke="rgba(240,255,194,0.35)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Drag bead — absolute so we can move it with motion value */}
            <motion.div
              className="absolute touch-none"
              style={{ top: 'calc(112px + 60px)', y }}
              drag={reducedMotion ? false : 'y'}
              dragConstraints={{ top: 0, bottom: PULL_MAX }}
              dragElastic={0.05}
              onDragEnd={handleDragEnd}
              whileTap={{ scale: 1.15 }}
              onClick={() => {
                if (reducedMotion) lightUpAndClose();
              }}
            >
              {/* Hit area */}
              <div
                className="flex items-center justify-center cursor-grab active:cursor-grabbing"
                style={{ width: 56, height: 56 }}
              >
                <div
                  className="rounded-full"
                  style={{
                    width: 14,
                    height: 14,
                    background:
                      'linear-gradient(135deg, #f0ffc2 0%, #d4e07a 100%)',
                    boxShadow:
                      '0 0 18px rgba(240,255,194,0.55), inset 0 -2px 4px rgba(0,0,0,0.25)',
                  }}
                />
              </div>
            </motion.div>

            <p
              className="absolute -bottom-16 text-[10px] tracking-[0.4em] uppercase"
              style={{ color: 'rgba(240,255,194,0.45)' }}
            >
              {reducedMotion ? t('entry_gate_tap') : t('entry_gate_pull')}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
