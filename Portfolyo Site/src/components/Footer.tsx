/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useI18n } from "../i18n";

interface FooterProps {
  showCTA?: boolean;
}

const Footer = ({ showCTA = true }: FooterProps) => {
  const { t } = useI18n();

  return (
    <footer className="w-full pt-16 sm:pt-24 pb-8 sm:pb-12 px-4 sm:px-6 md:px-12 relative overflow-hidden" 
            style={{ 
              background: 'linear-gradient(to bottom, transparent 0%, var(--overlay-soft) 50%, var(--overlay-mid) 100%)',
              borderTop: '1px solid var(--glass-stroke)',
            }}>
      {/* Atmospheric Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[var(--overlay-line)] to-transparent" />
      <div className="absolute -top-48 left-1/4 w-[600px] h-[600px] bg-[color:var(--glass-bg)] blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-[1200px] mx-auto relative z-10">
        {/* Large Minimal CTA */}
        {showCTA && (
          <div className="mb-16 sm:mb-32 group/cta cursor-pointer">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-3 sm:gap-4"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_12px_rgba(52,211,153,0.6)]" />
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em] opacity-40 font-medium" style={{ color: 'var(--text-color)' }}>
                  {t('footer_available')}
                </span>
              </div>
              <a href="mailto:info@omkcreative.online" className="block overflow-hidden">
                <h2 className="glossy-text text-xl sm:text-2xl md:text-4xl tracking-[-0.01em] transition-transform duration-700 group-hover/cta:-translate-y-2">
                  {t('footer_cta')}
                </h2>
                <div className="h-[1px] w-0 group-hover/cta:w-full transition-all duration-700 bg-[color:var(--border-color)] mt-3 sm:mt-4" />
              </a>
            </motion.div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-16 md:gap-8">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4 sm:space-y-8">
            <img
              src="/logo/logo-light-text-svg.svg"
              alt="omk. design studio"
              className="h-16 sm:h-24 md:h-32 w-auto footer-logo-dark"
            />
            <img
              src="/logo/logo-dark-text-svg.svg"
              alt=""
              aria-hidden="true"
              className="h-16 sm:h-24 md:h-32 w-auto footer-logo-light"
            />
            <p className="max-w-xs opacity-30 text-xs sm:text-sm leading-relaxed font-light" style={{ color: 'var(--text-color)' }}>
              {t('footer_desc')}
            </p>
          </div>
          
          {/* Links Grid */}
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12">
            <div className="space-y-4 sm:space-y-6">
              <h4 className="text-[10px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.4em] opacity-20 font-bold">{t('footer_explore')}</h4>
              <ul className="space-y-2 sm:space-y-3 text-[12px] sm:text-[13px]">
                {[
                  { label: t('footer_link_services'), to: '/services' },
                  { label: t('footer_link_gallery'), to: '/gallery' },
                  { label: t('footer_link_about'), to: '/about' },
                ].map(({ label, to }) => (
                  <li key={to}>
                    <Link to={to} className="opacity-40 hover:opacity-100 transition-all duration-500 hover:translate-x-1 inline-block">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="space-y-4 sm:space-y-6">
              <h4 className="text-[10px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.4em] opacity-20 font-bold">{t('footer_social')}</h4>
              <ul className="space-y-2 sm:space-y-3 text-[12px] sm:text-[13px]">
                {[
                  { label: "instagram", href: "https://www.instagram.com/ometinkayaa" },
                  { label: "behance", href: "https://www.behance.net/osmanmetinkaya" },
                  { label: "linkedin", href: "https://www.linkedin.com/in/osman-metin-kaya-73aaa2259" },
                ].map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="opacity-40 hover:opacity-100 transition-all duration-500 hover:translate-x-1 inline-block"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 sm:space-y-6 col-span-2 md:col-span-1">
              <h4 className="text-[10px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.4em] opacity-20 font-bold">{t('footer_location')}</h4>
              <div className="space-y-1">
                <p className="text-[12px] sm:text-[13px] opacity-40">{t('footer_location_city')}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-16 sm:mt-32 pt-8 sm:pt-12 border-t flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6 text-[10px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.3em] opacity-20 uppercase font-medium" style={{ borderColor: 'var(--border-color)' }}>
          <div className="flex gap-4 sm:gap-8 flex-wrap justify-center">
            <span>{t('footer_copyright')}</span>
            <span className="hidden md:inline">—</span>
            <span>{t('footer_rights')}</span>
          </div>
          <div className="flex gap-4 sm:gap-8">
            <a
              href="https://www.linkedin.com/in/osman-metin-kaya-73aaa2259"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-100 transition-opacity"
            >
              linkedin
            </a>
            <a
              href="mailto:info@omkcreative.online"
              className="hover:opacity-100 transition-opacity"
            >
              info@omkcreative.online
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
