import { motion, useReducedMotion } from 'motion/react';
import tplCafeBrewImg from '../assets/images/tpl_cafe_brew_1795619397127.jpg';
import tplDentalClinicImg from '../assets/images/tpl_dental_clinic_1795619397110.jpg';
import tplEsportsArenaImg from '../assets/images/tpl_esports_arena_1795619397378.jpg';
import tplGymFloorImg from '../assets/images/tpl_gym_floor_1795619396283.jpg';
import tplIndianThaliImg from '../assets/images/tpl_indian_thali_1795619399992.jpg';
import tplSilkBoutiqueImg from '../assets/images/tpl_silk_boutique_1795619397900.jpg';
import {
  CARD_REVEAL_EASE,
  HERO_COPY_BLUR_CLEAR,
  HERO_FLANK_CARDS,
  type HeroFlankCardSpec,
  type HeroFlankImageKey,
} from '../utils/staggerReveal';

interface HeroFlankCardsProps {
  enabled: boolean;
}

const FLANK_IMAGES: Record<HeroFlankImageKey, string> = {
  esports: tplEsportsArenaImg,
  dental: tplDentalClinicImg,
  cafe: tplCafeBrewImg,
  boutique: tplSilkBoutiqueImg,
  gym: tplGymFloorImg,
  thali: tplIndianThaliImg,
};

function getThemeClasses(theme: HeroFlankCardSpec['theme']): {
  surface: string;
  chrome: string;
  title: string;
  sub: string;
  pill: string;
} {
  switch (theme) {
    case 'light':
      return {
        surface: 'border-slate-200/80 bg-[#F8FAFC] text-slate-900',
        chrome: 'border-slate-200 bg-white text-slate-500',
        title: 'text-slate-900',
        sub: 'text-slate-600',
        pill: 'bg-slate-900/5 text-slate-700',
      };
    case 'cream':
      return {
        surface: 'border-amber-200/75 bg-[#FFFBEB] text-[#1F140A]',
        chrome: 'border-amber-200/70 bg-[#FEF3C7]/60 text-amber-900/70',
        title: 'text-[#1F140A]',
        sub: 'text-[#78350F]',
        pill: 'bg-amber-900/10 text-amber-900',
      };
    case 'neon':
      return {
        surface: 'border-violet-400/40 bg-[#120D29] text-white',
        chrome: 'border-white/15 bg-[#0A081C] text-violet-200/80',
        title: 'text-white',
        sub: 'text-violet-200/85',
        pill: 'bg-white/10 text-violet-100',
      };
    case 'dark':
    default:
      return {
        surface: 'border-white/15 bg-[#0F1524] text-white',
        chrome: 'border-white/10 bg-[#080B13] text-slate-300',
        title: 'text-white',
        sub: 'text-slate-300',
        pill: 'bg-white/10 text-slate-200',
      };
  }
}

function getResponsiveEdgeOffsetClass(card: HeroFlankCardSpec): string {
  switch (card.id) {
    case 'flank-left-esports':
      return 'top-14 -left-24 min-[1440px]:-left-6 w-[160px]';
    case 'flank-right-boutique':
      return 'top-12 -right-24 min-[1440px]:-right-5 w-[146px]';
    case 'flank-left-dental':
      return 'top-[232px] -left-28 min-[1440px]:-left-8 w-[156px]';
    case 'flank-right-gym':
      return 'top-[224px] -right-28 min-[1440px]:-right-7 w-[162px]';
    case 'flank-left-cafe':
      return 'bottom-12 -left-24 min-[1440px]:-left-5 w-[158px]';
    case 'flank-right-thali':
      return 'bottom-12 -right-24 min-[1440px]:-right-4 w-[144px]';
    default:
      return card.positionClass;
  }
}

export function HeroFlankCards({ enabled }: HeroFlankCardsProps) {
  const shouldReduceMotion = useReducedMotion();
  const animateMotion = enabled && !shouldReduceMotion;

  return (
    <div
      aria-hidden="true"
      data-testid="hero-flank-cards"
      className="pointer-events-none absolute inset-0 z-[5] hidden overflow-hidden select-none min-[1280px]:block"
    >
      {HERO_FLANK_CARDS.map((card) => {
        const theme = getThemeClasses(card.theme);
        const imgSrc = FLANK_IMAGES[card.imageKey];

        return (
          <motion.div
            key={card.id}
            data-testid={card.id}
            data-flank-side={card.side}
            initial={
              animateMotion
                ? {
                    opacity: 0,
                    x: card.offsetFromX,
                    y: 22,
                    scale: 0.84,
                    rotate: card.rotateDeg * 1.4,
                    filter: 'blur(6px)',
                  }
                : {
                    opacity: 0.92,
                    x: 0,
                    y: 0,
                    scale: 1,
                    rotate: card.rotateDeg,
                    filter: HERO_COPY_BLUR_CLEAR,
                  }
            }
            animate={{
              opacity: 0.92,
              x: 0,
              y: 0,
              scale: 1,
              rotate: card.rotateDeg,
              filter: HERO_COPY_BLUR_CLEAR,
            }}
            transition={
              animateMotion
                ? {
                    duration: 0.56,
                    delay: card.delaySec,
                    ease: CARD_REVEAL_EASE,
                  }
                : { duration: 0.01 }
            }
            className={`absolute ${getResponsiveEdgeOffsetClass(card)}`}
          >
            <motion.div
              animate={
                animateMotion
                  ? { y: [0, -card.floatAmpPx, 0] }
                  : { y: 0 }
              }
              transition={
                animateMotion
                  ? {
                      duration: card.floatDurationSec,
                      delay: card.delaySec + 0.56,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
                  : { duration: 0 }
              }
              className={`overflow-hidden border shadow-[0_24px_55px_-10px_rgba(0,0,0,0.72)] ${
                card.isMobileShape ? 'rounded-[20px] p-1' : 'rounded-xl'
              } ${theme.surface}`}
            >
              {/* Miniature Top Browser or Mobile Status Bar */}
              <div
                className={`flex items-center justify-between border-b px-2 py-1 text-[8px] font-semibold ${
                  card.isMobileShape ? 'rounded-t-[15px]' : ''
                } ${theme.chrome}`}
              >
                {card.isMobileShape ? (
                  <>
                    <span>9:41</span>
                    <span className="h-1.5 w-6 rounded-full bg-current opacity-25" />
                    <span>5G</span>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="truncate font-mono text-[7.5px] opacity-80">
                      {card.domain}
                    </span>
                  </>
                )}
              </div>

              {/* Miniature Visual Body */}
              <div className="p-2">
                <div className="relative h-12 w-full overflow-hidden rounded-md">
                  <img
                    src={imgSrc}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span
                    style={{ backgroundColor: card.accentHex }}
                    className="absolute bottom-1 left-1 rounded px-1.5 py-0.5 text-[7px] font-extrabold text-white shadow"
                  >
                    {card.category}
                  </span>
                </div>

                <p className={`mt-1.5 truncate font-display text-[10px] font-extrabold ${theme.title}`}>
                  {card.brandName}
                </p>
                <p className={`truncate text-[8px] font-medium ${theme.sub}`}>
                  {card.priceOrMetric}
                </p>

                <div className="mt-1.5 flex items-center justify-between gap-1">
                  <span
                    style={{ backgroundColor: card.accentHex }}
                    className="rounded px-1.5 py-0.5 text-[7.5px] font-bold text-white"
                  >
                    {card.ctaLabel}
                  </span>
                  <span className={`rounded px-1.5 py-0.5 text-[7px] font-semibold ${theme.pill}`}>
                    ₹999
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
