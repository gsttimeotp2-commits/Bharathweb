import {
  BUSINESS_TEMPLATES,
  type BusinessTemplate,
  type ColorPaletteOption,
  type TemplateId,
} from '../data/templatesData';
import type { ResolvedTemplateConfig } from './templateCustomizer';

export type TemplateCategoryFilterId =
  | 'all'
  | 'food-cafe'
  | 'fitness-wellness'
  | 'retail-lifestyle'
  | 'gaming-tech-edu';

export interface TemplateCategoryFilterOption {
  id: TemplateCategoryFilterId;
  label: string;
  templateIds?: TemplateId[];
}

export const TEMPLATE_CATEGORY_FILTERS: TemplateCategoryFilterOption[] = [
  { id: 'all', label: 'All (10)' },
  {
    id: 'food-cafe',
    label: 'Food & Café',
    templateIds: ['brew-house-cafe', 'swad-restaurant'],
  },
  {
    id: 'fitness-wellness',
    label: 'Fitness & Wellness',
    templateIds: ['fitzone-gym', 'arogya-clinic', 'aura-salon'],
  },
  {
    id: 'retail-lifestyle',
    label: 'Retail & Lifestyle',
    templateIds: ['vastra-boutique', 'ghar-interiors'],
  },
  {
    id: 'gaming-tech-edu',
    label: 'Gaming, Tech & Education',
    templateIds: ['pixel-arena-gaming', 'vidya-coaching', 'sharma-electronics'],
  },
];

export const MOST_POPULAR_TEMPLATE_IDS: ReadonlySet<TemplateId> = new Set<TemplateId>([
  'brew-house-cafe',
  'arogya-clinic',
  'vastra-boutique',
]);

export const BOOKING_WHATSAPP_NUMBER = '919595950825';

export function filterTemplates(
  templates: BusinessTemplate[],
  categoryFilter: TemplateCategoryFilterId,
  searchQuery: string
): BusinessTemplate[] {
  const activeFilter = TEMPLATE_CATEGORY_FILTERS.find((f) => f.id === categoryFilter);
  const query = searchQuery.trim().toLowerCase();

  return templates.filter((tpl) => {
    if (
      activeFilter &&
      activeFilter.id !== 'all' &&
      activeFilter.templateIds &&
      !activeFilter.templateIds.includes(tpl.id)
    ) {
      return false;
    }

    if (!query) {
      return true;
    }

    const haystack = [
      tpl.categoryLabel,
      tpl.defaultBrandName,
      tpl.defaultTagline,
      tpl.heroHeadline,
      tpl.contact.city,
      ...tpl.keyFeatures,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}

export interface AccentSwatchOption {
  id: string;
  label: string;
  accentHex: string;
  paletteId?: string;
}

export function getFourAccentSwatches(template: BusinessTemplate): AccentSwatchOption[] {
  const base: AccentSwatchOption[] = template.palettes.slice(0, 3).map((pal: ColorPaletteOption) => ({
    id: pal.id,
    label: pal.label,
    accentHex: pal.accent,
    paletteId: pal.id,
  }));

  const fallbackGold = '#FACC15';
  const hasGold = base.some((s) => s.accentHex.toUpperCase() === fallbackGold);
  const fourthHex = hasGold ? '#22C55E' : fallbackGold;
  const fourthLabel = hasGold ? 'Emerald Spark' : 'Bharath Gold';

  base.push({
    id: `accent-4-${template.id}`,
    label: fourthLabel,
    accentHex: fourthHex,
  });

  return base;
}

export function extractCityDisplay(tagline: string, defaultCity: string): string {
  const cleanTagline = tagline.trim();
  if (!cleanTagline) {
    return defaultCity;
  }
  const bulletSplit = cleanTagline.split('·')[0]?.trim();
  if (bulletSplit && bulletSplit.length >= 2 && bulletSplit.length <= 36) {
    return bulletSplit;
  }
  return defaultCity;
}

export function buildBookingWhatsAppUrl(config: ResolvedTemplateConfig): string {
  const cityLabel = extractCityDisplay(config.tagline, config.template.contact.city);
  const messageLines = [
    'Hi Bharathweb Team! I want to launch my ₹999 website with this template:',
    `• Template: ${config.template.defaultBrandName} (${config.template.categoryLabel})`,
    `• Business Name: ${config.brandName}`,
    `• City / Tagline: ${cityLabel} — ${config.tagline}`,
    `• Accent Color: ${config.palette.label} (${config.palette.accent})`,
    `• Font Style: ${config.font.label}`,
    'Please share the next steps for my 24–48 hr launch!',
  ];
  return `https://wa.me/${BOOKING_WHATSAPP_NUMBER}?text=${encodeURIComponent(messageLines.join('\n'))}`;
}

export function getAllTemplateCount(): number {
  return BUSINESS_TEMPLATES.length;
}

export type CornerBadgeIconKey =
  | 'zap'
  | 'coffee'
  | 'gamepad'
  | 'shield'
  | 'gem'
  | 'sparkles'
  | 'trending'
  | 'flame'
  | 'cpu'
  | 'compass';

export interface TemplateCornerBadge {
  label: string;
  icon: CornerBadgeIconKey;
  borderGradientClass: string;
  innerStyleClass: string;
  shapeClass: string;
  iconColorClass: string;
}

export const TEMPLATE_CORNER_BADGES: Record<TemplateId, TemplateCornerBadge> = {
  'fitzone-gym': {
    label: 'High-Conversion',
    icon: 'zap',
    borderGradientClass: 'from-[#FACC15] via-[#F59E0B] to-[#B45309]',
    innerStyleClass: 'bg-gradient-to-r from-[#241016] to-[#0D1322] text-[#FDE047]',
    shapeClass: 'rounded-md',
    iconColorClass: 'text-[#FACC15]',
  },
  'brew-house-cafe': {
    label: 'Artisan Menu',
    icon: 'coffee',
    borderGradientClass: 'from-[#FDE68A] via-[#D97706] to-[#92400E]',
    innerStyleClass: 'bg-gradient-to-r from-[#24160E] to-[#130D09] text-[#FDE68A]',
    shapeClass: 'rounded-full',
    iconColorClass: 'text-[#F59E0B]',
  },
  'pixel-arena-gaming': {
    label: 'Pro Arena',
    icon: 'gamepad',
    borderGradientClass: 'from-[#FDE047] via-[#F59E0B] to-[#78350F]',
    innerStyleClass: 'bg-gradient-to-r from-[#1A1033] to-[#0B1020] text-[#E9D5FF]',
    shapeClass: 'rounded-md',
    iconColorClass: 'text-[#FACC15]',
  },
  'arogya-clinic': {
    label: 'Pro Service',
    icon: 'shield',
    borderGradientClass: 'from-[#FEF08A] via-[#EAB308] to-[#A16207]',
    innerStyleClass: 'bg-gradient-to-r from-[#0A2522] to-[#0B141E] text-[#99F6E4]',
    shapeClass: 'rounded-full',
    iconColorClass: 'text-[#FACC15]',
  },
  'vastra-boutique': {
    label: 'Creative Boutique',
    icon: 'gem',
    borderGradientClass: 'from-[#FDE047] via-[#F59E0B] to-[#9A3412]',
    innerStyleClass: 'bg-gradient-to-r from-[#290E20] to-[#140A14] text-[#FBCFE8]',
    shapeClass: 'rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm',
    iconColorClass: 'text-[#FDE047]',
  },
  'aura-salon': {
    label: 'Luxury Studio',
    icon: 'sparkles',
    borderGradientClass: 'from-[#FDE68A] via-[#F59E0B] to-[#B45309]',
    innerStyleClass: 'bg-gradient-to-r from-[#27131F] to-[#160F17] text-[#FDE68A]',
    shapeClass: 'rounded-full',
    iconColorClass: 'text-[#FDE047]',
  },
  'vidya-coaching': {
    label: 'Growth Engine',
    icon: 'trending',
    borderGradientClass: 'from-[#FACC15] via-[#EAB308] to-[#854D0E]',
    innerStyleClass: 'bg-gradient-to-r from-[#101D3D] to-[#0A1124] text-[#BFDBFE]',
    shapeClass: 'rounded-md',
    iconColorClass: 'text-[#FACC15]',
  },
  'swad-restaurant': {
    label: 'Direct Orders',
    icon: 'flame',
    borderGradientClass: 'from-[#FDBA74] via-[#F59E0B] to-[#9A3412]',
    innerStyleClass: 'bg-gradient-to-r from-[#2B1408] to-[#140B06] text-[#FDBA74]',
    shapeClass: 'rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm',
    iconColorClass: 'text-[#FACC15]',
  },
  'sharma-electronics': {
    label: 'Storefront Pro',
    icon: 'cpu',
    borderGradientClass: 'from-[#FEF08A] via-[#F59E0B] to-[#78350F]',
    innerStyleClass: 'bg-gradient-to-r from-[#0B2230] to-[#0A111D] text-[#A5F3FC]',
    shapeClass: 'rounded-md',
    iconColorClass: 'text-[#FACC15]',
  },
  'ghar-interiors': {
    label: 'Bespoke Folio',
    icon: 'compass',
    borderGradientClass: 'from-[#FDE047] via-[#D97706] to-[#78350F]',
    innerStyleClass: 'bg-gradient-to-r from-[#1E1912] to-[#0F0E0B] text-[#FDE047]',
    shapeClass: 'rounded-full',
    iconColorClass: 'text-[#F59E0B]',
  },
};

export function getTemplateCornerBadge(templateId: TemplateId): TemplateCornerBadge {
  return TEMPLATE_CORNER_BADGES[templateId];
}

