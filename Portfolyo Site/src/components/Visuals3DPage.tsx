import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import ModelViewer from './ModelViewer';
import { GlitchText } from './Hero';
import { useI18n } from '../i18n';

interface Props {
  id: number;
  onBack: () => void;
}

export default function Visuals3DPage({ id, onBack }: Props) {
  const { t } = useI18n();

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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="relative w-full min-h-[200vh]"
      style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}
    >
      {/* Geri Dönüş ve Kontrol Butonu */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        onClick={onBack}
        className="fixed top-8 sm:top-10 left-4 sm:left-8 z-[70] flex items-center gap-2 group cursor-pointer 
                 backdrop-blur-md px-4 py-3 rounded-full border border-[color:var(--border-color)] hover:bg-[color:var(--glass-bg)] transition-colors"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:-translate-x-1">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        <span className="text-[var(--text-color)] text-xs tracking-[0.2em] uppercase font-mono">{t('visuals3d_back')}</span>
      </motion.button>

      {/* Karşılama Alanı: Arkada Sabit (Sticky Parallax Etkisi) */}
      <div className="sticky top-0 w-full h-[100svh] flex flex-col items-center justify-center z-0 overflow-hidden">
        {/* CSS Tabanlı Anında Yüklenen Zemin (Gecikme Yapmaz) */}
        <div className="absolute inset-0">
          <div className="absolute inset-0" style={{ backgroundColor: 'var(--bg-color)' }} />
          <div className="absolute inset-0 bg-gradient-to-tr from-[var(--overlay-soft)] to-transparent opacity-50" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[100px]" style={{ backgroundColor: 'var(--glow-blob)' }} />
        </div>

        {/* Karşılama Metinleri */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative z-10 flex flex-col items-center"
        >
          <div className="text-5xl sm:text-7xl md:text-[8rem] font-bold tracking-tighter leading-none text-center max-w-5xl px-4 flex flex-col md:flex-row md:flex-wrap justify-center gap-x-4 md:gap-x-8 drop-shadow-2xl">
            {/* Proje Numarası Detayı (IDE unused-var uyarısını önler) */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-40 tracking-[0.4em] text-[10px] sm:text-xs uppercase font-mono">
              {t('visuals3d_project_label')} 0{id} {t('visuals3d_suffix')}
            </div>
            <GlitchText text={t('visuals3d_line1')} gradient="bg-gradient-to-b from-[var(--gradient-hero-from)] to-[var(--gradient-hero-mid)]" addDelay={0} isSmooth={true} />
            <div className="flex justify-center gap-x-4 md:gap-x-8 mt-2 md:mt-0">
              <GlitchText text={t('visuals3d_line2')} gradient="bg-gradient-to-b from-[var(--gradient-hero-mid)] to-[var(--gradient-hero-faint)]" addDelay={400} isSmooth={true} />
              <GlitchText text={t('visuals3d_line3')} gradient="bg-gradient-to-b from-[var(--gradient-hero-faint)] to-[var(--gradient-hero-ghost)]" addDelay={800} isSmooth={true} />
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 opacity-50 text-xs sm:text-sm tracking-[0.2em] font-mono uppercase text-center max-w-sm flex flex-col items-center gap-4"
          >
            {t('visuals3d_scroll')}
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="w-[1px] h-12 bg-gradient-to-b from-[var(--scroll-indicator)] to-transparent" />
          </motion.div>
        </motion.div>
      </div>

      {/* Kaydırılabilir Model Viewport Alanı (Yukarıdaki alanın üzerine biner) */}
      <div className="relative w-full h-[100svh] border-t border-[color:var(--border-color)] rounded-t-[2.5rem] sm:rounded-t-[4rem] shadow-[0_-20px_50px_var(--overlay-heavy)] z-10 flex flex-col" style={{ backgroundColor: 'var(--bg-color)' }}>

        <div className="flex-1 w-full relative pt-12 sm:pt-16 pb-8 border-b border-[color:var(--border-color)] overflow-hidden rounded-t-[2.5rem] sm:rounded-t-[4rem]">
          {/* Model Ekranı */}
          <ModelViewer url="placeholder" format="placeholder" />

          {/* 3D Ekranı İçi Arayüzler */}
          <div className="absolute bottom-8 left-8 sm:left-12 pointer-events-none flex flex-col" style={{ color: 'var(--text-color)' }}>
            <p className="text-[9px] sm:text-[10px] tracking-[0.2em] opacity-50 uppercase mb-1 font-mono">{t('visuals3d_view_label')}</p>
            <p className="text-lg sm:text-2xl tracking-tight glossy-text">{t('visuals3d_view_title')}</p>
          </div>

          <div className="absolute bottom-8 right-8 sm:right-12 pointer-events-none hidden sm:flex flex-col items-end" style={{ color: 'var(--text-color)' }}>
            <p className="text-[10px] tracking-[0.2em] opacity-40 uppercase font-mono">{t('visuals3d_controls_label')}</p>
            <p className="text-sm tracking-widest mt-1 opacity-70">{t('visuals3d_controls_desc')}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
