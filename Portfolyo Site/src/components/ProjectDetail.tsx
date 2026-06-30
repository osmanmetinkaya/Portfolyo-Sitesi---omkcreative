/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Footer from "./Footer";
import { useI18n } from "../i18n";
import { getProjectAssets } from "../data/projectAssets";

interface ProjectDetailProps {
  id: number;
  onBack: () => void;
}

const ProjectDetail = ({ id, onBack }: ProjectDetailProps) => {
  const { t } = useI18n();
  const assets = getProjectAssets(id);

  // Proje-bazlı metin override: t() eksik anahtarda anahtarın kendisini döner,
  // bunu sentinel olarak kullanıp yoksa ortak metne düşeriz.
  const tOverride = (key: string, fallback: string) => {
    const v = t(key as any);
    return v === key ? t(fallback as any) : v;
  };
  const tagline = tOverride(`project_${id}_tagline`, 'project_digital_exp');
  const story = tOverride(`project_${id}_story`, 'project_story_text');
  const role = tOverride(`project_${id}_role`, 'project_role_desc');
  const mainDesc = tOverride(`project_${id}_main`, 'project_main_desc');
  const vision = tOverride(`project_${id}_vision`, 'project_vision_text');
  const techKey = `project_${id}_tech`;
  const tech = t(techKey as any) === techKey ? 'React, Three.js, Framer Motion' : t(techKey as any);

  const heroSrc = assets.hero ?? `https://picsum.photos/seed/proje${id}/1280/720`;
  const gridSrc = (i: number) =>
    assets.grid?.[i] ?? `https://picsum.photos/seed/proje${id}${i === 0 ? 'a' : 'b'}/640/640`;
  const wideSrc = assets.wide ?? `https://picsum.photos/seed/proje${id}c/1280/720`;
  const gallerySrcs =
    assets.gallery ??
    ['d', 'e', 'f', 'g', 'h'].map((s) => `https://picsum.photos/seed/proje${id}${s}/512/640`);
  const videoList = assets.videos ?? (assets.video ? [assets.video] : []);
  const galleryCardClass =
    assets.galleryAspect === 'landscape'
      ? 'flex-none w-[300px] sm:w-[460px] md:w-[680px] aspect-[3/2] rounded-xl sm:rounded-2xl overflow-hidden bg-[color:var(--glass-bg)] snap-start'
      : 'flex-none w-[220px] sm:w-[300px] md:w-[500px] aspect-[4/5] rounded-xl sm:rounded-2xl overflow-hidden bg-[color:var(--glass-bg)] snap-start';
  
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

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const { scrollY } = useScroll();
  const backButtonOpacity = useTransform(scrollY, [0, 100], [1, 0]);
  const backButtonPointerEvents = useTransform(scrollY, [0, 100], ["auto", "none"]);

  return (
    <motion.div
      key="project-detail"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="min-h-[100dvh] w-full relative z-[60]"
      style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}
    >
      {/* Navigation — proje etiketi solda (sağ üst global dil/tema kontrolleriyle
          çakışmasın diye geri butonunun yanında). */}
      <nav className="fixed top-4 sm:top-6 md:top-8 left-0 w-full z-[70] px-4 sm:px-6 md:px-12 flex items-center gap-3 sm:gap-5 pointer-events-none">
        <motion.div
          style={{ opacity: backButtonOpacity, pointerEvents: backButtonPointerEvents as any }}
          onClick={onBack}
          className="flex items-center gap-2 sm:gap-3 md:gap-4 cursor-pointer group pointer-events-auto"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border border-[color:var(--border-color)] flex items-center justify-center transition-all duration-500 group-hover:bg-[color:var(--text-color)] group-hover:text-[color:var(--bg-color)]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.4em] opacity-40 group-hover:opacity-100 transition-opacity">{t('gallery_back')}</span>
        </motion.div>

        <span className="text-[9px] sm:text-[10px] md:text-[11px] uppercase tracking-[0.3em] sm:tracking-[0.4em] font-medium opacity-40">{t('project_detail_label')} 0{id}</span>
      </nav>

      <main className="pt-24 sm:pt-28 md:pt-36 pb-16 sm:pb-24 px-3 sm:px-4 md:px-8">
        <div className="max-w-[1600px] mx-auto space-y-8 sm:space-y-12">
          {/* Hero Image Section — görsel her zaman koyu olduğu için overlay metin
              + scrim renkleri temadan bağımsız sabitlenir (light modda lacivert
              metin koyu görselde okunmuyordu). */}
          <div
            className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl sm:rounded-3xl overflow-hidden group"
            style={{
              color: '#f0ffc2',
              '--text-color': '#f0ffc2',
              '--accent-color': '#f0ffc2',
              '--overlay-gradient-from': 'rgba(0, 0, 0, 0.85)',
            } as React.CSSProperties}
          >
            <motion.img
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: [0.2, 0.65, 0.3, 0.9] }}
              src={heroSrc}
              alt={`Project ${id}`}
              referrerPolicy="no-referrer"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
            />

            {/* Overlay for Text Contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--overlay-gradient-from)] via-transparent to-transparent opacity-60" />

            {/* Project Info Overlay */}
            <div className="absolute bottom-0 left-0 w-full p-4 sm:p-6 md:p-12 flex justify-between items-end">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                <h1 className="glossy-text text-preserve text-2xl sm:text-4xl md:text-8xl tracking-tighter leading-none">
                  {t(`project_${id}_title` as any)}
                </h1>
                <p className="text-[10px] sm:text-[11px] md:text-[12px] uppercase tracking-[0.3em] sm:tracking-[0.4em] opacity-60 mt-2 sm:mt-4">
                  {tagline}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 1 }}
                className="text-right"
              >
                <span className="text-[10px] sm:text-[11px] md:text-[12px] font-mono tracking-widest opacity-40">
                  {t(`project_${id}_date` as any)}
                </span>
                {t(`project_${id}_location` as any) && (
                  <span className="block text-[10px] sm:text-[11px] md:text-[12px] font-mono tracking-widest opacity-30 mt-1">
                    {t(`project_${id}_location` as any)}
                  </span>
                )}
              </motion.div>
            </div>
          </div>

          {/* Project Content Section */}
          <div className="space-y-16 sm:space-y-24 md:space-y-32 pt-6 sm:pt-12">
            {/* Story Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl"
            >
              <div className="space-y-3 sm:space-y-6">
                <h4 className="text-[10px] sm:text-[12px] md:text-[14px] uppercase tracking-[0.3em] sm:tracking-[0.4em] opacity-30 font-bold">{t('project_story_title')}</h4>
                <p className="text-lg sm:text-2xl md:text-5xl leading-[1.2] sm:leading-[1.1] opacity-80 font-light tracking-tight">
                  {story}
                </p>
              </div>
            </motion.div>

            {/* Role & Tech Block */}
            <div className="grid grid-cols-2 sm:grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 md:gap-12">
              <div className="md:col-span-4 space-y-6 sm:space-y-8">
                <div className="space-y-1 sm:space-y-2">
                  <h4 className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] opacity-20 font-bold">{t('project_role_title')}</h4>
                  <p className="text-xs sm:text-sm opacity-60">{role}</p>
                </div>
                <div className="space-y-1 sm:space-y-2">
                  <h4 className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] opacity-20 font-bold">{t('project_tech_title')}</h4>
                  <p className="text-xs sm:text-sm opacity-60">{tech}</p>
                </div>
              </div>
            </div>

            {/* Image Grid Content */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="aspect-square rounded-2xl sm:rounded-3xl overflow-hidden bg-[color:var(--glass-bg)]"
              >
                <img
                  src={gridSrc(0)}
                  alt="Detail 1"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="aspect-square rounded-2xl sm:rounded-3xl overflow-hidden bg-[color:var(--glass-bg)]"
              >
                <img
                  src={gridSrc(1)}
                  alt="Detail 2"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </motion.div>
            </div>

            {/* Main Project Description */}
            <div className="max-w-4xl mx-auto text-center px-2">
              <p className="text-sm sm:text-base md:text-xl leading-relaxed opacity-40 font-light">
                {mainDesc}
              </p>
            </div>

            {/* Wide Image Content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl sm:rounded-3xl overflow-hidden bg-[color:var(--glass-bg)]"
            >
              <img
                src={wideSrc}
                alt="Wide Detail"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </motion.div>

            {/* Loop Video(s) */}
            {videoList.map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-full aspect-video rounded-2xl sm:rounded-3xl overflow-hidden bg-[color:var(--glass-bg)]"
              >
                <video
                  src={src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload={i === 0 ? 'metadata' : 'none'}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}

            {/* Final Vision Text */}
            <div className="max-w-3xl mx-auto text-center space-y-4 sm:space-y-8 py-12 sm:py-24 px-2">
              <h3 className="text-xl sm:text-2xl md:text-4xl glossy-text">{t('project_vision_title')}</h3>
              <p className="text-sm sm:text-base md:text-lg opacity-40 font-light leading-relaxed">
                {vision}
              </p>
            </div>

            {/* Scrollable Gallery Section */}
            <div className="space-y-4 sm:space-y-8 pb-16 sm:pb-32">
              <h4 className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.4em] opacity-20 font-bold">{t('project_gallery')}</h4>

              <div className="relative group/gallery">
                {/* Navigation Buttons - Hidden on small mobile */}
                <button
                  type="button"
                  aria-label={t('project_gallery_prev')}
                  onClick={() => {
                    const el = document.getElementById('gallery-scroll');
                    if (el) el.scrollBy({ left: -400, behavior: 'smooth' });
                  }}
                  className="absolute left-2 sm:left-4 top-[calc(50%-16px)] -translate-y-1/2 w-10 h-10 sm:w-14 sm:h-14 rounded-full border border-[color:var(--border-color)] bg-[color:var(--glass-bg)] backdrop-blur-md flex items-center justify-center hover:bg-[color:var(--text-color)] hover:text-[color:var(--bg-color)] transition-all duration-500 z-20 opacity-40 hover:opacity-100"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <button
                  type="button"
                  aria-label={t('project_gallery_next')}
                  onClick={() => {
                    const el = document.getElementById('gallery-scroll');
                    if (el) el.scrollBy({ left: 400, behavior: 'smooth' });
                  }}
                  className="absolute right-2 sm:right-4 top-[calc(50%-16px)] -translate-y-1/2 w-10 h-10 sm:w-14 sm:h-14 rounded-full border border-[color:var(--border-color)] bg-[color:var(--glass-bg)] backdrop-blur-md flex items-center justify-center hover:bg-[color:var(--text-color)] hover:text-[color:var(--bg-color)] transition-all duration-500 z-20 opacity-40 hover:opacity-100"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <div
                  id="gallery-scroll"
                  className="flex gap-3 sm:gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 sm:pb-8 px-4 sm:px-0 -mx-4 sm:-mx-1"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                  {gallerySrcs.map((src, index) => (
                    <motion.div
                      key={src}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className={galleryCardClass}
                    >
                      <img
                        src={src}
                        alt={`Gallery ${index + 1}`}
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </motion.div>
  );
};

export default ProjectDetail;
