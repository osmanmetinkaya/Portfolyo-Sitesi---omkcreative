/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import Footer from "./Footer";
import { useI18n } from "../i18n";

interface GalleryProps {
  onBack: () => void;
}

const Gallery = ({ onBack }: GalleryProps) => {
  const { scrollY } = useScroll();
  const backButtonOpacity = useTransform(scrollY, [0, 100], [1, 0]);
  const backButtonPointerEvents = useTransform(scrollY, [0, 100], ["auto", "none"]);
  const { t } = useI18n();

  const galleryImages = [
    { seed: "gal1", size: "tall", type: "portrait", span: "row-span-2", spanDesktop: "row-span-2 col-span-1", title: "abstract flow" },
    { seed: "gal2", size: "square", type: "square", span: "", spanDesktop: "row-span-1 col-span-1", title: "minimal structure" },
    { seed: "gal3", size: "wide", type: "landscape", span: "", spanDesktop: "row-span-1 col-span-2", title: "light play" },
    { seed: "gal4", size: "standard-portrait", type: "portrait", span: "row-span-2", spanDesktop: "row-span-2 col-span-1", title: "urban geometry" },
    { seed: "gal5", size: "square", type: "square", span: "", spanDesktop: "row-span-1 col-span-1", title: "nature essence" },
    { seed: "gal6", size: "standard-landscape", type: "landscape", span: "", spanDesktop: "row-span-1 col-span-1", title: "digital dream" },
    { seed: "gal7", size: "tall", type: "portrait", span: "row-span-2", spanDesktop: "row-span-2 col-span-1", title: "texture study" },
    { seed: "gal8", size: "square", type: "square", span: "", spanDesktop: "row-span-2 col-span-2", title: "cosmic void" },
    { seed: "gal9", size: "wide", type: "landscape", span: "", spanDesktop: "row-span-1 col-span-2", title: "organic form" },
    { seed: "gal10", size: "standard-portrait", type: "portrait", span: "", spanDesktop: "row-span-1 col-span-1", title: "future vision" },
    { seed: "gal11", size: "square", type: "square", span: "", spanDesktop: "row-span-1 col-span-1", title: "shadow dance" },
    { seed: "gal12", size: "standard-landscape", type: "landscape", span: "", spanDesktop: "row-span-1 col-span-2", title: "color burst" },
    { seed: "gal13", size: "tall", type: "portrait", span: "row-span-2", spanDesktop: "row-span-2 col-span-1", title: "ethereal mist" },
    { seed: "gal14", size: "square", type: "square", span: "", spanDesktop: "row-span-1 col-span-1", title: "geometric shift" },
    { seed: "gal15", size: "wide", type: "landscape", span: "", spanDesktop: "row-span-2 col-span-2", title: "silent echo" },
    { seed: "gal16", size: "standard-portrait", type: "portrait", span: "", spanDesktop: "row-span-1 col-span-1", title: "vibrant pulse" },
    { seed: "gal17", size: "square", type: "square", span: "", spanDesktop: "row-span-1 col-span-1", title: "monolith" },
    { seed: "gal18", size: "standard-landscape", type: "landscape", span: "", spanDesktop: "row-span-1 col-span-1", title: "fluid motion" },
    { seed: "gal19", size: "tall", type: "portrait", span: "row-span-2", spanDesktop: "row-span-2 col-span-1", title: "stellar dust" },
    { seed: "gal20", size: "square", type: "square", span: "", spanDesktop: "row-span-1 col-span-1", title: "hidden path" },
    { seed: "gal21", size: "wide", type: "landscape", span: "", spanDesktop: "row-span-1 col-span-2", title: "prismatic" },
    { seed: "gal22", size: "standard-portrait", type: "portrait", span: "row-span-2", spanDesktop: "row-span-2 col-span-1", title: "ancient whisper" },
    { seed: "gal23", size: "square", type: "square", span: "", spanDesktop: "row-span-1 col-span-1", title: "neon nights" },
    { seed: "gal24", size: "standard-landscape", type: "landscape", span: "", spanDesktop: "row-span-1 col-span-1", title: "zenith" },
  ];

  const getImageDimensions = (size: string) => {
    switch(size) {
      case 'tall': return '600/1000';
      case 'standard-portrait': return '600/800';
      case 'wide': return '1000/600';
      case 'standard-landscape': return '800/600';
      case 'square': return '600/600';
      default: return '600/600';
    }
  };

  const getSpanClass = (img: typeof galleryImages[0]) => {
    const mobileSpan = img.span || '';
    const desktopSpan = img.spanDesktop || '';
    
    if (!mobileSpan && !desktopSpan) return '';
    if (!mobileSpan) return `sm:${desktopSpan.split(' ').join(' sm:')}`;
    if (!desktopSpan) return mobileSpan;
    
    return `${mobileSpan} sm:${desktopSpan.split(' ').join(' sm:')}`;
  };

  return (
    <motion.div
      key="gallery-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="min-h-screen w-full relative z-[60]"
      style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}
    >
      {/* Navigation */}
      <nav className="fixed top-4 sm:top-6 md:top-8 left-0 w-full z-[70] px-4 sm:px-6 md:px-12 flex justify-between items-center pointer-events-none">
        <motion.div 
          style={{ opacity: backButtonOpacity, pointerEvents: backButtonPointerEvents as any }}
          onClick={onBack}
          className="flex items-center gap-2 sm:gap-3 md:gap-4 cursor-pointer group pointer-events-auto"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border border-[color:var(--border-color)] flex items-center justify-center transition-all duration-500 group-hover:bg-[color:var(--text-color)] group-hover:text-[color:var(--bg-color)]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.4em] opacity-40 group-hover:opacity-100 transition-opacity">{t('gallery_back')}</span>
        </motion.div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <span className="text-[9px] sm:text-[10px] md:text-[11px] uppercase tracking-[0.3em] sm:tracking-[0.4em] font-medium opacity-40">{t('gallery_label')}</span>
        </div>
      </nav>

      <main className="pt-24 sm:pt-28 md:pt-36 pb-16 sm:pb-24 px-3 sm:px-4 md:px-6">
        <div className="max-w-[1920px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-8 sm:mb-12 md:mb-16 px-1 sm:px-2 space-y-2 sm:space-y-4"
          >
            <h4 className="text-[10px] sm:text-[12px] uppercase tracking-[0.3em] sm:tracking-[0.4em] opacity-30 font-bold">{t('gallery_title')}</h4>
            <h1 className="glossy-text text-3xl sm:text-5xl md:text-8xl tracking-tighter leading-none">
              {t('gallery_heading')}
            </h1>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 grid-flow-dense gap-3 sm:gap-3 md:gap-4">
            {galleryImages.map((img, index) => (
              <motion.div
                key={img.seed}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03, duration: 0.6 }}
                className={`relative group overflow-hidden rounded-lg sm:rounded-xl md:rounded-2xl ${img.spanDesktop}`}
              >
                <img
                  src={`https://picsum.photos/seed/${img.seed}/${getImageDimensions(img.size)}`}
                  alt={img.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--overlay-gradient-from)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-3 sm:p-4 md:p-6">
                  <span className="text-[10px] sm:text-[10px] uppercase tracking-[0.3em] opacity-60 mb-0.5 sm:mb-1">{img.type}</span>
                  <h3 className="text-sm sm:text-base md:text-xl font-light tracking-tight">{img.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer showCTA={true} />
    </motion.div>
  );
};

export default Gallery;
