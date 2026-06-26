import { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Sun, Moon, Globe, Menu, X } from 'lucide-react';
import Lenis from 'lenis';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';

import { useI18n } from './i18n';

import HomePage from './routes/HomePage';
import ProjectDetailRoute from './routes/ProjectDetailRoute';
import Visuals3DRoute from './routes/Visuals3DRoute';
import ServicesRoute from './routes/ServicesRoute';
import ServiceDetailRoute from './routes/ServiceDetailRoute';
import GalleryRoute from './routes/GalleryRoute';
import AboutRoute from './routes/AboutRoute';

function RouteFallback() {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center pointer-events-none z-[200]"
      style={{ backgroundColor: 'var(--bg-color)' }}
    >
      <div className="w-8 h-8 border-2 border-current border-t-transparent rounded-full animate-spin opacity-40" />
    </div>
  );
}

function NotFoundRoute() {
  const { t } = useI18n();
  return (
    <div
      className="min-h-[100dvh] flex flex-col items-center justify-center text-center px-6"
      style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}
    >
      <h1 className="text-3xl sm:text-5xl font-light tracking-tight mb-4">404</h1>
      <p className="text-sm opacity-50 mb-8">{t('not_found_message')}</p>
      <Link
        to="/"
        className="px-8 py-4 rounded-full border text-[10px] uppercase tracking-[0.3em]"
        style={{ borderColor: 'var(--border-color)' }}
      >
        {t('not_found_home')}
      </Link>
    </div>
  );
}

const THEME_STORAGE_KEY = 'omk-theme';

const readStoredTheme = (): 'dark' | 'light' => {
  if (typeof window === 'undefined') return 'dark';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {}
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
};

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(readStoredTheme);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {}
  }, [theme]);
  const { scrollY } = useScroll();
  const { lang, setLang, t } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();

  // Lenis smooth scrolling — mobilde ve reduced-motion'da devre dışı (native scroll'a düşer)
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (reducedMotion || isTouch) return;

    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    (window as any).lenis = lenis;

    return () => {
      cancelAnimationFrame(rafId);
      delete (window as any).lenis;
      lenis.destroy();
    };
  }, []);

  // Route değişince başa kaydır (hash yoksa)
  useEffect(() => {
    if (location.hash) return;
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  const headerOpacity = useTransform(scrollY, [0, 150], [1, 0]);
  const headerPointerEvents = useTransform(scrollY, (value) => (value > 10 ? 'none' : 'auto'));

  useEffect(() => {
    document.body.className = theme === 'light' ? 'light-theme' : '';
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const toggleLang = () => setLang(lang === 'tr' ? 'en' : 'tr');

  const navItems = [
    { name: t('nav_projects'), to: '/#projeler' },
    { name: t('nav_services'), to: '/services' },
    { name: t('nav_gallery'), to: '/gallery' },
    { name: t('nav_about'), to: '/about' },
    { name: t('nav_contact'), to: '/#iletisim' },
  ];

  // Hem masaüstü kapsülü hem mobil menü aynı yönlendirme mantığını kullanır.
  const handleNavClick = (to: string) => {
    setMenuOpen(false);
    if (to.startsWith('/#')) {
      if (location.pathname !== '/') {
        navigate(to);
        return;
      }
      const hash = to.slice(2);
      const el = document.getElementById(hash);
      const lenis = (window as any).lenis;
      if (hash === 'projeler') {
        if (lenis) {
          lenis.scrollTo(window.innerHeight, {
            duration: 2.5,
            offset: 0,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          });
        } else if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (hash === 'iletisim') {
        document.querySelector('footer')?.scrollIntoView({ behavior: 'smooth' });
      } else if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(to);
    }
  };

  // Rota değişince mobil menüyü kapat
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="relative w-full transition-colors duration-500">
      {/* Top-Right Controls */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed right-4 sm:right-6 md:right-8 z-[85] flex items-center gap-2 sm:gap-3"
        style={{
          top: 'max(1rem, env(safe-area-inset-top))',
        }}
      >
        <motion.button
          onClick={() => setMenuOpen((v) => !v)}
          whileTap={{ scale: 0.95 }}
          aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
          aria-expanded={menuOpen}
          className="lg:hidden min-w-[44px] min-h-[44px] p-2.5 sm:p-3 rounded-full border-[2pt] backdrop-blur-md transition-all duration-500 flex items-center justify-center"
          style={{
            borderColor: 'var(--border-color)',
            color: 'var(--text-color)',
            backgroundColor: 'var(--glass-bg)',
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={menuOpen ? 'x' : 'menu'}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {menuOpen ? <X size={18} strokeWidth={2.5} /> : <Menu size={18} strokeWidth={2.5} />}
            </motion.div>
          </AnimatePresence>
        </motion.button>

        <motion.button
          onClick={toggleLang}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={lang === 'tr' ? 'Switch to English' : 'Türkçe diline geç'}
          className="min-w-[44px] min-h-[44px] px-3 py-2 sm:p-3 md:p-4 rounded-full border-[2pt] backdrop-blur-md transition-all duration-500 flex items-center justify-center gap-1.5"
          style={{
            borderColor: 'var(--border-color)',
            color: 'var(--text-color)',
            backgroundColor: 'var(--glass-bg)',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={lang}
              initial={{ y: 10, opacity: 0, rotate: -45 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: -10, opacity: 0, rotate: 45 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="flex items-center gap-1.5"
            >
              <Globe size={16} strokeWidth={2.5} />
              <span className="text-[10px] sm:text-[11px] font-bold tracking-wider uppercase">
                {lang === 'tr' ? 'EN' : 'TR'}
              </span>
            </motion.div>
          </AnimatePresence>
        </motion.button>

        <motion.button
          onClick={toggleTheme}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          className="min-w-[44px] min-h-[44px] p-2.5 sm:p-3 md:p-4 rounded-full border-[2pt] backdrop-blur-md transition-all duration-500 flex items-center justify-center"
          style={{
            borderColor: 'var(--border-color)',
            color: 'var(--text-color)',
            backgroundColor: 'var(--glass-bg)',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={theme}
              initial={{ y: 10, opacity: 0, rotate: -45 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: -10, opacity: 0, rotate: 45 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {theme === 'dark' ? <Sun size={18} strokeWidth={2.5} /> : <Moon size={18} strokeWidth={2.5} />}
            </motion.div>
          </AnimatePresence>
        </motion.button>
      </motion.div>

      {/* Logo — sadece anasayfada (detay sayfalarında back butonuyla çakışmasın) */}
      {location.pathname === '/' && (
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{
            opacity: headerOpacity,
            pointerEvents: headerPointerEvents as any,
            top: 'max(1rem, env(safe-area-inset-top))',
          }}
          className="fixed left-4 sm:left-6 md:left-12 z-[90]"
        >
          <Link
            to="/"
            className="cursor-pointer block"
          >
            <img
              src={theme === 'dark' ? '/logo/logo-light-svg.svg' : '/logo/logo-dark-svg.svg'}
              alt="omk. design studio — home"
              className="h-8 sm:h-10 md:h-14 w-auto transition-all duration-500"
            />
          </Link>
        </motion.div>
      )}

      {/* Floating Glass Capsule Header — yalnızca geniş ekranda; küçük ekranda
          logo + sağdaki kontrollerle çakışmaması için hamburger menüye düşer. */}
      <header
        className="hidden lg:block fixed left-1/2 -translate-x-1/2 z-[80] w-auto max-w-[600px]"
        style={{ top: 'max(1rem, env(safe-area-inset-top))' }}
      >
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex items-center justify-center px-16 lg:px-24 py-4 rounded-[100px] shadow-2xl transition-all duration-500 w-full"
          style={{
            backgroundColor: 'var(--glass-bg)',
            backdropFilter: 'blur(30px)',
            border: '1px solid var(--glass-stroke)',
          }}
        >
          <nav className="flex items-center justify-center gap-12 lg:gap-16 flex-nowrap w-full">
            {navItems.map((item) => (
              <motion.button
                key={item.to}
                onClick={() => handleNavClick(item.to)}
                whileHover={{
                  scale: 1.1,
                  filter: 'brightness(1.3) drop-shadow(0 0 10px var(--glow-color))',
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="glossy-text text-base tracking-[0.04em] font-semibold block whitespace-nowrap bg-transparent border-none cursor-pointer"
                style={{ textShadow: '0 1px 1px rgba(0,0,0,0.1)' }}
              >
                {item.name}
              </motion.button>
            ))}
          </nav>
        </motion.div>
      </header>

      {/* Mobil / tablet açılır menü (lg altında) */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Dışarı tıklayınca kapatma katmanı */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="lg:hidden fixed inset-0 z-[75]"
            />
            <motion.nav
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden fixed right-4 sm:right-6 z-[78] w-[min(72vw,260px)] rounded-3xl shadow-2xl overflow-hidden flex flex-col p-2"
              style={{
                top: 'calc(max(1rem, env(safe-area-inset-top)) + 4rem)',
                backgroundColor: 'var(--glass-bg)',
                backdropFilter: 'blur(30px)',
                border: '1px solid var(--glass-stroke)',
              }}
            >
              {navItems.map((item) => (
                <button
                  key={item.to}
                  onClick={() => handleNavClick(item.to)}
                  className="glossy-text text-left text-base font-semibold tracking-[0.04em] px-4 py-3 rounded-2xl bg-transparent border-none cursor-pointer transition-colors duration-300 hover:bg-[color:var(--project-hover)]"
                >
                  {item.name}
                </button>
              ))}
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      <Suspense fallback={<RouteFallback />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/work/:slug" element={<ProjectDetailRoute />} />
            <Route path="/work/:slug/visuals" element={<Visuals3DRoute />} />
            <Route path="/services" element={<ServicesRoute />} />
            <Route path="/services/:slug" element={<ServiceDetailRoute />} />
            <Route path="/gallery" element={<GalleryRoute />} />
            <Route path="/about" element={<AboutRoute />} />
            <Route path="*" element={<NotFoundRoute />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </div>
  );
}
