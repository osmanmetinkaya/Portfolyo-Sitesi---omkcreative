import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { useI18n } from '../i18n';

export default function AboutMe({ onBack, onExploreProjects }: { onBack?: () => void, onExploreProjects?: () => void }) {
  const { scrollYProgress } = useScroll();
  const yImage = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const { t } = useI18n();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="min-h-[100dvh] w-full max-w-full relative overflow-hidden"
      style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}
    >
      {/* Top Header */}
      <div className="fixed top-0 left-0 right-0 z-[70] flex items-center justify-between px-6 sm:px-12 py-8 pointer-events-none">
        <button
          onClick={onBack}
          className="pointer-events-auto flex items-center gap-3 opacity-50 hover:opacity-100 transition-colors group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] tracking-[0.3em] uppercase hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity">{t('about_back')}</span>
        </button>
      </div>

      <div className="max-w-[1400px] mx-auto w-full min-h-[100dvh] relative flex items-center">

        {/* Floating Asymmetric Image */}
        <motion.div
          style={{ y: yImage }}
          className="absolute right-0 sm:right-[5%] md:right-[15%] top-[15%] sm:top-[20%] w-full sm:w-[400px] md:w-[460px] max-w-full aspect-[4/5] opacity-25 sm:opacity-100 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-[color:var(--border-color)]"
        >
          <motion.img
            initial={{ scale: 1.05, opacity: 0, filter: "blur(10px)" }}
            animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            src="/profile.jpg"
            alt="Osman Metin Kaya — portrait"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Huge Typographic Statement */}
        <motion.div
          style={{ y: yText }}
          className="relative left-0 z-10 flex flex-col pointer-events-none px-5 sm:px-[10%] py-32 sm:py-40"
        >
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
            className="text-[10px] sm:text-[12px] tracking-[0.4em] uppercase opacity-40 mb-6 sm:mb-12 font-mono"
          >
            {t('about_label')}
          </motion.p>

          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[10rem] font-bold tracking-tighter leading-[0.9] relative z-10">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="block"
            >{t('about_heading_1')}</motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.8 }}
              className="block text-transparent bg-clip-text italic font-light ml-8 sm:ml-24"
              style={{ backgroundImage: 'linear-gradient(to bottom, var(--text-color), var(--gradient-hero-ghost))' }}
            >{t('about_heading_2')}</motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1 }}
            className="mt-12 sm:mt-20 max-w-[280px] sm:max-w-lg text-sm sm:text-base leading-[2] opacity-50 font-light"
          >
            {t('about_text_1')}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.2 }}
            className="mt-6 sm:mt-8 max-w-[280px] sm:max-w-lg text-sm sm:text-base leading-[2] opacity-50 font-light"
          >
            {t('about_text_2')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="mt-12 sm:mt-16 pointer-events-auto w-fit"
          >
            <button
              onClick={onExploreProjects}
              className="group relative flex items-center gap-4 text-[10px] sm:text-xs uppercase tracking-[0.3em] opacity-50 hover:opacity-100 transition-colors"
            >
              <span className="w-12 h-[1px] bg-[color:var(--border-color)] group-hover:w-20 group-hover:bg-[color:var(--text-color)] transition-all duration-500" />
              {t('about_explore')}
            </button>
          </motion.div>
        </motion.div>

      </div>
    </motion.div>
  );
}
