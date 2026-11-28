import type { BusinessCategoryId } from '../utils/quoteLogic';

export type TemplateId =
  | 'fitzone-gym'
  | 'brew-house-cafe'
  | 'pixel-arena-gaming'
  | 'arogya-clinic'
  | 'vastra-boutique'
  | 'aura-salon'
  | 'vidya-coaching'
  | 'swad-restaurant'
  | 'sharma-electronics'
  | 'ghar-interiors';

export type TemplateLayoutVariant =
  | 'athletic-split'
  | 'editorial-menu'
  | 'esports-hud'
  | 'clinical-clean'
  | 'luxury-lookbook'
  | 'soft-spa-arch'
  | 'academic-portal'
  | 'royal-spice-card'
  | 'tech-catalog-grid'
  | 'architectural-folio';

export type FontPairingId = 'geometric' | 'editorial' | 'athletic' | 'studio';

export interface FontPairingOption {
  id: FontPairingId;
  label: string;
  headingFont: string;
  bodyFont: string;
  description: string;
}

export interface ColorPaletteOption {
  id: string;
  label: string;
  background: string;
  surface: string;
  text: string;
  mutedText: string;
  accent: string;
  accentText: string;
  border: string;
}

export interface ImageryPresetOption {
  id: string;
  label: string;
  heroCaption: string;
  imageUrl?: string;
  gradientFrom: string;
  gradientTo: string;
  motif:
    | 'barbell'
    | 'coffee'
    | 'esports'
    | 'clinic'
    | 'boutique'
    | 'salon'
    | 'academy'
    | 'restaurant'
    | 'electronics'
    | 'realestate';
}

export interface TemplateServiceItem {
  title: string;
  price: string;
  description: string;
}

export interface TemplateGalleryItem {
  title: string;
  caption: string;
}

export interface BusinessTemplate {
  id: TemplateId;
  layoutVariant: TemplateLayoutVariant;
  categoryLabel: string;
  briefCategoryId: BusinessCategoryId;
  defaultBrandName: string;
  defaultTagline: string;
  heroHeadline: string;
  heroSubcopy: string;
  ctaLabel: string;
  defaultFontId: FontPairingId;
  defaultPaletteId: string;
  defaultImageryId: string;
  palettes: ColorPaletteOption[];
  imageryPresets: ImageryPresetOption[];
  services: TemplateServiceItem[];
  about: {
    heading: string;
    story: string;
    established: string;
    highlightStat: string;
  };
  gallery: TemplateGalleryItem[];
  contact: {
    address: string;
    city: string;
    phone: string;
    email: string;
    hours: string;
  };
  keyFeatures: string[];
}

export const FONT_PAIRINGS: FontPairingOption[] = [
  {
    id: 'geometric',
    label: 'Modern Geometric',
    headingFont: '"Bricolage Grotesque", sans-serif',
    bodyFont: '"Plus Jakarta Sans", sans-serif',
    description: 'Clean contemporary studio pairing',
  },
  {
    id: 'editorial',
    label: 'Editorial Luxury',
    headingFont: '"Playfair Display", Georgia, serif',
    bodyFont: '"DM Sans", sans-serif',
    description: 'Refined serif headlines for cafés & boutiques',
  },
  {
    id: 'athletic',
    label: 'Athletic Condensed',
    headingFont: '"Oswald", sans-serif',
    bodyFont: '"Manrope", sans-serif',
    description: 'Bold high-impact display for gyms & gaming',
  },
  {
    id: 'studio',
    label: 'Warm Studio',
    headingFont: '"Outfit", sans-serif',
    bodyFont: '"Lora", Georgia, serif',
    description: 'Approachable headings with classic readable prose',
  },
];

export const BUSINESS_TEMPLATES: BusinessTemplate[] = [
  {
    id: 'fitzone-gym',
    layoutVariant: 'athletic-split',
    categoryLabel: 'Gym & Fitness',
    briefCategoryId: 'gym',
    defaultBrandName: 'FitZone Strength Club',
    defaultTagline: 'Indiranagar · Personal Training & Strength Conditioning',
    heroHeadline: 'Stronger, Healthier, Happier Every Day',
    heroSubcopy:
      'Certified strength coaches, Olympic lifting platforms, and flexible monthly plans tailored for busy professionals.',
    ctaLabel: 'Book Free Trial Pass',
    defaultFontId: 'athletic',
    defaultPaletteId: 'crimson-obsidian',
    defaultImageryId: 'iron-floor',
    palettes: [
      {
        id: 'crimson-obsidian',
        label: 'Crimson Obsidian',
        background: '#0D1017',
        surface: '#161B26',
        text: '#F8FAFC',
        mutedText: '#94A3B8',
        accent: '#EF4444',
        accentText: '#FFFFFF',
        border: '#262E3F',
      },
      {
        id: 'volt-graphite',
        label: 'Volt Graphite',
        background: '#111315',
        surface: '#1B1F23',
        text: '#F8FAFC',
        mutedText: '#A1A1AA',
        accent: '#FACC15',
        accentText: '#090D16',
        border: '#2D3239',
      },
      {
        id: 'cobalt-steel',
        label: 'Cobalt Steel',
        background: '#0B1320',
        surface: '#131F33',
        text: '#F1F5F9',
        mutedText: '#94A3B8',
        accent: '#38BDF8',
        accentText: '#090D16',
        border: '#1E314D',
      },
    ],
    imageryPresets: [
      {
        id: 'iron-floor',
        label: 'Strength Floor',
        heroCaption: 'Olympic Squat Racks & Free Weights',
        gradientFrom: '#2B1117',
        gradientTo: '#10131A',
        motif: 'barbell',
      },
      {
        id: 'hiit-zone',
        label: 'Functional Turf',
        heroCaption: 'Kettlebell & Conditioning Studio',
        gradientFrom: '#1E293B',
        gradientTo: '#0F172A',
        motif: 'barbell',
      },
      {
        id: 'daylight-gym',
        label: 'Morning Batch',
        heroCaption: 'Sunrise Mobility & Group Training',
        gradientFrom: '#292524',
        gradientTo: '#141210',
        motif: 'barbell',
      },
    ],
    services: [
      {
        title: 'Strength & Conditioning',
        price: '₹1,499 / mo',
        description: 'Full access to calibrated plates, squat racks, and cardio deck from 5 AM to 10 PM.',
      },
      {
        title: '1-on-1 Personal Coaching',
        price: '₹4,500 / mo',
        description: 'Custom workout programming, form checks, and weekly nutrition tracking.',
      },
      {
        title: '90-Day Body Transformation',
        price: '₹8,999 / pkg',
        description: 'Structured fat-loss or lean-muscle blueprint with bi-weekly InBody scans.',
      },
    ],
    about: {
      heading: 'Built by coaches who care about sustainable strength',
      story:
        'Started in 2021 by national-level powerlifters in Bengaluru, FitZone helps working professionals build lasting fitness habits without crowded machines or pushy sales pitches.',
      established: 'Est. 2021 · Bengaluru',
      highlightStat: '650+ Active Members',
    },
    gallery: [
      { title: 'Powerlifting Bay', caption: '4 competition racks & bumper plates' },
      { title: 'Conditioning Turf', caption: 'Sled lane & battle ropes' },
      { title: 'Group Mobility', caption: 'Morning & evening guided batches' },
      { title: 'Recovery Bar', caption: 'Protein shakes & hydration counter' },
    ],
    contact: {
      address: '2nd Floor, 100 Feet Road, Indiranagar',
      city: 'Bengaluru, Karnataka 560038',
      phone: '+91 98450 11223',
      email: 'hello@fitzoneclub.in',
      hours: 'Mon – Sat: 5:00 AM – 10:00 PM · Sun: 7:00 AM – 1:00 PM',
    },
    keyFeatures: [
      'Monthly membership & transformation pricing cards in INR',
      'Trainer story & active member credibility block',
      '4-card equipment, turf & recovery bar photo gallery',
      'One-tap WhatsApp free trial pass & gym timings',
    ],
  },
  {
    id: 'brew-house-cafe',
    layoutVariant: 'editorial-menu',
    categoryLabel: 'Café & Bakery',
    briefCategoryId: 'cafe',
    defaultBrandName: 'The Brew House',
    defaultTagline: 'C-Scheme, Jaipur · Specialty Coffee & Sourdough Kitchen',
    heroHeadline: 'Good Food, Warm Roasts, Unhurried Mornings',
    heroSubcopy:
      'Single-estate Chikmagalur espresso, freshly baked croissants, and cozy work-friendly seating all day.',
    ctaLabel: 'Reserve a Table',
    defaultFontId: 'editorial',
    defaultPaletteId: 'linen-sage',
    defaultImageryId: 'espresso-bar',
    palettes: [
      {
        id: 'roast-amber',
        label: 'Espresso & Amber',
        background: '#1A120C',
        surface: '#261A12',
        text: '#FDF8F3',
        mutedText: '#D6C2B2',
        accent: '#F59E0B',
        accentText: '#1A1008',
        border: '#3D2A1D',
      },
      {
        id: 'linen-sage',
        label: 'Warm Linen & Sage',
        background: '#FAF7F2',
        surface: '#FFFFFF',
        text: '#1F2421',
        mutedText: '#5A635D',
        accent: '#2F6F4E',
        accentText: '#FFFFFF',
        border: '#E5DEC9',
      },
      {
        id: 'terracotta-cream',
        label: 'Terracotta Cream',
        background: '#FFFBF5',
        surface: '#FFFFFF',
        text: '#291D18',
        mutedText: '#6E5A52',
        accent: '#C2410C',
        accentText: '#FFFFFF',
        border: '#F0DFD3',
      },
    ],
    imageryPresets: [
      {
        id: 'espresso-bar',
        label: 'Artisan Espresso Bar',
        heroCaption: 'Hand-poured Chikmagalur Arabica',
        gradientFrom: '#3B2314',
        gradientTo: '#190F09',
        motif: 'coffee',
      },
      {
        id: 'bakery-counter',
        label: 'Sourdough & Pastries',
        heroCaption: 'Fresh Batch Out Every Morning at 8 AM',
        gradientFrom: '#452715',
        gradientTo: '#21130B',
        motif: 'coffee',
      },
      {
        id: 'courtyard-seating',
        label: 'Garden Courtyard',
        heroCaption: 'High-speed Wi-Fi & Cozy Evening Lights',
        gradientFrom: '#1E3A2F',
        gradientTo: '#0F1F19',
        motif: 'coffee',
      },
    ],
    services: [
      {
        title: 'Specialty Coffee Bar',
        price: '₹160 onwards',
        description: 'Pour-overs, iced Vietnamese brews, and house masala chai crafted to order.',
      },
      {
        title: 'All-Day Bistro Kitchen',
        price: '₹240 onwards',
        description: 'Wood-fired paninis, sourdough toasts, and eggless signature desserts.',
      },
      {
        title: 'Private Events & Catering',
        price: '₹499 / guest',
        description: 'Custom coffee carts and dessert platters for birthdays and studio meetups.',
      },
    ],
    about: {
      heading: 'A neighborhood living room roasted in Jaipur',
      story:
        'Founded by siblings Kabir and Naina in 2022, The Brew House sources direct-trade beans from Karnataka estates and bakes every loaf in-house without preservatives.',
      established: 'Est. 2022 · Jaipur',
      highlightStat: '4.9 ★ Google Rating',
    },
    gallery: [
      { title: 'Latte Art Counter', caption: 'Double-shot flat whites & cold brews' },
      { title: 'Almond Croissants', caption: 'Laminated butter pastry baked daily' },
      { title: 'Patio Tables', caption: 'Sunlit outdoor seating for groups' },
      { title: 'Roast Bags', caption: '250g whole bean & filter packs' },
    ],
    contact: {
      address: 'Plot 14, Ahinsa Circle, C-Scheme',
      city: 'Jaipur, Rajasthan 302001',
      phone: '+91 98290 44556',
      email: 'tables@thebrewhouse.in',
      hours: 'Daily: 8:30 AM – 11:00 PM',
    },
    keyFeatures: [
      'QR-ready digital coffee, kitchen & event catering menu',
      'Warm neighborhood story & verified Google rating badge',
      'Pastry, latte art & patio seating gallery strip',
      'Direct WhatsApp table booking & location map',
    ],
  },
  {
    id: 'pixel-arena-gaming',
    layoutVariant: 'esports-hud',
    categoryLabel: 'Gaming Zone',
    briefCategoryId: 'gaming',
    defaultBrandName: 'PixelArena Esports',
    defaultTagline: 'Kothrud, Pune · 240Hz RTX Rigs & PS5 Lounges',
    heroHeadline: 'Play, Compete & Win at Zero Lag',
    heroSubcopy:
      '40 tournament-grade PC stations, private PS5 couch booths, and weekly college Valorant & FIFA leagues.',
    ctaLabel: 'Book Gaming Slot',
    defaultFontId: 'athletic',
    defaultPaletteId: 'violet-neon',
    defaultImageryId: 'esports-stage',
    palettes: [
      {
        id: 'violet-neon',
        label: 'Esports Violet',
        background: '#0F0A1E',
        surface: '#191133',
        text: '#F8FAFC',
        mutedText: '#C4B5FD',
        accent: '#8B5CF6',
        accentText: '#FFFFFF',
        border: '#2E1F59',
      },
      {
        id: 'cyber-gold',
        label: 'Arcade Gold',
        background: '#0B0D14',
        surface: '#141824',
        text: '#F8FAFC',
        mutedText: '#94A3B8',
        accent: '#FACC15',
        accentText: '#090D16',
        border: '#242B3E',
      },
      {
        id: 'emerald-rig',
        label: 'Tactical Emerald',
        background: '#081210',
        surface: '#0F201C',
        text: '#ECFDF5',
        mutedText: '#A7F3D0',
        accent: '#10B981',
        accentText: '#052E16',
        border: '#1B3831',
      },
    ],
    imageryPresets: [
      {
        id: 'esports-stage',
        label: '5v5 Scrim Arena',
        heroCaption: 'RTX 4070 + 240Hz BenQ Zowie Displays',
        gradientFrom: '#2E1065',
        gradientTo: '#0F0A1E',
        motif: 'esports',
      },
      {
        id: 'console-lounge',
        label: 'PS5 4K Lounge',
        heroCaption: '120Hz OLED Screens & Recliner Booths',
        gradientFrom: '#1E1B4B',
        gradientTo: '#090D16',
        motif: 'esports',
      },
      {
        id: 'vr-sim',
        label: 'VR & Racing Sim',
        heroCaption: 'Force-Feedback Wheel & Meta Quest Rigs',
        gradientFrom: '#064E3B',
        gradientTo: '#090D16',
        motif: 'esports',
      },
    ],
    services: [
      {
        title: 'Pro PC Gaming Arena',
        price: '₹90 / hour',
        description: 'RTX 4070 desktops, mechanical keyboards, and dedicated 1 Gbps fiber line.',
      },
      {
        title: 'PS5 Private Booths',
        price: '₹220 / hour',
        description: 'Up to 4 players on 65-inch 4K TVs with FIFA, Tekken 8, and Spider-Man 2.',
      },
      {
        title: 'Weekend Squad Tournaments',
        price: '₹500 / squad',
        description: 'Live bracket hosting, prize pools, and LAN qualifiers for local college teams.',
      },
    ],
    about: {
      heading: 'Built by Pune gamers for lag-free squad nights',
      story:
        'Launched near MIT College in 2023, PixelArena gives students and weekend squads tournament-grade hardware, cold beverages, and late-night LAN sessions.',
      established: 'Est. 2023 · Pune',
      highlightStat: '40+ Pro Rigs',
    },
    gallery: [
      { title: 'Main LAN Floor', caption: 'Acoustic-treated 5v5 scrim rows' },
      { title: 'VIP Console Pods', caption: 'Plush sofa booths for 4 friends' },
      { title: 'F1 Racing Rig', caption: 'Direct-drive steering & triple screens' },
      { title: 'Champions Wall', caption: 'Monthly Valorant & BGMI winners' },
    ],
    contact: {
      address: '3rd Floor, Karve Road, Kothrud',
      city: 'Pune, Maharashtra 411038',
      phone: '+91 97650 77889',
      email: 'play@pixelarena.in',
      hours: 'Daily: 10:00 AM – 1:00 AM',
    },
    keyFeatures: [
      'Hourly PC rig, PS5 lounge & squad tournament rate cards',
      'RTX 4070 & 240Hz hardware highlight section',
      'LAN floor, VIP pod & racing sim showcase gallery',
      'Late-night timings & instant slot booking on WhatsApp',
    ],
  },
  {
    id: 'arogya-clinic',
    layoutVariant: 'clinical-clean',
    categoryLabel: 'Clinic & Healthcare',
    briefCategoryId: 'more',
    defaultBrandName: 'Arogya Dental & Skin Care',
    defaultTagline: 'Navrangpura, Ahmedabad · Painless Dentistry & Dermatology',
    heroHeadline: 'Gentle, Modern Care Your Family Can Trust',
    heroSubcopy:
      'Digital X-rays, painless root canals, and evidence-based skin treatments with transparent consultation fees.',
    ctaLabel: 'Book Appointment',
    defaultFontId: 'studio',
    defaultPaletteId: 'clinical-teal',
    defaultImageryId: 'bright-suite',
    palettes: [
      {
        id: 'clinical-teal',
        label: 'Clinical Teal & Ivory',
        background: '#F4F9F9',
        surface: '#FFFFFF',
        text: '#0F292E',
        mutedText: '#4A6B70',
        accent: '#0D9488',
        accentText: '#FFFFFF',
        border: '#D6E8E8',
      },
      {
        id: 'navy-trust',
        label: 'Medical Navy',
        background: '#F8FAFC',
        surface: '#FFFFFF',
        text: '#0F172A',
        mutedText: '#475569',
        accent: '#0284C7',
        accentText: '#FFFFFF',
        border: '#E2E8F0',
      },
      {
        id: 'calm-slate',
        label: 'Midnight Care',
        background: '#0C161D',
        surface: '#13222C',
        text: '#F0F9FF',
        mutedText: '#94B4C4',
        accent: '#2DD4BF',
        accentText: '#042F2E',
        border: '#1E3544',
      },
    ],
    imageryPresets: [
      {
        id: 'bright-suite',
        label: 'Sterile Dental Suite',
        heroCaption: 'ISO-Class Autoclave & Digital Intraoral Scanner',
        gradientFrom: '#CCFBF1',
        gradientTo: '#E0F2FE',
        motif: 'clinic',
      },
      {
        id: 'derma-lab',
        label: 'Skin & Laser Studio',
        heroCaption: 'US-FDA Approved Dermatology Equipment',
        gradientFrom: '#E0F2FE',
        gradientTo: '#F1F5F9',
        motif: 'clinic',
      },
      {
        id: 'family-lounge',
        label: 'Patient Reception',
        heroCaption: 'Zero-Wait Scheduled Slots & Kids Friendly',
        gradientFrom: '#D1FAE5',
        gradientTo: '#ECFDF5',
        motif: 'clinic',
      },
    ],
    services: [
      {
        title: 'Digital Dental Checkup',
        price: '₹400 Consultation',
        description: '3D intraoral scan, scaling, and clear treatment roadmap with upfront pricing.',
      },
      {
        title: 'Invisible Aligners & Braces',
        price: '₹28,000 onwards',
        description: 'Custom clear aligner plans with monthly EMI options for teens and adults.',
      },
      {
        title: 'Clinical Skin & Hair Care',
        price: '₹600 Consultation',
        description: 'Doctor-supervised acne, pigmentation, and PRP hair restoration protocols.',
      },
    ],
    about: {
      heading: '12+ years of ethical, transparent family practice',
      story:
        'Led by Dr. Sneha Patel (MDS) and Dr. Harsh Shah (MD Dermatology), Arogya Clinic combines strict sterilization standards with calm, unhurried patient care.',
      established: 'Est. 2014 · Ahmedabad',
      highlightStat: '8,400+ Happy Patients',
    },
    gallery: [
      { title: 'Operatory One', caption: 'Ergonomic dental chair & 3D scanner' },
      { title: 'Sterilization Room', caption: '7-step sealed instrument protocol' },
      { title: 'Skin Diagnostics', caption: 'Dermoscopy & laser therapy bay' },
      { title: 'Waiting Lounge', caption: 'Calm sunlit reception area' },
    ],
    contact: {
      address: '204, Emerald Complex, CG Road, Navrangpura',
      city: 'Ahmedabad, Gujarat 380009',
      phone: '+91 98250 33441',
      email: 'care@arogyaclinic.in',
      hours: 'Mon – Sat: 9:30 AM – 8:00 PM',
    },
    keyFeatures: [
      'Transparent consultation & treatment pricing in INR',
      'Doctor credentials & sterilization trust section',
      'Dental suite, laser bay & reception photo gallery',
      'Zero-wait WhatsApp appointment desk & clinic hours',
    ],
  },
  {
    id: 'vastra-boutique',
    layoutVariant: 'luxury-lookbook',
    categoryLabel: 'Retail & Boutique',
    briefCategoryId: 'ecommerce',
    defaultBrandName: 'Vastra Handloom Studio',
    defaultTagline: 'Athwa Lines, Surat · Bridal Trousseau & Festive Silks',
    heroHeadline: 'Handwoven Elegance Crafted for Celebrations',
    heroSubcopy:
      'Curated Banarasi sarees, custom bridal blouses, and ready-to-ship festive kurtas direct from artisan looms.',
    ctaLabel: 'Explore Lookbook',
    defaultFontId: 'editorial',
    defaultPaletteId: 'plum-gold',
    defaultImageryId: 'silk-drape',
    palettes: [
      {
        id: 'plum-gold',
        label: 'Royal Plum & Gold',
        background: '#FAF6F2',
        surface: '#FFFFFF',
        text: '#24141D',
        mutedText: '#6E5663',
        accent: '#7E2252',
        accentText: '#FFFFFF',
        border: '#EADEE5',
      },
      {
        id: 'emerald-ivory',
        label: 'Banarasi Emerald',
        background: '#F7FBF8',
        surface: '#FFFFFF',
        text: '#0F2419',
        mutedText: '#4D6959',
        accent: '#047857',
        accentText: '#FFFFFF',
        border: '#D5E8DC',
      },
      {
        id: 'noir-marigold',
        label: 'Evening Noir & Gold',
        background: '#141013',
        surface: '#21191F',
        text: '#FAF5F0',
        mutedText: '#C7B8C1',
        accent: '#EAB308',
        accentText: '#141013',
        border: '#382B34',
      },
    ],
    imageryPresets: [
      {
        id: 'silk-drape',
        label: 'Festive Silk Edit',
        heroCaption: 'Pure Katan Silk & Zari Weaves',
        gradientFrom: '#FCE7F3',
        gradientTo: '#FEF3C7',
        motif: 'boutique',
      },
      {
        id: 'bridal-atelier',
        label: 'Bridal Fitting Suite',
        heroCaption: 'Bespoke Tailoring & Hand Embroidery',
        gradientFrom: '#EDE9FE',
        gradientTo: '#FCE7F3',
        motif: 'boutique',
      },
      {
        id: 'loom-craft',
        label: 'Artisan Heritage',
        heroCaption: 'Direct Sourcing from 35 Weaver Families',
        gradientFrom: '#FEF3C7',
        gradientTo: '#FFEDD5',
        motif: 'boutique',
      },
    ],
    services: [
      {
        title: 'Handloom Saree Curation',
        price: '₹3,200 onwards',
        description: 'Silk-mark certified Banarasi, Chanderi, and Patola pieces ready for dispatch.',
      },
      {
        title: 'Custom Bridal Stitching',
        price: '₹2,400 onwards',
        description: 'In-house master tailors for designer blouses, lehengas, and 7-day trial fittings.',
      },
      {
        title: 'Video Call Shopping',
        price: 'Free Slot',
        description: 'Live WhatsApp video styling session for NRI and outstation wedding families.',
      },
    ],
    about: {
      heading: 'Connecting heritage weavers with modern Indian wardrobes',
      story:
        'Started by textile designer Ananya Mehta in Surat, Vastra Studio pairs authentic handloom craftsmanship with contemporary tailoring and pan-India courier delivery.',
      established: 'Est. 2019 · Surat',
      highlightStat: '1,200+ Bridal Orders',
    },
    gallery: [
      { title: 'Katan Zari Collection', caption: 'Wedding season crimson & gold weaves' },
      { title: 'Pastel Organza', caption: 'Light daytime mehendi drapes' },
      { title: 'Atelier Tailoring', caption: 'Hand-finished zardozi borders' },
      { title: 'Gift Packaging', caption: 'Muslin keepsake saree covers' },
    ],
    contact: {
      address: 'G-12, Heritage Arcade, Athwa Lines',
      city: 'Surat, Gujarat 395007',
      phone: '+91 98790 55112',
      email: 'studio@vastrahandloom.in',
      hours: 'Tue – Sun: 10:30 AM – 8:30 PM (Mon Closed)',
    },
    keyFeatures: [
      'Handloom saree, bridal stitching & video shopping tiers',
      'Artisan heritage story & bridal order milestone badge',
      '4-slot lookbook gallery for weaves & custom borders',
      'Direct WhatsApp styling enquiry & showroom timings',
    ],
  },
  {
    id: 'aura-salon',
    layoutVariant: 'soft-spa-arch',
    categoryLabel: 'Salon & Spa',
    briefCategoryId: 'business',
    defaultBrandName: 'Aura Hair & Bridal Studio',
    defaultTagline: 'Hauz Khas, New Delhi · Unisex Hair, Skin & Bridal Glam',
    heroHeadline: 'Effortless Glow & Tailored Styling Every Visit',
    heroSubcopy:
      'Master stylists, ammonia-free botanical colour rituals, and private bridal suites designed for calm self-care.',
    ctaLabel: 'Book Salon Slot',
    defaultFontId: 'editorial',
    defaultPaletteId: 'champagne-ivory',
    defaultImageryId: 'bridal-studio',
    palettes: [
      {
        id: 'rose-obsidian',
        label: 'Rose Gold & Noir',
        background: '#140F13',
        surface: '#21181F',
        text: '#FDF8FA',
        mutedText: '#CEB8C5',
        accent: '#EC4899',
        accentText: '#FFFFFF',
        border: '#382734',
      },
      {
        id: 'champagne-ivory',
        label: 'Champagne Ivory',
        background: '#FCF9F6',
        surface: '#FFFFFF',
        text: '#231B18',
        mutedText: '#6A5B55',
        accent: '#B45309',
        accentText: '#FFFFFF',
        border: '#ECE0D6',
      },
      {
        id: 'sage-spa',
        label: 'Botanical Sage',
        background: '#F4F8F6',
        surface: '#FFFFFF',
        text: '#13261F',
        mutedText: '#4F6B60',
        accent: '#059669',
        accentText: '#FFFFFF',
        border: '#D6E7DF',
      },
    ],
    imageryPresets: [
      {
        id: 'bridal-studio',
        label: 'Bridal Vanity Suite',
        heroCaption: 'HD & Airbrush Bridal Lounge with Private Trial Room',
        gradientFrom: '#4A1936',
        gradientTo: '#160E15',
        motif: 'salon',
      },
      {
        id: 'hair-atelier',
        label: 'Hair Styling Floor',
        heroCaption: 'Balayage, Keratin & Precision Cuts by Senior Artists',
        gradientFrom: '#3B2818',
        gradientTo: '#19130E',
        motif: 'salon',
      },
      {
        id: 'ayurveda-spa',
        label: 'Head Spa & Rituals',
        heroCaption: 'Warm Herbal Oils & Stress-Relief Facial Cabins',
        gradientFrom: '#133B2E',
        gradientTo: '#0B1B15',
        motif: 'salon',
      },
    ],
    services: [
      {
        title: 'Signature Cut & Blowdry',
        price: '₹799 onwards',
        description: 'Consultation-led precision haircut, sulfate-free wash, and bouncy salon finish.',
      },
      {
        title: 'Keratin & Botanical Spa',
        price: '₹3,200 onwards',
        description: 'Frizz-control smoothening and deep scalp nourishment tailored for Indian humidity.',
      },
      {
        title: 'Bridal Makeup & Draping',
        price: '₹14,500 onwards',
        description: 'Trial session, HD/airbrush glam, hairstyling, and saree/lehenga pinning.',
      },
    ],
    about: {
      heading: 'Where quiet luxury meets everyday Indian hair & skin care',
      story:
        'Founded in 2020 by celebrity stylist Ritika Kapoor in South Delhi, Aura uses dermatologist-vetted serums and sanitized tools for every single appointment.',
      established: 'Est. 2020 · New Delhi',
      highlightStat: '4.9 ★ 920+ Reviews',
    },
    gallery: [
      { title: 'Balayage & Gloss', caption: 'Warm caramel & mocha blends' },
      { title: 'Bridal Lounge', caption: 'Calm private suite for wedding mornings' },
      { title: 'Moroccan Head Spa', caption: 'Steam therapy & scalp detox' },
      { title: 'Nail & Lash Bar', caption: 'Gel extensions & minimalist nail art' },
    ],
    contact: {
      address: 'E-18, Main Market, Hauz Khas',
      city: 'New Delhi, Delhi 110016',
      phone: '+91 98110 66234',
      email: 'bookings@aurastudio.in',
      hours: 'Tue – Sun: 10:00 AM – 8:30 PM',
    },
    keyFeatures: [
      'Service rate menu for cuts, keratin spa & bridal packages',
      'Stylist credibility & verified client rating showcase',
      '4-card hair, nail, head-spa & bridal lookbook gallery',
      'One-tap WhatsApp slot reservation & market directions',
    ],
  },
  {
    id: 'vidya-coaching',
    layoutVariant: 'academic-portal',
    categoryLabel: 'Coaching & Academy',
    briefCategoryId: 'more',
    defaultBrandName: 'Vidya Spark Academy',
    defaultTagline: 'Gomti Nagar, Lucknow · Boards, JEE/NEET & Foundation Batches',
    heroHeadline: 'Clear Concepts, Small Batches & Weekly Mentorship',
    heroSubcopy:
      'Focused classroom and hybrid coaching for Classes 8–12 with personalized doubt-clearing and parent progress updates.',
    ctaLabel: 'Book Free Demo Class',
    defaultFontId: 'geometric',
    defaultPaletteId: 'ivory-cobalt',
    defaultImageryId: 'smart-classroom',
    palettes: [
      {
        id: 'indigo-gold',
        label: 'Scholar Indigo',
        background: '#0B1021',
        surface: '#141C36',
        text: '#F8FAFC',
        mutedText: '#A5B4CF',
        accent: '#FACC15',
        accentText: '#090D16',
        border: '#25325C',
      },
      {
        id: 'ivory-cobalt',
        label: 'Clean Campus Blue',
        background: '#F8FAFC',
        surface: '#FFFFFF',
        text: '#0F172A',
        mutedText: '#475569',
        accent: '#2563EB',
        accentText: '#FFFFFF',
        border: '#DCE5F2',
      },
      {
        id: 'emerald-chalk',
        label: 'Chalkboard Emerald',
        background: '#0B1914',
        surface: '#132821',
        text: '#F0FDF4',
        mutedText: '#9EC5B4',
        accent: '#34D399',
        accentText: '#052E16',
        border: '#214438',
      },
    ],
    imageryPresets: [
      {
        id: 'smart-classroom',
        label: 'Interactive Classrooms',
        heroCaption: 'Max 25 Students Per Batch for Individual Attention',
        gradientFrom: '#1E295E',
        gradientTo: '#0B1021',
        motif: 'academy',
      },
      {
        id: 'test-series',
        label: 'OMR & Test Lab',
        heroCaption: 'Sunday Mock Tests with Instant Parent Scorecards',
        gradientFrom: '#1E3A5F',
        gradientTo: '#0B1320',
        motif: 'academy',
      },
      {
        id: 'doubt-desk',
        label: '1-on-1 Doubt Desk',
        heroCaption: 'Daily After-School Faculty Support Hours',
        gradientFrom: '#0F382A',
        gradientTo: '#091913',
        motif: 'academy',
      },
    ],
    services: [
      {
        title: 'Classes 8–10 Foundation',
        price: '₹2,400 / mo',
        description: 'Concept-first Maths & Science mastery for CBSE, ICSE & Olympiad readiness.',
      },
      {
        title: 'Class 11–12 Boards + JEE/NEET',
        price: '₹3,800 / mo',
        description: 'Structured Physics, Chemistry, Maths & Biology modules with printed DPPs.',
      },
      {
        title: 'Weekend Test & Doubt Series',
        price: '₹1,200 / mo',
        description: 'Full-syllabus mock papers, error analysis sheets, and 1-on-1 mentor feedback.',
      },
    ],
    about: {
      heading: 'Helping students build real confidence without rote pressure',
      story:
        'Started by IIT & BHU alumni in 2018, Vidya Spark keeps every batch capped at 25 students so no learner sits quietly with an unanswered doubt.',
      established: 'Est. 2018 · Lucknow',
      highlightStat: '96% Board Distinction',
    },
    gallery: [
      { title: '25-Seat Smart Rooms', caption: 'AC classrooms & visual whiteboards' },
      { title: 'Printed Study Modules', caption: 'Chapter-wise notes & solved PYQs' },
      { title: 'Parent PTM Desk', caption: 'Monthly attendance & test tracking' },
      { title: 'Toppers Wall', caption: '2025 board & entrance achievers' },
    ],
    contact: {
      address: '2nd Floor, Vibhuti Khand, Gomti Nagar',
      city: 'Lucknow, Uttar Pradesh 226010',
      phone: '+91 98390 77412',
      email: 'admissions@vidyaspark.in',
      hours: 'Mon – Sat: 7:30 AM – 8:00 PM',
    },
    keyFeatures: [
      'Batch-wise fee structure for Foundation, Boards & Entrance',
      'Faculty background & 96% distinction results card',
      'Classroom, study modules & toppers showcase gallery',
      'One-tap WhatsApp demo class registration for parents',
    ],
  },
  {
    id: 'swad-restaurant',
    layoutVariant: 'royal-spice-card',
    categoryLabel: 'Restaurant & Kitchen',
    briefCategoryId: 'cafe',
    defaultBrandName: 'Swad Darbar Kitchen',
    defaultTagline: 'Vijay Nagar, Indore · North Indian Thalis, Biryani & Catering',
    heroHeadline: 'Authentic Homestyle Flavours Served Piping Hot',
    heroSubcopy:
      'Freshly ground spices, slow-cooked dum biryanis, and zero-commission direct WhatsApp ordering for dine-in and delivery.',
    ctaLabel: 'Order Direct on WhatsApp',
    defaultFontId: 'studio',
    defaultPaletteId: 'saffron-charcoal',
    defaultImageryId: 'royal-thali',
    palettes: [
      {
        id: 'saffron-charcoal',
        label: 'Saffron & Tandoor',
        background: '#160E0A',
        surface: '#241710',
        text: '#FFF8F1',
        mutedText: '#D9BEA9',
        accent: '#F97316',
        accentText: '#FFFFFF',
        border: '#3E271A',
      },
      {
        id: 'mint-ivory',
        label: 'Fresh Coriander',
        background: '#FAFBF7',
        surface: '#FFFFFF',
        text: '#1B2418',
        mutedText: '#586653',
        accent: '#15803D',
        accentText: '#FFFFFF',
        border: '#DFE7D8',
      },
      {
        id: 'crimson-brass',
        label: 'Darbar Crimson',
        background: '#190B0E',
        surface: '#281217',
        text: '#FFF5F5',
        mutedText: '#DCB5BD',
        accent: '#E11D48',
        accentText: '#FFFFFF',
        border: '#471E27',
      },
    ],
    imageryPresets: [
      {
        id: 'royal-thali',
        label: 'Signature Thali Spread',
        heroCaption: 'Prepared Fresh Per Order with Pure Desi Ghee',
        gradientFrom: '#4B1D0A',
        gradientTo: '#180E08',
        motif: 'restaurant',
      },
      {
        id: 'dum-biryani',
        label: 'Claypot Dum Handi',
        heroCaption: 'Sealed Earthenware Biryani for Family Dinners',
        gradientFrom: '#4C1D24',
        gradientTo: '#190B0E',
        motif: 'restaurant',
      },
      {
        id: 'family-dining',
        label: 'Family Dining Hall',
        heroCaption: 'Warm AC Seating & Weekend Buffet Counter',
        gradientFrom: '#1C3620',
        gradientTo: '#0E1A10',
        motif: 'restaurant',
      },
    ],
    services: [
      {
        title: 'Maharaja Veg & Paneer Thali',
        price: '₹249 / plate',
        description: '2 sabzis, dal makhani, jeera rice, 3 butter naans, raita, and gulab jamun.',
      },
      {
        title: 'Family Dum Biryani Handi',
        price: '₹899 / serves 4',
        description: 'Long-grain basmati slow-cooked with saffron, caramelized onions, and salan.',
      },
      {
        title: 'Home & Office Tiffin Plan',
        price: '₹2,999 / month',
        description: 'Hygienic lunch & dinner boxes delivered hot across Vijay Nagar & Palasia.',
      },
    ],
    about: {
      heading: 'Three decades of spice craft, now direct to your doorstep',
      story:
        'Started as a family dhaba in 1998 and modernized in Indore, Swad Darbar roasts whole spices in-house daily with zero artificial colours.',
      established: 'Est. 1998 · Indore',
      highlightStat: '1,500+ Weekly Orders',
    },
    gallery: [
      { title: 'Tandoor Live Grill', caption: 'Charred paneer tikka & stuffed kulchas' },
      { title: 'Earthen Dum Handis', caption: 'Sealed fresh for every takeaway order' },
      { title: 'Corporate Lunch Boxes', caption: 'Custom team meal platters' },
      { title: 'Festival Sweets Counter', caption: 'Moong dal halwa & kesar lassi' },
    ],
    contact: {
      address: 'Shop 4, Scheme 54, Vijay Nagar',
      city: 'Indore, Madhya Pradesh 452010',
      phone: '+91 98260 88321',
      email: 'orders@swaddarbar.in',
      hours: 'Daily: 11:00 AM – 11:30 PM',
    },
    keyFeatures: [
      'Direct-order menu for thalis, family handis & monthly tiffins',
      'Zero-commission WhatsApp ordering CTA to save 25% fees',
      'Signature dishes, live tandoor & packaging gallery',
      'Dine-in timings, address & quick delivery coverage',
    ],
  },
  {
    id: 'sharma-electronics',
    layoutVariant: 'tech-catalog-grid',
    categoryLabel: 'Electronics & Repair',
    briefCategoryId: 'ecommerce',
    defaultBrandName: 'Digital Hub & Care',
    defaultTagline: 'Sector 22B, Chandigarh · Laptops, Custom PCs & Same-Day Repair',
    heroHeadline: 'Honest Tech Upgrades & Same-Day Device Care',
    heroSubcopy:
      'Certified pre-owned business laptops, custom creator workstations, and transparent chip-level repair with 6-month warranty.',
    ctaLabel: 'Check Stock on WhatsApp',
    defaultFontId: 'geometric',
    defaultPaletteId: 'clean-silver',
    defaultImageryId: 'workstation-lab',
    palettes: [
      {
        id: 'cyber-cyan',
        label: 'Tech Slate & Cyan',
        background: '#090F1A',
        surface: '#111B2E',
        text: '#F8FAFC',
        mutedText: '#94A3B8',
        accent: '#06B6D4',
        accentText: '#041E24',
        border: '#1E2E4A',
      },
      {
        id: 'volt-carbon',
        label: 'Carbon & Amber',
        background: '#0E1014',
        surface: '#171A21',
        text: '#F8FAFC',
        mutedText: '#A1A1AA',
        accent: '#FACC15',
        accentText: '#090D16',
        border: '#2B303C',
      },
      {
        id: 'clean-silver',
        label: 'Precision Silver',
        background: '#F4F7FB',
        surface: '#FFFFFF',
        text: '#0F172A',
        mutedText: '#475569',
        accent: '#0284C7',
        accentText: '#FFFFFF',
        border: '#D8E2EE',
      },
    ],
    imageryPresets: [
      {
        id: 'workstation-lab',
        label: 'Laptop & Custom PC Bay',
        heroCaption: '21-Point Quality Tested Business ThinkPads & MacBooks',
        gradientFrom: '#0E3A4C',
        gradientTo: '#090F1A',
        motif: 'electronics',
      },
      {
        id: 'repair-bench',
        label: 'Micro-Soldering Bench',
        heroCaption: 'Same-Day Screen, SSD & Battery Replacements in Front of You',
        gradientFrom: '#1E293B',
        gradientTo: '#090D16',
        motif: 'electronics',
      },
      {
        id: 'accessories-wall',
        label: 'Monitors & Accessories',
        heroCaption: 'Keyboards, NVMe SSDs & Dual-Monitor Desk Setups',
        gradientFrom: '#1E1B4B',
        gradientTo: '#090F1A',
        motif: 'electronics',
      },
    ],
    services: [
      {
        title: 'Certified Business Laptops',
        price: '₹18,500 onwards',
        description: 'Mint-condition ThinkPad, Latitude & MacBook Air units with GST bill & warranty.',
      },
      {
        title: 'Express Screen & SSD Repair',
        price: '₹999 onwards',
        description: 'Transparent part pricing for laptop keyboards, batteries, hinges, and RAM boosts.',
      },
      {
        title: 'Custom Creator & Office PCs',
        price: '₹42,000 onwards',
        description: 'Hand-assembled editing, coding, and billing rigs stress-tested for 24 hours.',
      },
    ],
    about: {
      heading: 'Trusted by Chandigarh freelancers, students & offices since 2017',
      story:
        'Digital Hub tests every laptop across 21 hardware checkpoints and repairs customer devices on an open service desk with genuine OEM spare parts.',
      established: 'Est. 2017 · Chandigarh',
      highlightStat: '6-Month Warranty',
    },
    gallery: [
      { title: 'Refurbished Fleet', caption: 'Core i5/i7 Ultrabooks ready in stock' },
      { title: 'Open Repair Bench', caption: 'Live diagnosis with zero part swapping' },
      { title: 'Creator Workstations', caption: 'Quiet airflow & clean cable routing' },
      { title: 'Peripherals Counter', caption: 'Mechanical boards, docks & SSDs' },
    ],
    contact: {
      address: 'SCO 112, Ground Floor, Sector 22B',
      city: 'Chandigarh 160022',
      phone: '+91 98140 22990',
      email: 'care@digitalhubstore.in',
      hours: 'Mon – Sun: 10:30 AM – 8:30 PM',
    },
    keyFeatures: [
      'Stock & repair rate cards for laptops, upgrades & custom PCs',
      '6-month GST warranty & 21-point hardware trust block',
      'Open repair desk, workstation & stock gallery',
      'Instant WhatsApp stock check & quote request button',
    ],
  },
  {
    id: 'ghar-interiors',
    layoutVariant: 'architectural-folio',
    categoryLabel: 'Real Estate & Interiors',
    briefCategoryId: 'business',
    defaultBrandName: 'Nirman Spaces & Homes',
    defaultTagline: 'Panampilly Nagar, Kochi · Turnkey Home Interiors & Verified Plots',
    heroHeadline: 'Thoughtful Interiors Built on Time & Within Budget',
    heroSubcopy:
      'Custom modular kitchens, marine-ply wardrobes, and end-to-end 2BHK/3BHK home turnkeys with 45-day handover guarantee.',
    ctaLabel: 'Book Free Site Visit',
    defaultFontId: 'studio',
    defaultPaletteId: 'architect-gold',
    defaultImageryId: 'modern-living',
    palettes: [
      {
        id: 'architect-gold',
        label: 'Charcoal & Brass',
        background: '#111210',
        surface: '#1B1D19',
        text: '#FAF8F5',
        mutedText: '#B8B5AC',
        accent: '#D97706',
        accentText: '#FFFFFF',
        border: '#2F322B',
      },
      {
        id: 'warm-travertine',
        label: 'Warm Travertine',
        background: '#F9F6F1',
        surface: '#FFFFFF',
        text: '#1F1D1A',
        mutedText: '#625D54',
        accent: '#9A3412',
        accentText: '#FFFFFF',
        border: '#E6DFD3',
      },
      {
        id: 'forest-marble',
        label: 'Forest & Marble',
        background: '#F4F7F5',
        surface: '#FFFFFF',
        text: '#11221A',
        mutedText: '#4D6157',
        accent: '#166534',
        accentText: '#FFFFFF',
        border: '#D6E2DB',
      },
    ],
    imageryPresets: [
      {
        id: 'modern-living',
        label: '3BHK Living & Kitchen',
        heroCaption: 'Matte Laminates, Warm Cove Lighting & Teak Accents',
        gradientFrom: '#3B2F22',
        gradientTo: '#131210',
        motif: 'realestate',
      },
      {
        id: 'modular-kitchen',
        label: 'Modular Kitchen Bay',
        heroCaption: 'BWP Marine-Grade Ply with Soft-Close Hettich Hardware',
        gradientFrom: '#2C3028',
        gradientTo: '#111210',
        motif: 'realestate',
      },
      {
        id: 'villa-exteriors',
        label: 'Villas & Plot Projects',
        heroCaption: 'RERA-Verified Residential Developments & Floor Plans',
        gradientFrom: '#1C3528',
        gradientTo: '#0D1812',
        motif: 'realestate',
      },
    ],
    services: [
      {
        title: '2BHK Modular Essentials',
        price: '₹2.4 Lakhs onwards',
        description: 'L-shaped modular kitchen, 2 full-height wardrobes, TV unit, and false ceiling.',
      },
      {
        title: 'Complete Villa Turnkey',
        price: '₹5.8 Lakhs onwards',
        description: '3D visualization, civil work, lighting, soft furnishings, and deep cleaning.',
      },
      {
        title: 'Site Visit & 3D Floor Plan',
        price: '₹1,999 (Adjustable)',
        description: 'Laser site measurement, Vastu-aligned layout options, and itemized BOQ estimate.',
      },
    ],
    about: {
      heading: 'Factory-finished craftsmanship backed by a 10-year hardware warranty',
      story:
        'Led by architect Arjun Menon in Kochi, Nirman Spaces delivers itemized quotes with zero mid-project surprises and fixed 45-day installation timelines.',
      established: 'Est. 2016 · Kochi',
      highlightStat: '140+ Homes Handed Over',
    },
    gallery: [
      { title: 'Teak & Fluted TV Wall', caption: 'Custom veneer & concealed wiring' },
      { title: 'Island Modular Kitchen', caption: 'Quartz countertop & corner carousels' },
      { title: 'Master Wardrobe Suite', caption: 'Sliding glass & warm LED strips' },
      { title: 'Balcony Sit-Out', caption: 'Weatherproof cane & deck tiles' },
    ],
    contact: {
      address: '2nd Floor, Link Horizon, Panampilly Nagar',
      city: 'Kochi, Kerala 682036',
      phone: '+91 98470 91234',
      email: 'hello@nirmanspaces.in',
      hours: 'Mon – Sat: 9:30 AM – 7:00 PM',
    },
    keyFeatures: [
      '2BHK, turnkey villa & 3D consultation package cards',
      '45-day handover guarantee & 140+ completed homes badge',
      'Kitchen, wardrobe & living room portfolio gallery',
      'Direct WhatsApp site-visit booking & studio location',
    ],
  },
];
