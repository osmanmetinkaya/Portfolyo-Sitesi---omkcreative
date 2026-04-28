/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import Footer from "./Footer";
import { useI18n } from "../i18n";

interface ServicesProps {
  onBack: () => void;
  onSelectService: (id: number) => void;
}

const Services = ({ onBack, onSelectService }: ServicesProps) => {
  const { scrollY } = useScroll();
  const backButtonOpacity = useTransform(scrollY, [0, 100], [1, 0]);
  const backButtonPointerEvents = useTransform(scrollY, [0, 100], ["auto", "none"]);
  const { t } = useI18n();

  const services = [
    {
      title: t('service_1_title'),
      description: t('service_1_desc'),
      image: "https://picsum.photos/seed/3dmod/512/640"
    },
    {
      title: t('service_2_title'),
      description: t('service_2_desc'),
      image: "https://picsum.photos/seed/3dspace/512/640"
    },
    {
      title: t('service_3_title'),
      description: t('service_3_desc'),
      image: "https://picsum.photos/seed/graphic/512/640"
    },
    {
      title: t('service_4_title'),
      description: t('service_4_desc'),
      image: "https://picsum.photos/seed/concept/512/640"
    }
  ];

  return (
    <motion.div
      key="services-page"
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
          <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.4em] opacity-40 group-hover:opacity-100 transition-opacity">{t('services_back')}</span>
        </motion.div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <span className="text-[9px] sm:text-[10px] md:text-[11px] uppercase tracking-[0.3em] sm:tracking-[0.4em] font-medium opacity-40">{t('services_label')}</span>
        </div>
      </nav>

      <main className="pt-24 sm:pt-28 md:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto space-y-16 sm:space-y-24 md:space-y-32">
          {/* Hero Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-3 sm:space-y-6"
          >
            <h4 className="text-[10px] sm:text-[12px] md:text-[14px] uppercase tracking-[0.3em] sm:tracking-[0.4em] opacity-30 font-bold">{t('services_title')}</h4>
            <h1 className="glossy-text text-3xl sm:text-5xl md:text-8xl tracking-tighter leading-none">
              {t('services_heading')}
            </h1>
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 sm:gap-x-12 gap-y-16 sm:gap-y-24 md:gap-y-32">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="group space-y-4 sm:space-y-8"
              >
                <div className="aspect-[4/5] sm:aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden relative" style={{ backgroundColor: 'var(--glass-bg)' }}>
                  <img
                    src={service.image}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--overlay-gradient-from)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </div>
                <div className="space-y-2 sm:space-y-4">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-light tracking-tight opacity-80 group-hover:opacity-100 transition-opacity">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base opacity-40 font-light leading-relaxed max-w-md">
                    {service.description}
                  </p>
                  <motion.button 
                    onClick={() => onSelectService(index)}
                    whileHover={{ x: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="flex items-center gap-2 mt-6 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] font-semibold opacity-60 group-hover:opacity-100 transition-all cursor-pointer"
                  >
                    {t('services_detail_btn')}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="py-16 sm:py-24 md:py-32 border-t flex flex-col items-center text-center space-y-8 sm:space-y-12" style={{ borderColor: 'var(--border-subtle)' }}>
            <h2 className="text-2xl sm:text-3xl md:text-5xl glossy-text max-w-3xl leading-tight">
              {t('services_cta_title')} <br /> {t('services_cta_title2')}
            </h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const footer = document.querySelector('footer');
                footer?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 sm:px-12 py-4 sm:py-5 rounded-full border border-[color:var(--border-color)] hover:bg-[color:var(--text-color)] hover:text-[color:var(--bg-color)] transition-all duration-500 text-[9px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.4em]"
            >
              {t('services_cta_btn')}
            </motion.button>
          </div>
        </div>
      </main>
      <Footer showCTA={false} />
    </motion.div>
  );
};

export default Services;
