import { useRef, useMemo, useState, useEffect, Suspense, lazy } from 'react';
import { motion } from 'motion/react';
import { useI18n } from '../i18n';

const HeroScene = lazy(() => import('./HeroScene'));

// Sinyal bozulması (glitch) efekti verilirken kullanılacak pikselli semboller
const glitchChars = "░▒~*01+-\\/\<\>[]{}!?";

export function GlitchText({ text, gradient, addDelay = 0, isSmooth = false }: { text: string, gradient: string, addDelay?: number, isSmooth?: boolean }) {
  const [displayText, setDisplayText] = useState(text);
  const [isGlitched, setIsGlitched] = useState(false);

  const prevTextRef = useRef(text);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    let scrambleInterval: ReturnType<typeof setInterval>;

    const isTransition = prevTextRef.current !== text;
    const oldLength = prevTextRef.current.length;
    prevTextRef.current = text;

    // isSmooth prop'una göre değerler
    const tickTime = isSmooth ? 80 : 50; 
    const iterationStep = isSmooth ? 0.2 : 1/3;

    const runGlitch = () => {
      setIsGlitched(true);
      let iterations = 0;
      const targetLength = Math.max(oldLength, text.length);
      
      scrambleInterval = setInterval(() => {
        let newDisplay = "";
        for (let i = 0; i < targetLength; i++) {
          const targetChar = i < text.length ? text[i] : "";
          if (targetChar === " ") {
            newDisplay += " ";
            continue;
          }
          if (i < iterations) {
            newDisplay += targetChar;
          } else {
            newDisplay += glitchChars[Math.floor(Math.random() * glitchChars.length)];
          }
        }
        setDisplayText(newDisplay);
        
        if (iterations >= targetLength) {
          clearInterval(scrambleInterval);
          setIsGlitched(false);
          setDisplayText(text);
          timeoutId = setTimeout(runGlitch, 3000 + Math.random() * 5000);
        }
        iterations += iterationStep; 
      }, tickTime);
    };

    if (isTransition) {
      runGlitch();
    } else {
      timeoutId = setTimeout(runGlitch, 1500 + addDelay + Math.random() * 2000);
    }

    return () => {
      clearTimeout(timeoutId);
      clearInterval(scrambleInterval);
    };
  }, [text, addDelay, isSmooth]);

  return (
    <span 
      className={`block bg-clip-text text-transparent px-2 md:px-4 transition-all duration-300 ${gradient} ${
        isGlitched 
          ? 'translate-x-[2px] -translate-y-[1px] skew-x-1 opacity-95' 
          : 'drop-shadow-lg'
      }`}
      style={{ filter: isGlitched ? 'brightness(1.2) contrast(1.05) drop-shadow(0 0 8px var(--glow-color))' : 'none' }}
    >
      {displayText}
    </span>
  );
}

function CyclingHeroText() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useI18n();

  const heroPhrasesData = useMemo(() => [
    { line1: t('hero_phrase_1_line1'), line2: t('hero_phrase_1_line2') },
    { line1: t('hero_phrase_2_line1'), line2: t('hero_phrase_2_line2') },
    { line1: t('hero_phrase_3_line1'), line2: t('hero_phrase_3_line2') },
  ], [t]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroPhrasesData.length);
    }, 4000); // 4 seconds duration
    return () => clearInterval(interval);
  }, [heroPhrasesData.length]);

  const phrase = heroPhrasesData[currentIndex];

  return (
    <h1 className="text-5xl sm:text-7xl md:text-[8rem] xl:text-[10rem] font-bold tracking-tighter leading-none text-center relative">
      <GlitchText text={phrase.line1} gradient="bg-gradient-to-b from-[var(--text-color)] to-transparent" addDelay={0} />
      <GlitchText text={phrase.line2} gradient="bg-gradient-to-b from-[var(--text-color)] to-transparent opacity-80" addDelay={600} />
    </h1>
  );
}

function StaticHeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 opacity-70"
      style={{
        background:
          'radial-gradient(ellipse at 30% 30%, rgba(240,255,194,0.18), transparent 55%), radial-gradient(ellipse at 70% 70%, rgba(40,57,108,0.35), transparent 60%)',
      }}
    />
  );
}

export default function Hero() {
  const { t } = useI18n();
  const heroRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const touch = window.matchMedia('(hover: none) and (pointer: coarse)');
    const update = () => setReducedMotion(reduced.matches || touch.matches);
    update();
    reduced.addEventListener('change', update);
    touch.addEventListener('change', update);
    return () => {
      reduced.removeEventListener('change', update);
      touch.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!heroRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={heroRef} className="relative w-full h-[100dvh] min-h-[600px] overflow-hidden bg-transparent flex flex-col items-center justify-center">
      {/* Arka Plan: 3D Canvas (reduced-motion'da statik gradient fallback) */}
      <div className="absolute inset-0 z-0 pointer-events-auto cursor-crosshair">
        {reducedMotion ? (
          <StaticHeroBackdrop />
        ) : (
          <Suspense fallback={<StaticHeroBackdrop />}>
            <HeroScene isVisible={isVisible} />
          </Suspense>
        )}
      </div>

      {/* Modern, Minimalist ve Apple-tarzı Tipografi (HTML Katmanı) */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center">
        <CyclingHeroText />
      </div>
      
      {/* Alt Navigasyon ve Açıklama Alanı */}
      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-10 pointer-events-none flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="text-center text-[11px] sm:text-[14px] opacity-60 tracking-widest font-mono mb-6 sm:mb-12 drop-shadow-md"
        >
          {t('hero_tagline')}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="flex flex-col items-center gap-3 drop-shadow-md"
        >
          <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.3em] opacity-50">{t('hero_cta')}</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-[1px] h-10 sm:h-16 bg-gradient-to-b from-[var(--text-color)] to-transparent opacity-50"
          />
        </motion.div>
      </div>
    </div>
  );
}
