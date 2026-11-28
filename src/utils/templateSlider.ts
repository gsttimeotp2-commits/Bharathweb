import type { TemplateId } from '../data/templatesData';

export const FAST_SLIDE_INTERVAL_MS = 2400;

export interface SlideAtmosphere {
  stageGradient: string;
  glowPrimary: string;
  glowSecondary: string;
  ctaGradient: string;
  ctaTextHex: string;
  accentHex: string;
  borderTintClass: string;
}

export const SLIDE_ATMOSPHERES: Record<TemplateId, SlideAtmosphere> = {
  'fitzone-gym': {
    stageGradient: 'from-[#4E0D21] via-[#1C0A15] to-[#080B12]',
    glowPrimary: 'rgba(244, 63, 94, 0.34)',
    glowSecondary: 'rgba(251, 146, 60, 0.24)',
    ctaGradient: 'linear-gradient(135deg, #F43F5E 0%, #FB923C 100%)',
    ctaTextHex: '#FFFFFF',
    accentHex: '#FB7185',
    borderTintClass: 'border-rose-400/30',
  },
  'brew-house-cafe': {
    stageGradient: 'from-[#4D240A] via-[#221107] to-[#090B11]',
    glowPrimary: 'rgba(245, 158, 11, 0.34)',
    glowSecondary: 'rgba(234, 88, 12, 0.24)',
    ctaGradient: 'linear-gradient(135deg, #FDE047 0%, #F59E0B 60%, #EA580C 100%)',
    ctaTextHex: '#180D03',
    accentHex: '#FBBF24',
    borderTintClass: 'border-amber-400/30',
  },
  'pixel-arena-gaming': {
    stageGradient: 'from-[#321066] via-[#171144] to-[#080B18]',
    glowPrimary: 'rgba(139, 92, 246, 0.38)',
    glowSecondary: 'rgba(6, 182, 212, 0.28)',
    ctaGradient: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 52%, #06B6D4 100%)',
    ctaTextHex: '#FFFFFF',
    accentHex: '#22D3EE',
    borderTintClass: 'border-violet-400/35',
  },
  'arogya-clinic': {
    stageGradient: 'from-[#064E49] via-[#0B262B] to-[#070D14]',
    glowPrimary: 'rgba(20, 184, 166, 0.34)',
    glowSecondary: 'rgba(56, 189, 248, 0.22)',
    ctaGradient: 'linear-gradient(135deg, #2DD4BF 0%, #0D9488 100%)',
    ctaTextHex: '#042320',
    accentHex: '#5EEAD4',
    borderTintClass: 'border-teal-400/30',
  },
  'vastra-boutique': {
    stageGradient: 'from-[#4E0D36] via-[#240B1D] to-[#0A0A12]',
    glowPrimary: 'rgba(236, 72, 153, 0.32)',
    glowSecondary: 'rgba(250, 204, 21, 0.24)',
    ctaGradient: 'linear-gradient(135deg, #F472B6 0%, #D946EF 50%, #FACC15 100%)',
    ctaTextHex: '#1E0615',
    accentHex: '#F9A8D4',
    borderTintClass: 'border-pink-400/30',
  },
  'aura-salon': {
    stageGradient: 'from-[#4B1A2F] via-[#22101B] to-[#0A0B12]',
    glowPrimary: 'rgba(251, 113, 133, 0.32)',
    glowSecondary: 'rgba(253, 224, 71, 0.24)',
    ctaGradient: 'linear-gradient(135deg, #FDA4AF 0%, #F59E0B 100%)',
    ctaTextHex: '#210A12',
    accentHex: '#FDE68A',
    borderTintClass: 'border-amber-300/30',
  },
  'vidya-coaching': {
    stageGradient: 'from-[#102A6B] via-[#0E1A40] to-[#070B16]',
    glowPrimary: 'rgba(59, 130, 246, 0.36)',
    glowSecondary: 'rgba(250, 204, 21, 0.24)',
    ctaGradient: 'linear-gradient(135deg, #38BDF8 0%, #3B82F6 60%, #FACC15 100%)',
    ctaTextHex: '#051329',
    accentHex: '#60A5FA',
    borderTintClass: 'border-sky-400/30',
  },
  'swad-restaurant': {
    stageGradient: 'from-[#5A1F08] via-[#2B1007] to-[#0B0908]',
    glowPrimary: 'rgba(249, 115, 22, 0.36)',
    glowSecondary: 'rgba(250, 204, 21, 0.26)',
    ctaGradient: 'linear-gradient(135deg, #FB923C 0%, #EA580C 55%, #FACC15 100%)',
    ctaTextHex: '#1F0C02',
    accentHex: '#FDBA74',
    borderTintClass: 'border-orange-400/30',
  },
  'sharma-electronics': {
    stageGradient: 'from-[#093454] via-[#0B1E33] to-[#070B13]',
    glowPrimary: 'rgba(14, 165, 233, 0.36)',
    glowSecondary: 'rgba(34, 211, 238, 0.24)',
    ctaGradient: 'linear-gradient(135deg, #22D3EE 0%, #0284C7 100%)',
    ctaTextHex: '#031926',
    accentHex: '#38BDF8',
    borderTintClass: 'border-cyan-400/30',
  },
  'ghar-interiors': {
    stageGradient: 'from-[#3F2E12] via-[#1E170B] to-[#090B10]',
    glowPrimary: 'rgba(234, 179, 8, 0.32)',
    glowSecondary: 'rgba(16, 185, 129, 0.20)',
    ctaGradient: 'linear-gradient(135deg, #FDE047 0%, #D97706 100%)',
    ctaTextHex: '#181102',
    accentHex: '#FDE047',
    borderTintClass: 'border-yellow-400/30',
  },
};

export function clampSlideIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

export function getNextSlideIndex(currentIndex: number, total: number): number {
  if (total <= 1) return 0;
  return (clampSlideIndex(currentIndex, total) + 1) % total;
}

export function getPrevSlideIndex(currentIndex: number, total: number): number {
  if (total <= 1) return 0;
  return (clampSlideIndex(currentIndex, total) - 1 + total) % total;
}

export function formatSlidePosition(index: number, total: number): string {
  if (total <= 0) return '00 / 00';
  const current = String(clampSlideIndex(index, total) + 1).padStart(2, '0');
  const max = String(total).padStart(2, '0');
  return `${current} / ${max}`;
}

export function getSlideAtmosphere(templateId: TemplateId): SlideAtmosphere {
  return SLIDE_ATMOSPHERES[templateId];
}
