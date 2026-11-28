import type { TemplateCategoryFilterId } from './templateFilter';

export type FooterSolutionId =
  | 'retail-shops'
  | 'clinics-doctors'
  | 'restaurants'
  | 'local-services';

export type LegalDocId = 'privacy' | 'terms';

export interface FooterExploreLink {
  label: string;
  href: string;
}

export interface FooterSolutionItem {
  id: FooterSolutionId;
  label: string;
  categoryFilter: TemplateCategoryFilterId;
  searchQuery: string;
}

export interface LegalDocumentContent {
  id: LegalDocId;
  title: string;
  updatedLabel: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const FOOTER_BRAND_COPY = {
  name: 'Bharathweb',
  tagline: 'Websites for Indian small businesses starting at ₹999',
  statusLabel: 'Accepting new projects',
  preFooterHeadline: 'Launch your business website in 48 hours',
  preFooterSubtext: 'Everything you need to get online starting at just ₹999',
  preFooterPrimaryCta: 'Get Your Website Now',
  preFooterWhatsAppCta: 'Chat on WhatsApp',
  supportEmail: 'hello@bharathweb.in',
  madeInIndiaLabel: 'Made in India 🇮🇳',
  copyright: '© 2026 Bharathweb India',
  watermarkText: 'BHARATHWEB',
} as const;

export const FOOTER_EXPLORE_LINKS: FooterExploreLink[] = [
  { label: 'Templates', href: '#templates' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Results', href: '#results' },
  { label: 'FAQ', href: '#faq' },
];

export const FOOTER_SOLUTION_ITEMS: FooterSolutionItem[] = [
  {
    id: 'retail-shops',
    label: 'Retail & Shops',
    categoryFilter: 'retail-lifestyle',
    searchQuery: '',
  },
  {
    id: 'clinics-doctors',
    label: 'Clinics & Doctors',
    categoryFilter: 'fitness-wellness',
    searchQuery: 'Clinic',
  },
  {
    id: 'restaurants',
    label: 'Restaurants',
    categoryFilter: 'food-cafe',
    searchQuery: '',
  },
  {
    id: 'local-services',
    label: 'Local Services',
    categoryFilter: 'all',
    searchQuery: '',
  },
];

export const LEGAL_DOCUMENTS: Record<LegalDocId, LegalDocumentContent> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    updatedLabel: 'Effective January 2026 · Bharathweb India',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you request a website preview or submit a project brief on Bharathweb, we only collect the business details you choose to share—such as your shop name, city, phone number, logo, and service pricing—solely to design and deliver your website.',
      },
      {
        heading: 'How Your Data Is Used',
        body: 'We never sell, rent, or distribute customer contact information to third-party lead brokers. Project briefs generated in your browser remain local unless you explicitly share them with our team via WhatsApp or email.',
      },
      {
        heading: 'Payments & Support',
        body: 'Payments processed via UPI or Razorpay follow standard PCI-DSS encryption handled directly by the payment gateway. For data removal requests, email hello@bharathweb.in.',
      },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms of Service',
    updatedLabel: 'Effective January 2026 · Bharathweb India',
    sections: [
      {
        heading: 'Starter Launch Scope (₹999)',
        body: 'The ₹999 Starter Launch includes a mobile-first single-page business website built from our curated industry layouts with custom brand colors, typography, gallery, Google Maps link, and direct WhatsApp enquiry integration.',
      },
      {
        heading: '48-Hour Delivery Timeline',
        body: 'Delivery within 24–48 hours begins once you confirm your template selection and provide your business text, pricing, timings, and photos.',
      },
      {
        heading: 'Ownership & Revisions',
        body: 'You retain full rights to your business copy, logos, and photographs. Minor text, timing, and fee updates requested during preview sign-off are included prior to final launch.',
      },
    ],
  },
};

export function getSolutionFilterConfig(
  solutionId: FooterSolutionId
): FooterSolutionItem {
  return (
    FOOTER_SOLUTION_ITEMS.find((item) => item.id === solutionId) ??
    FOOTER_SOLUTION_ITEMS[0]
  );
}

export function getLegalDocument(docId: LegalDocId): LegalDocumentContent {
  return LEGAL_DOCUMENTS[docId];
}
