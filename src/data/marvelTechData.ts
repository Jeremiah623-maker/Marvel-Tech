export type RoutePath =
  | '/'
  | '/services/website-design-development'
  | '/services/shopify-store-development'
  | '/services/seo-organic-growth'
  | '/services/ai-video-ads-reels'
  | '/services/website-speed-optimization'
  | '/services/marvel-response-system'
  | '/pricing'
  | '/joseph-marvel'
  | '/seo-for-construction-companies'
  | '/seo-for-authors-and-coaches'
  | '/ai-video-ads-for-shopify-stores'
  | '/insights'
  | '/insights/why-builders-dont-show-up-on-google'
  | '/insights/google-business-profile-for-builders-checklist'
  | '/insights/how-much-does-seo-cost-small-construction-business'
  | '/insights/why-authors-books-dont-show-up-on-google'
  | '/insights/seo-for-life-coaches-get-found-in-your-city'
  | '/insights/ai-video-ads-for-shopify-stores-product-videos-that-sell'
  | '/privacy-policy'
  | '/terms-of-service';

export interface RouteMeta {
  title: string;
  description: string;
}

export const ROUTE_META: Record<RoutePath, RouteMeta> = {
  '/': {
    title: 'MARVEL TECH — Digital Experience Studio',
    description:
      'We create exceptional digital experiences through intelligent web development, Shopify ecommerce solutions, strategic SEO, and creative technology.',
  },
  '/services/website-design-development': {
    title: 'Web Design & Development | MARVEL TECH',
    description:
      'Bespoke business websites, WordPress and Elementor architecture, landing pages, UI/UX design, and speed engineering crafted for clarity and growth.',
  },
  '/services/shopify-store-development': {
    title: 'Shopify & Ecommerce | MARVEL TECH',
    description:
      'Elevated Shopify storefront design, custom theme development, collection curation, payment and shipping setup, and conversion-focused optimization.',
  },
  '/services/seo-organic-growth': {
    title: 'SEO & Digital Growth | MARVEL TECH',
    description:
      'Technical SEO audits, on-page structure, keyword strategy, local search visibility, and honest search reporting for sustainable organic growth.',
  },
  '/services/ai-video-ads-reels': {
    title: 'AI Video & Creative Content | MARVEL TECH',
    description:
      'AI-assisted product video advertisements and editorial short-form reels tailored for Instagram, Facebook, and TikTok brand campaigns.',
  },
  '/services/website-speed-optimization': {
    title: 'Website Speed Optimization | MARVEL TECH',
    description:
      'Core Web Vitals performance tuning, asset optimization, and layout stabilization for fast, responsive WordPress and Shopify experiences.',
  },
  '/services/marvel-response-system': {
    title: 'Marvel Response System — Never Miss Another Job | MARVEL TECH',
    description:
      'Done-for-you enquiry response for local businesses: missed calls, WhatsApp, Instagram and website forms answered fast in English or Spanish, qualified, booked, followed up and turned into Google reviews. Setup from £950 plus £350/month care, scoped after a free breakdown.',
  },
  '/pricing': {
    title: 'Pricing & Packages | MARVEL TECH',
    description:
      'Honest starting prices for premium websites from £850, SEO from £450/month and AI video ads from £300. No invented results, no guarantees — every engagement starts with a free written breakdown.',
  },
  '/joseph-marvel': {
    title: 'Joseph Marvel — Marvel Tech, United Kingdom',
    description:
      'Joseph Marvel is the person behind Marvel Tech, a premium digital solutions partner in the United Kingdom: website design and development, Shopify ecommerce, SEO and organic growth, AI video ads and website speed optimization. Expert illustrator, sketcher and cartoonist.',
  },
  '/seo-for-construction-companies': {
    title: 'SEO for Construction Companies | MARVEL TECH',
    description:
      'SEO for construction companies, builders and remodelers in the UK and US: dedicated service and location pages, Google Business Profile optimisation and reviews that show up where homeowners search. Free written breakdown, no ranking guarantees.',
  },
  '/seo-for-authors-and-coaches': {
    title: 'SEO for Authors and Coaches | MARVEL TECH',
    description:
      'SEO for authors, book writers and life coaches: dedicated pages for your books, programs and expertise so readers and clients searching their problem can find you. Free written breakdown, no sales guarantees.',
  },
  '/ai-video-ads-for-shopify-stores': {
    title: 'AI Video Ads for Shopify Stores | MARVEL TECH',
    description:
      'AI-assisted product video ads for Shopify and ecommerce stores: hooks, angles and variations built for testing on Instagram, TikTok and Facebook. Packages from £300, no ROAS guarantees.',
  },
  '/insights': {
    title: 'Insights | MARVEL TECH',
    description:
      'Honest, plain-English guidance for construction firms, authors, coaches and Shopify stores on SEO, local search, AI video and what digital growth actually costs — no invented statistics, no guarantees.',
  },
  '/insights/why-builders-dont-show-up-on-google': {
    title: "Why Builders Don't Show Up on Google — 3 Fixes That Matter | Marvel Tech",
    description:
      'Your building firm does great work, but Google sends enquiries to competitors. Here are the three fixes that matter most: service pages, local signals, and visible proof.',
  },
  '/insights/google-business-profile-for-builders-checklist': {
    title: 'Google Business Profile for Builders: A Complete Checklist | Marvel Tech',
    description:
      'Your Google Business Profile is often the first thing homeowners see. A complete, honest checklist for builders and construction firms — setup, categories, reviews, photos, and what to avoid.',
  },
  '/insights/how-much-does-seo-cost-small-construction-business': {
    title: 'How Much Does SEO Cost for a Small Construction Business? | Marvel Tech',
    description:
      'SEO pricing explained for builders and small construction firms: the common pricing models, what actually drives cost, red flags to avoid, and how to judge value without guarantees.',
  },
  '/insights/why-authors-books-dont-show-up-on-google': {
    title: "Why Authors' Books Don't Show Up on Google | Marvel Tech",
    description:
      "Readers search their problem, not your name. Why authors stay invisible on Google, and how dedicated book and topic pages turn searches into readers and buyers.",
  },
  '/insights/seo-for-life-coaches-get-found-in-your-city': {
    title: "SEO for Life Coaches: Get Found in Your City | Marvel Tech",
    description:
      "Clients search for a coach in their city, not your name. How life and executive coaches build local pages, service pages, and proof that Google can rank.",
  },
  '/insights/ai-video-ads-for-shopify-stores-product-videos-that-sell': {
    title: "AI Video Ads for Shopify Stores | Marvel Tech",
    description:
      "Static product photos compete against video everywhere. How Shopify stores use AI video ads \u2014 hooks, angles, and variations \u2014 to stop the scroll and sell.",
  },
  '/privacy-policy': {
    title: 'Privacy Policy | MARVEL TECH',
    description:
      'How Marvel Tech collects, uses, and protects inquiry details submitted through our studio website.',
  },
  '/terms-of-service': {
    title: 'Terms of Service | MARVEL TECH',
    description:
      'Engagement principles, scope clarity, and collaboration terms at Marvel Tech.',
  },
};

export interface ServicePillar {
  number: string;
  slug: RoutePath;
  title: string;
  inquiryValue: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01',
    slug: '/services/website-design-development',
    title: 'Web Design & Development',
    inquiryValue: 'Website Design & Development',
    summary:
      'Bespoke business websites, WordPress platforms, and responsive digital flagships engineered for clarity, speed, and lasting authority.',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Web designer workspace with website designs on monitor, tablet and phone',
  },
  {
    number: '02',
    slug: '/services/shopify-store-development',
    title: 'Shopify & Ecommerce',
    inquiryValue: 'Shopify Store Design & Development',
    summary:
      'Tailored Shopify storefronts, custom theme architecture, and seamless commerce setup designed to elevate online retail experiences.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Premium clothing store interior with curated rails and warm lighting',
  },
  {
    number: '03',
    slug: '/services/seo-organic-growth',
    title: 'SEO & Digital Growth',
    inquiryValue: 'SEO & Organic Growth',
    summary:
      'Technical precision, structured site architecture, and intentional search strategy built for steady, sustainable organic visibility.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Laptop showing website analytics and growth charts',
  },
  {
    number: '04',
    slug: '/services/ai-video-ads-reels',
    title: 'AI Video & Creative Content',
    inquiryValue: 'AI Video Ads & Social Media Reels',
    summary:
      'Refined AI-assisted product films and short-form social reels crafted to capture attention and elevate brand storytelling.',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Video editing timeline on a professional editing screen',
  },
  {
    number: '05',
    slug: '/services/marvel-response-system',
    title: 'Marvel Response System',
    inquiryValue: 'Marvel Response System',
    summary:
      'Never miss another job. Missed calls, WhatsApp, Instagram and website enquiries answered fast — in English or Spanish — qualified, booked, followed up and turned into reviews, while you stay on the tools.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Business team responding to customer enquiries on laptops and phones',
  },
];

export interface ServiceDetailPageData {
  slug: RoutePath;
  kicker: string;
  title: string;
  subtitle: string;
  overview: string;
  idealFor: string[];
  included: string[];
  workflowSteps: { title: string; detail: string }[];
  image: string;
  imageAlt: string;
  note?: string;
}

export const SERVICE_PAGES: Record<string, ServiceDetailPageData> = {
  '/services/website-design-development': {
    slug: '/services/website-design-development',
    kicker: '01 — WEB DESIGN & DEVELOPMENT',
    title: 'Web Design & Development',
    subtitle: 'Digital Flagships Crafted With Restraint, Speed, and Precision.',
    overview:
      'Your website defines how discerning international clients perceive your brand within seconds. Marvel Tech designs and engineers responsive business websites, WordPress and Elementor builds, editorial landing pages, and full redesigns structured around timeless visual poise and technical performance.',
    idealFor: [
      'Brands seeking an elevated, bespoke web presence that stands apart from generic templates',
      'Service firms and studios establishing authority with international clientele',
      'Businesses refreshing outdated, cluttered, or slow-loading websites',
      'Teams requiring reliable WordPress maintenance, troubleshooting, and speed refinement',
    ],
    included: [
      'Business Website Design',
      'WordPress Website Development',
      'Elementor Website Design',
      'Landing Page Design',
      'Website Redesign',
      'Responsive Website Development',
      'Website Speed Optimization',
      'Website Maintenance',
      'Website Troubleshooting',
      'UI/UX Design',
      'Website Performance Improvements',
    ],
    workflowSteps: [
      { title: 'Architecture', detail: 'Establish clean information hierarchy and effortless navigation before visual craft begins.' },
      { title: 'Editorial Design', detail: 'Compose disciplined typography, spacing, and mobile-first layouts bespoke to your identity.' },
      { title: 'Engineering', detail: 'Build in WordPress, Elementor, or modern web stacks with clean, semantic markup.' },
      { title: 'Verification', detail: 'Validate responsiveness, accessibility contrast, form delivery, and Core Web Vitals.' },
    ],
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Web design workspace with designs across monitor and tablet',
  },
  '/services/shopify-store-development': {
    slug: '/services/shopify-store-development',
    kicker: '02 — SHOPIFY & ECOMMERCE',
    title: 'Shopify & Ecommerce',
    subtitle: 'Tailored Storefronts Built for Effortless Commerce.',
    overview:
      'From curated new launches to full storefront redesigns and technical troubleshooting, Marvel Tech engineers Shopify stores that balance editorial elegance with dependable, intuitive shopping journeys across desktop and mobile.',
    idealFor: [
      'Luxury, lifestyle, and product brands launching a polished Shopify store from scratch',
      'Existing merchants upgrading theme aesthetics, product pages, and collection discovery',
      'Store owners resolving theme bugs, app conflicts, or sluggish mobile browsing',
      'Teams configuring payment gateways, shipping rules, and streamlined integrations',
    ],
    included: [
      'Shopify Store Setup From Scratch',
      'Shopify Store Design',
      'Shopify Theme Customization',
      'Premium Shopify Store Development',
      'Product and Collection Setup',
      'Shopify Dropshipping Stores',
      'Shopify Store Redesign',
      'Payment Gateway Configuration',
      'Shipping Configuration',
      'Shopify App Integration',
      'Shopify Bug Fixes',
      'Shopify Troubleshooting',
      'Store Speed Optimization',
      'Conversion-Focused Store Improvements',
    ],
    workflowSteps: [
      { title: 'Catalog Curation', detail: 'Organize collections, product attributes, and clean filtering for calm browsing.' },
      { title: 'Theme Tailoring', detail: 'Customize sections, typography, and product templates around your brand sensibility.' },
      { title: 'Commerce Setup', detail: 'Configure payment gateways, shipping logic, and vetted app integrations cleanly.' },
      { title: 'Launch Readiness', detail: 'Audit cart interactions, mobile ergonomics, and page load responsiveness.' },
    ],
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Premium retail store interior representing ecommerce brands',
  },
  '/services/seo-organic-growth': {
    slug: '/services/seo-organic-growth',
    kicker: '03 — SEO & DIGITAL GROWTH',
    title: 'SEO & Digital Growth',
    subtitle: 'Structured Foundations for Sustainable Search Visibility.',
    overview:
      'Enduring search performance comes from technical clarity, well-structured content, and genuine relevance. We audit crawl health, align keyword intent, refine on-page signals, and deliver transparent reporting so every optimization step is clear.',
    idealFor: [
      'Businesses establishing clean technical SEO architecture from launch day',
      'Websites seeking sharper keyword alignment, metadata hygiene, and internal linking',
      'Regional and service brands strengthening local search and Google Business Profile visibility',
      'Founders who value honest, evidence-based SEO over unrealistic ranking promises',
    ],
    included: [
      'Technical SEO',
      'On-Page SEO',
      'Off-Page SEO',
      'Keyword Research',
      'Competitor Analysis',
      'Comprehensive SEO Audits',
      'Website SEO Optimization',
      'Meta Title and Description Optimization',
      'Content Optimization',
      'Internal Linking',
      'Image SEO',
      'Local SEO',
      'Google Business Profile Optimization',
      'SEO-Friendly Website Structure',
      'SEO Reporting and Recommendations',
    ],
    workflowSteps: [
      { title: 'Technical Audit', detail: 'Evaluate indexing, sitemaps, canonicals, heading hierarchy, and speed signals.' },
      { title: 'Intent Mapping', detail: 'Align clear search topics to dedicated pages without keyword stuffing.' },
      { title: 'On-Page Refinement', detail: 'Polish titles, descriptions, internal links, image alt text, and structured schema.' },
      { title: 'Clear Reporting', detail: 'Deliver actionable insights and transparent progress—never fabricated guarantees.' },
    ],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Analytics dashboard on a laptop for SEO reporting',
    note: 'Ethical SEO Commitment: Search engine rankings depend on algorithms, competition, and long-term content value. Marvel Tech implements disciplined technical and on-page best practices without promising guaranteed rankings.',
  },
  '/services/ai-video-ads-reels': {
    slug: '/services/ai-video-ads-reels',
    kicker: '04 — AI VIDEO & CREATIVE CONTENT',
    title: 'AI Video & Creative Content',
    subtitle: 'Editorial Product Films & Social Reels That Command Attention.',
    overview:
      'We pair AI-assisted visual generation with refined editorial pacing, art direction, and typography to craft short-form advertisements and product showcases that elevate your brand across Instagram, Facebook, and TikTok.',
    idealFor: [
      'Ecommerce and consumer brands seeking studio-grade product video ads efficiently',
      'Founders launching new collections who need vertical 9:16 social reels',
      'Marketing teams testing creative concepts without multi-week studio overhead',
    ],
    included: [
      'AI-Generated Video Advertisements',
      'Ecommerce Product Video Ads',
      'Social Media Reels',
      'Instagram Video Ads',
      'Facebook Video Ads',
      'TikTok Promotional Videos',
      'Product Showcases',
      'Promotional Video Editing',
      'Short-Form Branded Content',
      'AI-Assisted Creative Storytelling',
    ],
    workflowSteps: [
      { title: 'Creative Direction', detail: 'Define visual mood, opening two-second hook, and clear product story.' },
      { title: 'AI Visual Craft', detail: 'Generate cohesive product environments and refined motion sequences.' },
      { title: 'Editorial Pacing', detail: 'Cut rhythm, sound cues, and clean captions for effortless mobile viewing.' },
      { title: 'Campaign Delivery', detail: 'Deliver platform-calibrated vertical and square exports ready to deploy.' },
    ],
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Professional video editing timeline for ad creative',
  },
  '/services/website-speed-optimization': {
    slug: '/services/website-speed-optimization',
    kicker: 'SPECIALIZED ENGINEERING · PERFORMANCE',
    title: 'Website Speed Optimization',
    subtitle: 'Uncompromised Speed Across Every Viewport.',
    overview:
      'True luxury feels effortless. Slow loading times break the spell before your message is read. Our speed optimization service eliminates render-blocking bottlenecks, heavy scripts, and visual layout shifts across WordPress, Elementor, and Shopify.',
    idealFor: [
      'WordPress and Elementor sites slowed down by heavy themes and plugin bloat',
      'Shopify stores losing mobile fluidity due to stacked third-party scripts',
      'Brands targeting cleaner Core Web Vitals (LCP, INP, and CLS)',
    ],
    included: [
      'Core Web Vitals Diagnostic Baseline',
      'Modern WebP / AVIF Image Optimization & Lazy Loading',
      'Render-Blocking CSS & JavaScript Cleanup',
      'Font Loading & Preconnect Tuning',
      'Layout Shift (CLS) Stabilization',
      'Plugin & Third-Party Script Audit',
      'Before-and-After Lab Measurement Summary',
    ],
    workflowSteps: [
      { title: 'Baseline Audit', detail: 'Measure live desktop and mobile bottlenecks across key pages.' },
      { title: 'Asset Refinement', detail: 'Compress media, defer secondary scripts, and remove redundant overhead.' },
      { title: 'Visual Stability', detail: 'Lock image dimensions and font swaps so layouts never jump during load.' },
      { title: 'Handover Summary', detail: 'Re-test key metrics and document every improvement delivered.' },
    ],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop',
    imageAlt: 'Modern city skyscrapers photographed from below',
  },
  '/services/marvel-response-system': {
    slug: '/services/marvel-response-system',
    kicker: '05 — MARVEL RESPONSE SYSTEM',
    title: 'Marvel Response System',
    subtitle: 'Never Miss Another Job.',
    overview:
      'First-Look finds the leak. Your website and Google presence bring people to you. The Marvel Response System catches them. When a customer calls and nobody can answer, messages on WhatsApp or Instagram after hours, or sends a website form while you are on site, the system replies within about a minute, asks the right questions in English or Spanish, books the call or appointment, reminds them, follows up your quote, asks for the Google review after the job, and quietly reactivates old customers and leads who went silent. It is AI-powered underneath, but built, trained and looked after for you — on your services, your prices, your areas and your rules. Setup from £950 plus £350/month care and optimisation, with final scope confirmed in writing after your free breakdown.',
    idealFor: [
      'Construction, remodeling and home-service owners who miss calls while on site',
      'Plumbers, roofers, electricians and other trades where the fastest reply wins the job',
      'Clinics and local businesses whose enquiries arrive after hours or between appointments',
      'Bilingual businesses serving English- and Spanish-speaking customers',
      'Owners with old quotes, past customers and quiet leads sitting unused',
    ],
    included: [
      'Missed-Call Instant Text-Back',
      'WhatsApp & Instagram Enquiry Response',
      'Website Form Instant Follow-Up',
      'English & Spanish Customer Replies',
      'Enquiry Qualification (Service, Area, Urgency)',
      'Call & Appointment Booking',
      'Appointment Reminders',
      'Quote Follow-Up Sequence',
      'Google Review Requests After the Job',
      'Old Customer & Lead Reactivation',
      'Trained on Your Services, Prices & Areas',
      'Monthly Care, Checks & Optimisation',
    ],
    workflowSteps: [
      { title: 'Connect', detail: 'We connect your phone, WhatsApp, Instagram, website forms and calendar into one response flow.' },
      { title: 'Train', detail: 'The system learns your services, service areas, prices guidance and the questions you always ask.' },
      { title: 'Launch', detail: 'We test real enquiry scenarios with you before it answers a single customer.' },
      { title: 'Optimise', detail: 'Monthly care: review conversations, tighten replies and follow-ups, and report what it caught.' },
    ],
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Business team responding to customer enquiries on laptops and phones',
    note: 'Honest scope: response speed and channels depend on your phone, messaging and calendar setup, confirmed during the free breakdown before you commit. The system is designed to reply within about a minute; we do not guarantee jobs, bookings or revenue — we build the system that stops enquiries going unanswered.',
  },
};

export interface PortfolioProject {
  id: string;
  title: string;
  category: 'Website Design' | 'SEO' | 'Shopify' | 'AI Video' | 'Speed & Performance';
  classification: 'Live Website' | 'Work Sample' | 'Concept Showcase' | 'Demonstration Project';
  externalUrl?: string;
  sector?: string;
  location?: string;
  summary?: string;
  highlights?: string[];
  tools: string[];
  image: string;
  imageAlt: string;
  caseStudy: {
    overview: string;
    challenge: string;
    approach: string;
    solution: string;
    outcome: string;
  };
  beforeAfter?: {
    beforeTitle: string;
    beforePoints: string[];
    afterTitle: string;
    afterPoints: string[];
  };
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'the-laundry-valet-sg',
    title: 'The Laundry Valet SG',
    category: 'Website Design',
    classification: 'Live Website',
    externalUrl: 'https://www.thelaundryvaletsg.com/',
    sector: 'Laundry & Dry Cleaning',
    location: 'Singapore',
    summary:
      'A polished service website built around one clear action: schedule a pickup, understand the membership, and trust the care behind every garment.',
    highlights: ['Pickup booking journey', 'Membership presentation', 'Service-led storytelling'],
    tools: ['Responsive Web Design', 'Booking Journey', 'Service Architecture'],
    image: 'https://www.thelaundryvaletsg.com/laundry.webp',
    imageAlt: 'Professional laundry service presented by The Laundry Valet SG',
    caseStudy: {
      overview:
        'A live Singapore laundry and dry-cleaning website presenting pickup scheduling, garment-care services and a flexible household membership in one clear journey.',
      challenge:
        'Busy customers need to understand the service, turnaround and next step quickly, without working through dense operational detail.',
      approach:
        'Lead with the pickup promise, then organise reliability, quality, membership value and contact routes into calm, scannable sections.',
      solution:
        'A responsive service-led website with prominent scheduling calls to action, clear service categories and a dedicated membership story.',
      outcome:
        'A premium live work sample showing how a practical local service can feel effortless, credible and easy to book.',
    },
  },
  {
    id: 'the-slavic-social',
    title: 'The Slavic Social',
    category: 'Website Design',
    classification: 'Live Website',
    externalUrl: 'https://www.theslavicsocial.com/',
    sector: 'Hospitality, Restaurant & Cocktail Bar',
    location: 'Warsaw, Poland',
    summary:
      'An atmospheric hospitality presence for modern Polish dining, signature cocktails, a business club and an experimental Bar Lab.',
    highlights: ['Editorial hospitality storytelling', 'Four-pillar experience', 'Reservation pathway'],
    tools: ['Hospitality Web Design', 'Editorial Layout', 'Reservation Journey'],
    image: 'https://www.theslavicsocial.com/_astro/hero-table.q4cfk3FO_1DUy4x.webp',
    imageAlt: 'Elegant dining table and interior at The Slavic Social in Warsaw',
    caseStudy: {
      overview:
        'A live Warsaw hospitality website introducing a modern Polish restaurant, signature cocktail bar, business club and Bar Lab as one distinctive destination.',
      challenge:
        'Four different experiences need to feel connected without flattening the character of the restaurant, bar or private club.',
      approach:
        'Use immersive imagery, restrained editorial pacing and a four-pillar structure so each experience has its own presence within one brand world.',
      solution:
        'A premium responsive website with dedicated experience pathways, cultural storytelling and clear reservation contact routes.',
      outcome:
        'A live work sample demonstrating high-end hospitality presentation with atmosphere, clarity and a strong sense of place.',
    },
  },
  {
    id: 'ez-golf-canada',
    title: 'EZ Golf Canada',
    category: 'Website Design',
    classification: 'Live Website',
    externalUrl: 'https://www.ezgolfcanada.com/',
    sector: 'Indoor Golf & Simulator Booking',
    location: 'Toronto & Aurora, Canada',
    summary:
      'A booking-led indoor golf website presenting private simulator bays, location choice, seasonal pricing and year-round practice.',
    highlights: ['Online bay booking', 'Two-location presentation', 'Pricing and early-bird offers'],
    tools: ['Booking-Led Web Design', 'Location Architecture', 'Offer Presentation'],
    image:
      'https://static.wixstatic.com/media/d3436a_6d1a13f38d4b4a3dac7bc4dabd777e8b~mv2.jpg/v1/fill/w_980,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/d3436a_6d1a13f38d4b4a3dac7bc4dabd777e8b~mv2.jpg',
    imageAlt: 'Premium indoor golf simulator bay at EZ Golf Canada',
    caseStudy: {
      overview:
        'A live Canadian indoor-golf website for private simulator bays in Toronto and Aurora, with online reservations and seasonal rate presentation.',
      challenge:
        'Visitors need to compare locations, understand bay pricing and move confidently into booking without losing the excitement of the experience.',
      approach:
        'Put booking and location choice near the front, support them with bay imagery, practical benefits and clear seasonal pricing.',
      solution:
        'A responsive booking-led website combining location pathways, simulator features, early-bird offers and direct reservation calls to action.',
      outcome:
        'A live work sample showing how an experience-led local business can turn interest into a clear booking journey.',
    },
  },
  {
    id: 'italian-restaurant-concept',
    title: 'Italian Restaurant — Hospitality Concept',
    category: 'Website Design',
    classification: 'Demonstration Project',
    externalUrl: 'https://websitedemos.net/italian-restaurant-02/',
    sector: 'Restaurant Website Concept',
    location: 'Demonstration',
    summary:
      'A warm restaurant concept sample built around Italian specialities, menu presentation, happy-hour promotion and an inviting dining story.',
    highlights: ['Menu-led presentation', 'Hospitality storytelling', 'Promotional sections'],
    tools: ['WordPress', 'Restaurant Layout', 'Menu Presentation'],
    image:
      'https://websitedemos.net/italian-restaurant-02/wp-content/uploads/sites/283/2019/12/Pizza-slice.jpg',
    imageAlt: 'Italian pizza presented in the restaurant website concept',
    caseStudy: {
      overview:
        'A supplied restaurant demonstration sample presenting Italian specialities, featured menu items, happy-hour content and customer-focused hospitality sections.',
      challenge:
        'Restaurant websites must make the food, atmosphere and offer immediately appetising while keeping the menu easy to explore.',
      approach:
        'Use generous food imagery, clear menu pricing and warm editorial sections to create a welcoming dining experience online.',
      solution:
        'A WordPress hospitality layout with speciality highlights, featured dishes, promotional content and a classic restaurant narrative.',
      outcome:
        'Presented transparently as a demonstration project and work sample, not as a verified client result.',
    },
  },
  {
    id: 'valerian-architecture',
    title: 'Valerian & Co. — Architectural Flagship',
    category: 'Website Design',
    classification: 'Concept Showcase',
    tools: ['WordPress', 'Custom CSS', 'Responsive UI/UX', 'Technical SEO'],
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Website design displayed across monitor, tablet and phone',
    beforeAfter: {
      beforeTitle: 'Legacy Site (Before)',
      beforePoints: [
        'Crowded homepage grid with competing typography and small thumbnails',
        'Inconsistent mobile spacing and unoptimized imagery',
        'Fragmented inquiry flow buried inside secondary menus',
      ],
      afterTitle: 'Editorial Flagship (Concept Outcome)',
      afterPoints: [
        'Calm full-bleed architectural framing paired with editorial serif poise',
        'Fluid mobile typography with zero layout shift',
        'Direct, uncluttered path to private consultation inquiries',
      ],
    },
    caseStudy: {
      overview:
        'A concept showcase illustrating how Marvel Tech transforms service-led brands into calm, high-trust digital flagships with editorial discipline.',
      challenge:
        'Design-led studios frequently suffer from websites that feel visually busy or template-bound, diluting the perception of craft.',
      approach:
        'We stripped away decorative noise, paired generous negative space with high-contrast ivory serif headlines, and structured a focused journey toward consultation.',
      solution:
        'A responsive desktop-and-mobile architecture with semantic markup, deliberate typography, and lightweight page transitions.',
      outcome:
        'Demonstrates Marvel Tech’s standards for luxury web direction and technical execution. (Concept Showcase — ready to be replaced with verified client work.)',
    },
  },
  {
    id: 'aura-botanica-shopify',
    title: 'Aura Botanica — Fine Fragrance & Skincare',
    category: 'Shopify',
    classification: 'Concept Showcase',
    tools: ['Shopify', 'Theme Customization', 'Collection Architecture', 'Speed Tuning'],
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Premium clothing store interior for Shopify ecommerce',
    beforeAfter: {
      beforeTitle: 'Unmodified Theme (Before)',
      beforePoints: [
        'Generic product cards with uneven aspect ratios and clutter',
        'Intrusive arrival popups interrupting mobile shoppers',
        'Heavy unvetted app scripts slowing collection browsing',
      ],
      afterTitle: 'Bespoke Storefront (Concept Outcome)',
      afterPoints: [
        'Cohesive editorial product framing across desktop and mobile',
        'Streamlined collection discovery and unobtrusive cart drawer',
        'Lean script footprint preserving crisp storefront speed',
      ],
    },
    caseStudy: {
      overview:
        'A demonstration Shopify build tailored for luxury botanical fragrance and skincare brands seeking understated elegance alongside intuitive purchasing.',
      challenge:
        'Default ecommerce templates often feel transactional and noisy, undermining the tactile value of luxury goods.',
      approach:
        'We curated clean collection navigation, standardized photography proportions, and simplified variant selection and checkout cues.',
      solution:
        'Custom-styled Shopify storefront sections, configured payment and shipping setups, and disciplined asset loading.',
      outcome:
        'Illustrates Marvel Tech’s end-to-end Shopify craft from visual direction to commerce readiness. (Concept Showcase.)',
    },
  },
  {
    id: 'atelier-seo-framework',
    title: 'Organic Search & Technical Architecture Blueprint',
    category: 'SEO',
    classification: 'Demonstration Project',
    tools: ['Google Search Console', 'Schema.org JSON-LD', 'Technical Audit', 'Keyword Mapping'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Search analytics charts on a laptop screen',
    caseStudy: {
      overview:
        'A reference demonstration showing how Marvel Tech structures technical SEO audits, clean URL hierarchies, and organic visibility reporting.',
      challenge:
        'Growing brand sites often suffer from duplicate metadata, weak internal linking, and unindexed service pages.',
      approach:
        'We align one clear search intent per page, refine H1–H3 semantic structures, and eliminate crawl bottlenecks with complete transparency.',
      solution:
        'XML sitemap precision, canonical URL enforcement, structured JSON-LD data, and human-readable audit documentation.',
      outcome:
        'Establishes a durable foundation for organic discovery without speculative ranking promises. (Demonstration Project.)',
    },
  },
  {
    id: 'horology-ai-video',
    title: 'Tempore & Elixir Noir — Luxury Film Reels',
    category: 'AI Video',
    classification: 'Concept Showcase',
    tools: ['AI Video Generation', 'Editorial Cutting', 'Color Grading', 'Social Ad Specs'],
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Video ad editing timeline in a dark studio',
    caseStudy: {
      overview:
        'A creative showcase demonstrating how luxury product brands can produce atmospheric short-form video advertisements tailored for modern vertical feeds.',
      challenge:
        'Traditional campaign shoots demand significant production budgets and weeks of scheduling before testing new creative hooks.',
      approach:
        'We blend AI-assisted visual synthesis with disciplined luxury pacing, warm studio lighting aesthetics, and clean minimal typography.',
      solution:
        '9:16 vertical promotional reels calibrated for Instagram Reels, TikTok, and Meta campaigns.',
      outcome:
        'Showcases our ability to craft high-taste creative video assets that match elevated brand positioning. (Concept Showcase.)',
    },
  },
  {
    id: 'core-web-vitals-performance-blueprint',
    title: 'Core Web Vitals & Performance Blueprint',
    category: 'Speed & Performance',
    classification: 'Demonstration Project',
    sector: 'Website Speed Optimization',
    summary:
      'A transparent demonstration of how Marvel Tech audits loading, responsiveness and visual stability before recommending the fixes that matter most.',
    highlights: ['Core Web Vitals audit', 'Image & script discipline', 'Mobile-first performance'],
    tools: ['PageSpeed Insights', 'Lighthouse', 'Core Web Vitals', 'Responsive Image Delivery'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Performance analytics dashboard on a laptop screen',
    caseStudy: {
      overview:
        'A reference demonstration showing how Marvel Tech reviews website speed, responsiveness and layout stability without relying on invented scores or promises.',
      challenge:
        'Premium imagery, animation and third-party scripts can quietly make a beautiful website feel slow, especially on mobile connections.',
      approach:
        'Measure first, identify the heaviest assets and blocking work, then prioritise changes by visitor impact rather than chasing a single score.',
      solution:
        'Responsive image delivery, disciplined script loading, reduced layout shift and performance-aware animation, verified against real page behaviour.',
      outcome:
        'A clear performance framework for faster, calmer browsing. Presented as a demonstration project, not as a verified client result.',
    },
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description: 'We align on your brand ambitions, audience, and project requirements.',
  },
  {
    step: '02',
    title: 'Strategize',
    description: 'We define clear scope, architecture, milestones, and creative direction.',
  },
  {
    step: '03',
    title: 'Create',
    description: 'We design, engineer, and refine your digital experience with care.',
  },
  {
    step: '04',
    title: 'Deliver',
    description: 'We launch smoothly, complete clean handover, and support your next phase.',
  },
];

export interface ClientReview {
  quote: string;
  /** English translation, shown secondarily when the original is not in English. */
  translatedQuote?: string;
  reviewerName: string;
  businessName?: string;
  roleOrLocation?: string;
  /** Star rating 1–5, only if the source review actually has one. */
  rating?: number;
  /** Where the review was originally published, e.g. "Google", "Upwork". */
  source?: string;
}

/**
 * Verified client reviews, published only with explicit client permission.
 * Add real reviews here and the Reviews section renders them automatically.
 * Example shape (comment only — never render invented reviews):
 * {
 *   quote: 'Exact words of the client review.',
 *   reviewerName: 'Client Name',
 *   businessName: 'Client Business',
 *   roleOrLocation: 'Director, Leeds',
 *   rating: 5,
 *   source: 'Google',
 * }
 */
export const CLIENT_REVIEWS: ClientReview[] = [
  {
    quote:
      'Hizo todos los cambios que le pedí, siempre con mucha paciencia y muy buena disposición. Se nota que le importa que el cliente quede contento con el resultado 💯 ¡Lo recomiendo 100%! 🚀',
    translatedQuote:
      'He made every change I asked for, always with great patience and a great attitude. You can tell he cares that the client is happy with the result. I recommend him 100%!',
    reviewerName: 'Reram Construction',
    source: 'Instagram',
  },
];
