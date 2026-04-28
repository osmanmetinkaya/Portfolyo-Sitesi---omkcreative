import React, { useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Footer from "./Footer";
import { useI18n } from "../i18n";

interface Props {
  id: number;
  onBack: () => void;
}

export default function ServiceDetail({ id, onBack }: Props) {
  const { t } = useI18n();
  
  // Note: we fetch data through t() to keep language dynamic
  const data = {
    title: t(`service_${id + 1}_title` as any),
    subtitle: t(`service_detail_${id + 1}_subtitle` as any),
    desc: t(`service_detail_${id + 1}_desc` as any),
    tags: [
      ["Blender", "ZBrush", "Substance Painter", "Maya"],
      ["Unreal Engine", "Octane Render", "V-Ray", "Cinema4D"],
      ["Illustrator", "Photoshop", "Figma", "Typography"],
      ["Concept Art", "Digital Painting", "Storyboard", "Matte Painting"]
    ][id] || []
  };

  // Mount scroll sabitleme algoritması
  useEffect(() => {
    const jumpToTop = () => {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo(0, 0);
      if ((window as any).lenis) {
        (window as any).lenis.scrollTo(0, { immediate: true, force: true });
      }
    };
    jumpToTop();
    const t1 = setTimeout(jumpToTop, 10);
    const t2 = setTimeout(jumpToTop, 150);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const { scrollY } = useScroll();
  const backOpacity = useTransform(scrollY, [0, 100], [1, 0]);
  const backPointerEvents = useTransform(scrollY, [0, 100], ["auto", "none"]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen w-full relative z-[60]"
      style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}
    >
      <nav className="fixed top-4 sm:top-6 md:top-8 left-0 w-full z-[70] px-4 sm:px-6 md:px-12 flex justify-between items-center pointer-events-none">
        <motion.div
          style={{ opacity: backOpacity, pointerEvents: backPointerEvents as any }}
          onClick={onBack}
          className="flex items-center gap-2 sm:gap-3 md:gap-4 cursor-pointer group pointer-events-auto"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border border-[color:var(--border-color)] flex items-center justify-center transition-all duration-500 group-hover:bg-[color:var(--text-color)] group-hover:text-[color:var(--bg-color)]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] font-mono opacity-40 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--text-color)' }}>{t('service_detail_back')}</span>
        </motion.div>
      </nav>

      <main className="pt-24 sm:pt-28 md:pt-36 pb-24 px-4 sm:px-6 md:px-12 max-w-[1200px] mx-auto">
        {/* Karşılama Alanı */}
        <div className="space-y-4 mb-16 sm:mb-32">
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-16 h-[1px] bg-[color:var(--border-color)] origin-left"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-[10px] sm:text-xs uppercase tracking-[0.4em] font-mono opacity-50"
          >
            {t('service_detail_label')} • 0{id + 1}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-5xl sm:text-6xl md:text-8xl tracking-tighter font-bold mb-4"
          >
            {data.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg sm:text-xl opacity-60 max-w-2xl font-light leading-relaxed mt-6"
          >
            {data.desc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="flex flex-wrap gap-2 pt-8"
          >
            {data.tags.map((tag: string) => (
              <span key={tag} className="px-4 py-2 rounded-full border border-[color:var(--border-color)] text-[9px] sm:text-[10px] uppercase tracking-widest font-mono opacity-50 bg-[color:var(--glass-bg)]">
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Alanın İlgili Galeri / Sergisi */}
        <div className="pt-16 border-t" style={{ borderColor: 'var(--border-faint)' }}>
          <h2 className="text-[11px] sm:text-xs uppercase tracking-[0.4em] font-mono opacity-40 mb-12">{t('service_detail_references')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="aspect-[4/3] rounded-2xl overflow-hidden relative group cursor-pointer"
              >
                <img src={`https://picsum.photos/seed/servicedetailx${id}${i}/640/512`} alt={`${data.title} Work ${i + 1}`} loading="lazy" decoding="async" referrerPolicy="no-referrer" className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{ border: '1px solid var(--border-faint)' }} />
                <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="text-[10px] uppercase tracking-widest font-mono drop-shadow-md" style={{ color: 'var(--text-color)' }}>{t('service_detail_work')} {i + 1}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}
