import type { BusinessCategoryId } from '../utils/quoteLogic';
import ownerGymImg from '../assets/images/owner_gym_bengaluru_1795618497986.jpg';
import ownerCafeImg from '../assets/images/owner_cafe_jaipur_1795618498933.jpg';
import ownerClinicImg from '../assets/images/owner_clinic_ahmedabad_1795618498814.jpg';
import ownerEsportsImg from '../assets/images/owner_esports_pune_1795618500536.jpg';

export const OWNER_PORTRAITS = [
  { name: 'Rohan Kulkarni', business: 'IronCore Strength Club', imageUrl: ownerGymImg },
  { name: 'Meera Rathore', business: 'Chai & Crust Bistro', imageUrl: ownerCafeImg },
  { name: 'Aditya Deshmukh', business: 'PixelArena Esports', imageUrl: ownerEsportsImg },
  { name: 'Dr. Sneha Patel', business: 'Arogya Dental Care', imageUrl: ownerClinicImg },
];

export interface ShowcaseTemplate {
  id: BusinessCategoryId;
  badgeLabel: string;
  brandName: string;
  tagline: string;
  headline: string;
  accentColor: string;
  badgeBgClass: string;
  badgeTextClass: string;
  ctaLabel: string;
  highlights: [string, string, string];
  navLinks: string[];
  sampleLocation: string;
  samplePhone: string;
  sampleOutcome: string;
  turnaround: string;
}

export interface CorePromise {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'smartphone' | 'gauge' | 'shield' | 'trending' | 'headphones';
}

export interface CaseStudy {
  id: string;
  businessName: string;
  city: string;
  category: string;
  planUsed: string;
  metric: string;
  summary: string;
  quote: string;
  ownerName: string;
  ownerRole: string;
  avatarUrl: string;
}

export const SHOWCASE_TEMPLATES: ShowcaseTemplate[] = [
  {
    id: 'gym',
    badgeLabel: 'GYM',
    brandName: 'FITZONE',
    tagline: 'Stronger. Healthier. Happier.',
    headline: 'STRONGER HEALTHIER HAPPIER',
    accentColor: '#EF4444',
    badgeBgClass: 'bg-[#EF4444]',
    badgeTextClass: 'text-white',
    ctaLabel: 'Join Now',
    highlights: ['Modern Equipment', 'Personal Training', 'Flexible Plans'],
    navLinks: ['Home', 'About', 'Programs', 'Contact'],
    sampleLocation: 'Indiranagar, Bengaluru',
    samplePhone: '+91 98450 11223',
    sampleOutcome: 'Membership trial leads routed straight to your gym WhatsApp desk.',
    turnaround: '48 Hours',
  },
  {
    id: 'cafe',
    badgeLabel: 'CAFÉ',
    brandName: 'The Brew House',
    tagline: 'Fresh Coffee · Tasty Food · Cozy Vibes',
    headline: 'Good Food Good Mood',
    accentColor: '#F59E0B',
    badgeBgClass: 'bg-[#F59E0B]',
    badgeTextClass: 'text-[#090D16]',
    ctaLabel: 'View Menu',
    highlights: ['Artisan Coffee', 'Fresh Snacks', 'House Desserts'],
    navLinks: ['Home', 'Menu', 'About', 'Visit'],
    sampleLocation: 'C-Scheme, Jaipur',
    samplePhone: '+91 98290 44556',
    sampleOutcome: 'QR-scannable digital menu with table booking and Zomato/Swiggy links.',
    turnaround: '48 Hours',
  },
  {
    id: 'gaming',
    badgeLabel: 'GAMING ZONE',
    brandName: 'GAME ZONE',
    tagline: 'High-FPS Rigs · PS5 Lounges · VR Arena',
    headline: 'PLAY COMPETE WIN',
    accentColor: '#8B5CF6',
    badgeBgClass: 'bg-[#8B5CF6]',
    badgeTextClass: 'text-white',
    ctaLabel: 'Book Slot',
    highlights: ['PC Gaming', 'Console Arena', 'VR & Tournaments'],
    navLinks: ['Home', 'Games', 'Packages', 'Book'],
    sampleLocation: 'Kothrud, Pune',
    samplePhone: '+91 97650 77889',
    sampleOutcome: 'Hourly seat booking & weekend tournament registration on mobile.',
    turnaround: '48 Hours',
  },
  {
    id: 'business',
    badgeLabel: 'ANYTHING ELSE',
    brandName: 'YourBrand',
    tagline: 'Modern. Fast. Reliable.',
    headline: 'Build Your Dream Business Online',
    accentColor: '#0EA5E9',
    badgeBgClass: 'bg-[#0EA5E9]',
    badgeTextClass: 'text-white',
    ctaLabel: 'Get Started',
    highlights: ['Local Business', 'Service Portfolio', 'Online Store'],
    navLinks: ['Home', 'Services', 'Work', 'Contact'],
    sampleLocation: 'Navrangpura, Ahmedabad',
    samplePhone: '+91 98250 33441',
    sampleOutcome: 'Tailored for clinics, coaching centres, salons, boutiques & shops.',
    turnaround: '48 Hours',
  },
];

export const TRUSTED_BUSINESSES = [
  { name: 'IronCore Strength', city: 'Bengaluru' },
  { name: 'Chai & Crust Bistro', city: 'Jaipur' },
  { name: 'PixelArena Esports', city: 'Pune' },
  { name: 'Arogya Dental Care', city: 'Ahmedabad' },
  { name: 'Vastra Handloom', city: 'Surat' },
];

export const CORE_PROMISES: CorePromise[] = [
  {
    id: 'secure',
    title: '100% Secure',
    subtitle: 'HTTPS SSL security included by default',
    iconName: 'shield',
  },
  {
    id: 'seo',
    title: 'SEO Optimized',
    subtitle: 'Structured so local customers find you on Google',
    iconName: 'trending',
  },
  {
    id: 'mobile-first',
    title: 'Mobile First',
    subtitle: 'Looks sharp on every phone & tablet',
    iconName: 'smartphone',
  },
  {
    id: 'fast',
    title: 'Fast Loading',
    subtitle: 'Built for smooth 4G & Jio/Airtel speeds',
    iconName: 'gauge',
  },
  {
    id: 'support',
    title: 'Full Support',
    subtitle: 'WhatsApp assistance even after launch',
    iconName: 'headphones',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ironcore',
    businessName: 'IronCore Strength Club',
    city: 'Bengaluru',
    category: 'Gym & Fitness',
    planUsed: '₹999 Starter Launch',
    metric: '+64% Trial Walk-ins in 45 Days',
    summary:
      'Replaced an outdated PDF brochure with a fast mobile site featuring batch timings, trainer profiles, and one-tap WhatsApp trial passes.',
    quote:
      'Members check our morning batch fees right from Google Maps and message us directly. Best ₹999 we spent on marketing.',
    ownerName: 'Rohan Kulkarni',
    ownerRole: 'Founder, IronCore Strength Club',
    avatarUrl: ownerGymImg,
  },
  {
    id: 'chai-crust',
    businessName: 'Chai & Crust Bistro',
    city: 'Jaipur',
    category: 'Café & Bakery',
    planUsed: '₹999 Starter Launch',
    metric: '420+ Weekly QR Menu Scans',
    summary:
      'Built a warm dark-roast storefront with instant QR table menu access, house specials, and party table enquiries without aggregator commissions.',
    quote:
      'Customers scan the table standee, browse photos of our cold brews, and book birthday tables straight on WhatsApp.',
    ownerName: 'Meera Rathore',
    ownerRole: 'Co-Owner, Chai & Crust Bistro',
    avatarUrl: ownerCafeImg,
  },
  {
    id: 'pixel-arena',
    businessName: 'PixelArena Esports Lounge',
    city: 'Pune',
    category: 'Gaming Zone',
    planUsed: '₹1,999 Business Growth',
    metric: '2.3x Weekend Slot Bookings',
    summary:
      'Launched an energetic tournament & hourly rig booking site showcasing RTX 4070 specs, PS5 booth rates, and college league signups.',
    quote:
      'College squads now book 5-PC slots before leaving hostel. We went live in two days.',
    ownerName: 'Aditya Deshmukh',
    ownerRole: 'Owner, PixelArena Esports',
    avatarUrl: ownerEsportsImg,
  },
];

export const VIDEO_TESTIMONIALS = [
  {
    id: 'rohan-gym',
    ownerName: 'Rohan Kulkarni',
    businessName: 'IronCore Strength Club',
    city: 'Bengaluru',
    category: 'Gym & Fitness',
    durationSeconds: 42,
    durationLabel: '0:42',
    impactMetric: '35+ Monthly Walk-in Trials',
    posterUrl: ownerGymImg,
    headline: 'How our ₹999 website brought 35+ walk-in gym trials',
    captions: [
      'Before Bharathweb, we only had an Instagram page and lost leads.',
      'They launched our site in 48 hours with batch timings and WhatsApp trial buttons.',
      'Within the first month, 35+ members walked in straight from Google search.',
    ],
    accentColor: '#EF4444',
  },
  {
    id: 'meera-cafe',
    ownerName: 'Meera Rathore',
    businessName: 'Chai & Crust Bistro',
    city: 'Jaipur',
    category: 'Café & Bakery',
    durationSeconds: 36,
    durationLabel: '0:36',
    impactMetric: '420+ Weekly QR Scans',
    posterUrl: ownerCafeImg,
    headline: 'QR-ready café menu that books birthday tables on WhatsApp',
    captions: [
      'Printing paper menus every season was expensive and messy.',
      'Now guests scan our table QR to view cold brews and snacks on their phone.',
      'Party table bookings now land directly on our café WhatsApp desk.',
    ],
    accentColor: '#F59E0B',
  },
  {
    id: 'sneha-clinic',
    ownerName: 'Dr. Sneha Patel',
    businessName: 'Arogya Dental & Skin Care',
    city: 'Ahmedabad',
    category: 'Clinic & Healthcare',
    durationSeconds: 48,
    durationLabel: '0:48',
    impactMetric: '60% Fewer Phone Queries',
    posterUrl: ownerClinicImg,
    headline: 'Patients check timings and book slots directly from Google',
    captions: [
      'Families searching for a dentist near CG Road needed clear clinic hours.',
      'Bharathweb built a clean, trustworthy site with doctor profiles and fees.',
      'Our reception desk saves hours every week on routine phone queries.',
    ],
    accentColor: '#0D9488',
  },
];

export interface FaqItem {
  id: string;
  topic: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'process-included',
    topic: '₹999 Process',
    question: 'What is included in the ₹999 website and how does the process work?',
    answer:
      'Your ₹999 Starter Launch includes a custom-branded single-page business website built specifically for your shop—covering your hero banner, services or menu list, about section, photo gallery, Google Maps location, and direct WhatsApp enquiry buttons. Just preview any of our 10 ready-to-launch Indian business templates or message us directly on WhatsApp with your logo, photos, and timings, and our team designs and deploys it for your review.',
  },
  {
    id: 'timeline',
    topic: 'Timeline',
    question: 'How long does it take to build and launch my website?',
    answer:
      'Most ₹999 Starter Launch websites go live within 48 hours after we receive your business details, photos, and timings. Within the first 24 hours we share a live preview link so you can test it on your own phone, request any text or photo tweaks, and approve it before final launch.',
  },
  {
    id: 'hosting-domain',
    topic: 'Hosting & Domain',
    question: 'Is hosting included in ₹999, and what about a .in or .com domain?',
    answer:
      'Fast, HTTPS-secured cloud hosting with zero monthly hosting fees on a clean Bharathweb subdomain (yourshop.bharathweb.in) is included right away so you can launch immediately with SSL security. If you already own a custom .in or .com domain—or want us to register one in your business name at standard registrar cost—we connect it to your site for free with full ownership staying in your account.',
  },
  {
    id: 'hidden-fees',
    topic: 'Pricing',
    question: 'Are there any hidden charges or monthly agency retainers?',
    answer:
      'No hidden fees and no forced monthly retainers. You pay ₹999 once for your Starter Launch design and setup (or ₹1,999 / ₹3,499 if you choose a multi-page growth or online storefront package). You only pay separately if you later choose to buy a personal .in/.com domain or request major new pages.',
  },
  {
    id: 'revisions-support',
    topic: 'Support & Edits',
    question: 'What if I need to update my prices, timings, or photos after launch?',
    answer:
      'One round of pre-launch revisions is included in the ₹999 plan, plus post-launch WhatsApp guidance. Whenever you need quick text updates, festival offers, or phone number changes later, just message our support desk on WhatsApp—or add our ₹299/yr maintenance option anytime for unlimited seasonal updates.',
  },
  {
    id: 'upgrades',
    topic: 'Upgrades',
    question: 'Can I start at ₹999 now and upgrade to a bigger website later?',
    answer:
      'Yes. Many gym, café, and clinic owners start with the ₹999 Starter Launch to get on Google and WhatsApp within 48 hours, and later upgrade to Business Growth (multi-page SEO) or Online Storefront (UPI & cart catalog) by paying only the difference in plan value.',
  },
];

