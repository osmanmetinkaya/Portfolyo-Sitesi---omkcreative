import { useEffect, useLayoutEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { useLocation, useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import ProjectRow from '../components/ProjectRow';
import Footer from '../components/Footer';
import { useI18n } from '../i18n';
import { projects } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function HomePage() {
  const { t } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();

  useDocumentMeta({
    title: 'omk. — design studio',
    description: t('seo_home_description'),
    ogImage: '/profile_minimal.png',
  });

  // Initial-mount hash → instant jump BEFORE first paint so the user never
  // sees Hero flash when coming from another route (e.g. About → "iletişim").
  // Subsequent hash changes (same page) keep the smooth scroll below.
  const hashHandled = useRef<string | null>(null);

  useLayoutEffect(() => {
    if (!location.hash) return;
    if (hashHandled.current === location.hash) return; // smooth path will handle this
    hashHandled.current = location.hash;
    const target = location.hash;
    const lenis = (window as any).lenis;

    const jump = (top: number) => {
      if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
      else window.scrollTo({ top, behavior: 'auto' });
    };

    // Element might not be in DOM yet (lazy paint) — retry a few frames.
    let frame = 0;
    const tryJump = () => {
      const el =
        target === '#iletisim'
          ? document.querySelector('footer')
          : document.getElementById('projects-start');
      if (el) {
        const top = (el as HTMLElement).offsetTop;
        jump(top);
      } else if (frame++ < 6) {
        requestAnimationFrame(tryJump);
      }
    };
    tryJump();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Hash desteği: "/projeler" linkinden gelinince Hero'yu geçip projelere kaydır.
  // Bu useEffect yalnızca aynı sayfada hash değiştiğinde smooth scroll yapar
  // (initial mount useLayoutEffect tarafından instant olarak ele alındı).
  useEffect(() => {
    if (!location.hash) return;
    if (hashHandled.current === location.hash) return;
    hashHandled.current = location.hash;
    const target = location.hash;
    const delay = 200;

    if (target === '#projeler' || target === '#projects-start') {
      const lenis = (window as any).lenis;
      const scrollDown = () => {
        if (lenis) {
          lenis.scrollTo(window.innerHeight, {
            duration: 2.5,
            offset: 0,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          });
        } else {
          const section = document.getElementById('projects-start');
          section?.scrollIntoView({ behavior: 'smooth' });
        }
      };
      const timer = window.setTimeout(scrollDown, delay);
      return () => window.clearTimeout(timer);
    }
    if (target === '#iletisim') {
      const timer = window.setTimeout(() => {
        document.querySelector('footer')?.scrollIntoView({ behavior: 'smooth' });
      }, delay);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash]);

  const row1 = projects.slice(0, 5);
  const row2 = projects.slice(5);

  const renderSliderRow = (items: typeof projects, keyPrefix: string) =>
    items.map((p, i) => (
      <div
        key={`${keyPrefix}-${i}`}
        className="w-[280px] sm:w-[400px] md:w-[600px] h-[80px] sm:h-[100px] md:h-[120px] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl flex-shrink-0"
        style={{ border: '1px solid var(--glass-stroke)' }}
      >
        <img
          src={p.cover}
          alt={`${t('project_label')} ${p.id}`}
          loading="lazy"
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
        />
      </div>
    ));

  return (
    <motion.div
      key="home"
      initial={false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.1 } }}
      transition={{ duration: 0.4 }}
    >
      <Hero />
      <main
        id="projects-start"
        className="w-full pt-12 sm:pt-16 md:pt-20 px-4 sm:px-6 pb-24 sm:pb-48 rounded-t-[2.5rem] sm:rounded-t-[4rem] relative z-10 shadow-[0_-20px_50px_var(--overlay-heavy)]"
        style={{ backgroundColor: 'var(--bg-color)' }}
      >
        <div className="max-w-[1200px] mx-auto">
          <section id="projeler" className="scroll-mt-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-8 sm:mt-12 mb-6 sm:mb-8 px-2 sm:px-4 flex flex-col gap-1 w-fit"
            >
              <h2
                className="text-[11px] sm:text-[12px] tracking-[0.3em] font-normal opacity-80"
                style={{ color: 'var(--text-color)' }}
              >
                {t('projects_heading')}
              </h2>
              <div className="w-full h-[1px]" style={{ backgroundColor: 'var(--border-color)' }} />
            </motion.div>

            <div className="flex flex-col">
              {projects.map((p) => (
                <ProjectRow
                  key={p.id}
                  projectNum={p.id}
                  onSelect={(id) => {
                    const proj = projects.find((x) => x.id === id);
                    if (proj) navigate(`/work/${proj.slug}`);
                  }}
                  onSelect3D={(id) => {
                    const proj = projects.find((x) => x.id === id);
                    if (proj) navigate(`/work/${proj.slug}/visuals`);
                  }}
                />
              ))}
            </div>
          </section>
        </div>

        {/* Sliding banner rows — pure CSS marquee (compositor-only, JS thread serbest) */}
        <div className="mt-16 sm:mt-24 mb-0 overflow-hidden -mx-4 sm:-mx-6">
          <div className="flex flex-col gap-2 sm:gap-3">
            <div className="overflow-hidden">
              <div className="marquee-track marquee-ltr">
                {renderSliderRow(row1, 'banner-1')}
                {renderSliderRow(row1, 'banner-1-dup')}
              </div>
            </div>
            <div className="overflow-hidden">
              <div className="marquee-track marquee-rtl">
                {renderSliderRow(row2, 'banner-2')}
                {renderSliderRow(row2, 'banner-2-dup')}
              </div>
            </div>
          </div>
        </div>

        {/* Atmospheric Quote */}
        <div className="pt-16 sm:pt-32 pb-4 px-4 sm:px-6 text-center">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="text-[12px] sm:text-[14px] md:text-[16px] tracking-[0.1em] sm:tracking-[0.2em] font-trap relative inline-block"
            style={{ color: 'var(--text-color)' }}
          >
            {t('atmospheric_quote').split('').map((char, index) => (
              <motion.span
                key={index}
                variants={{
                  hidden: { opacity: 0, filter: 'blur(8px)', y: 10 },
                  visible: {
                    opacity: 0.4,
                    filter: 'blur(0px)',
                    y: 0,
                    transition: {
                      duration: 0.6,
                      delay: index * 0.015,
                      ease: [0.2, 0.65, 0.3, 0.9],
                    },
                  },
                }}
                className="inline-block whitespace-pre"
              >
                {char}
              </motion.span>
            ))}
            <motion.span
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--overlay-line)] to-transparent pointer-events-none mix-blend-overlay"
            />
          </motion.p>
        </div>
      </main>
      <Footer />
    </motion.div>
  );
}
