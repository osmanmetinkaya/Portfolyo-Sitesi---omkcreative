/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useI18n } from "../i18n";
import { getProjectAssets } from "../data/projectAssets";

interface ProjectRowProps {
  projectNum: number;
  onSelect: (id: number) => void;
  onSelect3D?: (id: number) => void;
}

const ProjectRow: React.FC<ProjectRowProps> = ({ projectNum, onSelect, onSelect3D }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { t } = useI18n();

  const hoverImage =
    getProjectAssets(projectNum).hero ?? `https://picsum.photos/seed/proje${projectNum}/512/288`;

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.closest('.project-row')?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
  };

  return (
    <div className="project-row relative py-1 sm:py-2 md:py-4 overflow-visible">
      <div className="flex items-center justify-between px-2 sm:px-4">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {/* Project Number */}
          <span className="text-[10px] sm:text-[12px] font-mono tracking-widest opacity-40 flex-shrink-0" style={{ color: 'var(--text-color)' }}>
            0{projectNum}
          </span>

          {/* Hover Trigger Area - Only for Project Title */}
          <div 
            className="relative cursor-pointer pl-3 sm:pl-4 pr-4 sm:pr-8 py-4 sm:py-6 rounded-l-2xl transition-all duration-700
                       group/item md:min-w-[700px] liquid-glass flex-1 min-w-0"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onMouseMove={handleMouseMove}
            onClick={() => onSelect(projectNum)}
          >
            {/* Liquid Glass Background */}
            <div className="absolute inset-0 opacity-0 group-hover/item:opacity-100 transition-all duration-700 pointer-events-none
                          backdrop-blur-3xl rounded-l-2xl"
                 style={{ 
                   background: `
                     linear-gradient(135deg, var(--shimmer-mid) 0%, transparent 50%, var(--shimmer-soft) 100%),
                     linear-gradient(to right, var(--project-hover), transparent 80%)
                   `,
                   boxShadow: `inset 0 1px 0 0 var(--glass-inset-top), inset 0 -1px 0 0 var(--glass-inset-bottom), 0 8px 32px var(--glass-shadow)`
                 }} />


            <h3 className="relative z-10 glossy-text text-preserve text-lg sm:text-xl md:text-4xl tracking-tight transition-all duration-500 group-hover/item:translate-x-2">
              {t(`project_${projectNum}_title` as any)}
            </h3>
            <div className="relative z-10 flex items-center gap-2 mt-0.5 sm:mt-1 transition-all duration-500 group-hover/item:translate-x-2">
              <span className="text-[9px] sm:text-[10px] opacity-40 tracking-[0.2em]" style={{ color: 'var(--text-color)' }}>
                {t(`project_${projectNum}_date` as any)}
              </span>
              {t(`project_${projectNum}_location` as any) && (
                <>
                  <span className="text-[9px] sm:text-[10px] opacity-20" style={{ color: 'var(--text-color)' }}>—</span>
                  <span className="text-[9px] sm:text-[10px] opacity-30 tracking-[0.15em]" style={{ color: 'var(--text-color)' }}>
                    {t(`project_${projectNum}_location` as any)}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3 sm:gap-6 flex-shrink-0 ml-2">
          <span className="hidden md:block text-[8px] tracking-[0.2em] uppercase opacity-10" style={{ color: 'var(--text-color)' }}>{t('project_3d_label')}</span>
          <motion.button
            type="button"
            aria-label={t('project_3d_view')}
            whileHover={{ scale: 1.1, backgroundColor: 'var(--btn-hover-bg)', color: 'var(--btn-hover-text)', borderColor: 'var(--btn-hover-bg)' }}
            className="w-10 h-10 sm:w-10 sm:h-10 md:w-9 md:h-9 rounded-full border flex items-center justify-center transition-all duration-500 cursor-pointer group/btn"
            style={{
              borderColor: 'var(--border-color)',
              backgroundColor: 'transparent',
              color: 'var(--text-color)'
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (onSelect3D) onSelect3D(projectNum);
            }}
          >
            <svg width="9" height="9" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M1 11L11 1M11 1H1M11 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Hover Image Reveal - Hidden on mobile/touch */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              x: mousePos.x + 100,
              y: mousePos.y - 140
            }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: [0.215, 0.61, 0.355, 1] }}
            className="pointer-events-none absolute z-20 w-[240px] sm:w-[320px] aspect-video overflow-hidden rounded-lg shadow-[0_30px_60px_var(--overlay-heavy)] hidden md:block"
            style={{ left: 0, top: 0 }}
          >
            <img
              src={hoverImage}
              alt={`${t('project_label')} ${projectNum}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--overlay-gradient-mid)] to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectRow;
