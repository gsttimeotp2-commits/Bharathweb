export type BusinessCategoryId =
  | 'gym'
  | 'cafe'
  | 'gaming'
  | 'ecommerce'
  | 'business'
  | 'more';

export type PlanTierId = 'starter' | 'growth' | 'storefront';

export interface AddonOption {
  id: string;
  label: string;
  description: string;
  priceInr: number;
}

export interface PlanTier {
  id: PlanTierId;
  name: string;
  priceInr: number;
  deliveryDays: string;
  summary: string;
  features: string[];
}

export interface ProjectBriefInput {
  businessName: string;
  city: string;
  whatsapp: string;
  category: BusinessCategoryId;
  customCategoryNote: string;
  planId: PlanTierId;
  selectedAddonIds: string[];
  notes: string;
}

export interface ValidationErrors {
  businessName?: string;
  city?: string;
  whatsapp?: string;
  customCategoryNote?: string;
}

export interface SubmittedBrief {
  referenceId: string;
  createdAtIso: string;
  businessName: string;
  city: string;
  whatsapp: string;
  category: BusinessCategoryId;
  categoryLabel: string;
  planId: PlanTierId;
  planName: string;
  selectedAddons: AddonOption[];
  totalInr: number;
  whatsappMessage: string;
}

export const CATEGORY_LABELS: Record<BusinessCategoryId, string> = {
  gym: 'Gym & Fitness',
  cafe: 'Café & Restaurant',
  gaming: 'Gaming Zone',
  ecommerce: 'E-commerce Store',
  business: 'Local Business',
  more: 'Clinic, Coaching & More',
};

export const PLAN_TIERS: PlanTier[] = [
  {
    id: 'starter',
    name: 'Starter Launch',
    priceInr: 999,
    deliveryDays: '48 Hours',
    summary: 'Complete single-page business site built to win local calls and walk-ins.',
    features: [
      'Custom industry design (Gym, Café, Gaming, Shop)',
      'Mobile-first responsive layout',
      'Direct WhatsApp & Click-to-Call button',
      'Google Maps pin & local SEO setup',
      'Free SSL & launch support',
    ],
  },
  {
    id: 'growth',
    name: 'Business Growth',
    priceInr: 1999,
    deliveryDays: '3–4 Days',
    summary: 'Multi-section site with menu/catalogue gallery, lead form, and Google Business link.',
    features: [
      'Up to 5 structured sections or pages',
      'Interactive menu, pricing, or service catalogue',
      'Enquiry form routed to WhatsApp & Email',
      'On-page SEO for city + neighborhood keywords',
      '30 days post-launch content updates included',
    ],
  },
  {
    id: 'storefront',
    name: 'Online Storefront',
    priceInr: 3499,
    deliveryDays: '5–6 Days',
    summary: 'Full product catalogue with cart, UPI / WhatsApp checkout, and order summaries.',
    features: [
      'Up to 30 products with category filters',
      'Shopping cart & instant WhatsApp order slip',
      'UPI QR & COD checkout workflow',
      'Fast-loading image optimization',
      '60 days priority support & training',
    ],
  },
];

export const ADDON_OPTIONS: AddonOption[] = [
  {
    id: 'domain_setup',
    label: '.in / .com Domain Setup',
    description: 'DNS connection, SSL & business email forwarding',
    priceInr: 499,
  },
  {
    id: 'whatsapp_menu',
    label: 'WhatsApp Catalogue / Booking',
    description: 'Pre-filled booking or menu enquiry workflow',
    priceInr: 299,
  },
  {
    id: 'google_profile',
    label: 'Google Maps & Local SEO Pack',
    description: 'Schema markup + local search keywords setup',
    priceInr: 399,
  },
  {
    id: 'logo_brand',
    label: 'Clean Wordmark & Social Kit',
    description: 'Vector logo lockup + Instagram bio card',
    priceInr: 499,
  },
];

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function calculateQuoteTotal(
  planId: PlanTierId,
  selectedAddonIds: string[]
): { basePriceInr: number; addonsTotalInr: number; totalInr: number; selectedAddons: AddonOption[] } {
  const plan = PLAN_TIERS.find((p) => p.id === planId) ?? PLAN_TIERS[0];
  const uniqueIds = new Set(selectedAddonIds);
  const selectedAddons = ADDON_OPTIONS.filter((addon) => uniqueIds.has(addon.id));
  const addonsTotalInr = selectedAddons.reduce((sum, item) => sum + item.priceInr, 0);

  return {
    basePriceInr: plan.priceInr,
    addonsTotalInr,
    totalInr: plan.priceInr + addonsTotalInr,
    selectedAddons,
  };
}

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateBriefInput(input: ProjectBriefInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (input.businessName.trim().length < 2) {
    errors.businessName = 'Enter your business name (at least 2 characters).';
  }

  if (input.city.trim().length < 2) {
    errors.city = 'Enter your city or town in India.';
  }

  const normalizedPhone = normalizeIndianPhone(input.whatsapp);
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.whatsapp = 'Enter a valid 10-digit Indian mobile / WhatsApp number.';
  }

  if (input.category === 'more' && input.customCategoryNote.trim().length < 3) {
    errors.customCategoryNote = 'Tell us your business type (e.g., Dental Clinic, Salon, Coaching).';
  }

  return errors;
}

export function buildSubmittedBrief(
  input: ProjectBriefInput,
  now: Date = new Date()
): SubmittedBrief {
  const errors = validateBriefInput(input);
  if (Object.keys(errors).length > 0) {
    throw new Error('Cannot build brief from invalid input.');
  }

  const normalizedPhone = normalizeIndianPhone(input.whatsapp);
  const plan = PLAN_TIERS.find((p) => p.id === input.planId) ?? PLAN_TIERS[0];
  const { totalInr, selectedAddons } = calculateQuoteTotal(input.planId, input.selectedAddonIds);

  const categoryLabel =
    input.category === 'more' && input.customCategoryNote.trim()
      ? input.customCategoryNote.trim()
      : CATEGORY_LABELS[input.category];

  const timeCode = String(now.getTime()).slice(-4);
  const referenceId = `BW-${timeCode}`;

  const addonText =
    selectedAddons.length > 0
      ? selectedAddons.map((a) => a.label).join(', ')
      : 'None (Core package)';

  const whatsappMessage = [
    `Hi Bharathweb! I'd like to build a website (${referenceId}).`,
    `Business: ${input.businessName.trim()} (${categoryLabel})`,
    `City: ${input.city.trim()}`,
    `WhatsApp: +91 ${normalizedPhone}`,
    `Plan: ${plan.name} (${formatInr(plan.priceInr)})`,
    `Add-ons: ${addonText}`,
    `Estimated Total: ${formatInr(totalInr)}`,
    input.notes.trim() ? `Notes: ${input.notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return {
    referenceId,
    createdAtIso: now.toISOString(),
    businessName: input.businessName.trim(),
    city: input.city.trim(),
    whatsapp: `+91 ${normalizedPhone}`,
    category: input.category,
    categoryLabel,
    planId: plan.id,
    planName: plan.name,
    selectedAddons,
    totalInr,
    whatsappMessage,
  };
}

export function buildBriefWhatsAppUrl(
  brief: Pick<SubmittedBrief, 'whatsappMessage'>,
  targetNumber: string = '919595950825'
): string {
  const digits = targetNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(brief.whatsappMessage);
  return `https://wa.me/${digits}?text=${encoded}`;
}
