import type { RoutePath } from './marvelTechData';
import type { FaqItem } from '../components/FaqSection';

export interface NichePageData {
  slug: RoutePath;
  kicker: string;
  title: string;
  intro: string;
  problems: { title: string; detail: string }[];
  solutions: { title: string; detail: string }[];
  included: string[];
  pricingTeaser: string;
  inquiryService: string;
  serviceLink: { path: RoutePath; label: string };
  relatedLinks: { path: RoutePath; label: string }[];
  faqs: FaqItem[];
}

export const NICHE_PAGES: Record<string, NichePageData> = {
  '/seo-for-construction-companies': {
    slug: '/seo-for-construction-companies',
    kicker: 'SEO FOR CONSTRUCTION COMPANIES',
    title: 'SEO for Construction Companies That Do Great Work — and Deserve to Be Found',
    intro:
      'Most construction firms we review do excellent work and lose enquiries to weaker competitors for one reason: Google cannot match them to the searches homeowners and clients actually make. Marvel Tech fixes the structure behind that — dedicated service and location pages, a Google Business Profile that reflects your real business, and visible proof of your work — without invented numbers or ranking promises.',
    problems: [
      {
        title: 'One page trying to rank for everything',
        detail:
          'Framing, roofing, extensions, remodeling and decks listed together on a single homepage gives Google no clear page to match to each search. A competitor with a dedicated page for that exact service usually wins the click, even when their work is no better than yours.',
      },
      {
        title: 'Local signals that contradict each other',
        detail:
          'A trading name in one place, a different name in reviews, an office number from another town, no clear service area — mixed identity signals make both homeowners and Google hesitate. Consistency is a trust signal, and many firms unknowingly send the opposite.',
      },
      {
        title: 'Proof that lives only on Instagram',
        detail:
          'Years of finished projects, repeat clients and happy customers — visible in reels, invisible on Google. Homeowners searching for a contractor near them find firms with reviews and project pages, not the firm with the best work.',
      },
    ],
    solutions: [
      {
        title: 'Dedicated service and location pages',
        detail:
          'A clear page for each core service and each area you genuinely serve, written around the searches your clients make — so Google can match you to the right enquiry instead of guessing.',
      },
      {
        title: 'One clear identity everywhere',
        detail:
          'The same business name, phone number and service area across your website, Google Business Profile and listings, so trust builds instead of leaking.',
      },
      {
        title: 'Reviews and project proof where people look',
        detail:
          'A simple system for collecting real reviews and organizing project photos by service, so your track record shows up in search results and on the pages people land on.',
      },
    ],
    included: [
      'Technical SEO audit and fixes',
      'Service and location page structure',
      'Google Business Profile optimisation',
      'On-page titles, headings and internal linking',
      'Reviews system setup',
      'Clear monthly reporting',
    ],
    pricingTeaser:
      'SEO packages start at £450/month (Essential), with Growth at £750/month for firms that need new service and location pages built. Every engagement starts with a free written breakdown of your current visibility.',
    inquiryService: 'SEO & Organic Growth',
    serviceLink: { path: '/services/seo-organic-growth', label: 'SEO & Digital Growth' },
    relatedLinks: [
      { path: '/insights/why-builders-dont-show-up-on-google', label: "Why Builders Don't Show Up on Google" },
      { path: '/insights/google-business-profile-for-builders-checklist', label: 'Google Business Profile Checklist for Builders' },
      { path: '/insights/how-much-does-seo-cost-small-construction-business', label: 'How Much Does SEO Cost?' },
    ],
    faqs: [
      {
        question: 'We get most work from referrals. Why does Google matter?',
        answer:
          'Referrals are valuable, but they are unpredictable and they check you out online before calling. When a referred homeowner searches your name and finds little — or searches for a contractor and finds only competitors — enquiries quietly go elsewhere. A clear search presence supports referrals and adds a second, steadier source of work.',
      },
      {
        question: 'Do we need a new website?',
        answer:
          'Usually not. Most construction firms we review need clearer service pages, stronger local signals and technical fixes on the site they already have. If a rebuild genuinely is the right answer, we explain why and quote it separately.',
      },
      {
        question: 'How long does construction SEO take to show results?',
        answer:
          'Fixes can be implemented quickly, but visibility builds as pages are indexed and earn relevance over time. Anyone promising page-one rankings in days is not being straight with you. We report progress transparently so you can see movement and what is driving it.',
      },
      {
        question: 'What does the free breakdown include?',
        answer:
          'A short written review of your website and Google presence: the specific problems holding back your visibility, why they cost you enquiries, and exactly what we would change first. It is yours to keep whether or not we work together.',
      },
    ],
  },
  '/seo-for-authors-and-coaches': {
    slug: '/seo-for-authors-and-coaches',
    kicker: 'SEO FOR AUTHORS & COACHES',
    title: 'SEO for Authors and Coaches Whose Work Deserves to Be Discovered',
    intro:
      'Readers and clients rarely search your name first — they search their problem: grief, burnout, leadership under pressure, a coach in their city. If your books, programs and expertise share one homepage with no dedicated pages, Google has nothing to match to those searches. Marvel Tech builds the structure that makes your work findable, honestly and without hype.',
    problems: [
      {
        title: 'Every book and offer sharing one homepage',
        detail:
          'Ten books, three programs and a speaking offer on a single page means no page is clearly about any one of them. Searches for a specific title or topic land on authors and coaches who gave that subject its own page.',
      },
      {
        title: 'Invisible for problem searches',
        detail:
          'The people who need your work search the problem, not your name. Without topic pages or articles answering those searches, your expertise never enters the conversation — however strong your credentials are.',
      },
      {
        title: 'Credentials and location muted',
        detail:
          'A coaching practice based in a major city that never says so in its headings, or hard-earned credentials buried in body text, misses the local and authority signals Google — and clients — look for.',
      },
    ],
    solutions: [
      {
        title: 'Dedicated pages for books, programs and services',
        detail:
          'Each key title, program and coaching service gets its own page with a clear title, description and path to buy or book — so every search has a page to land on.',
      },
      {
        title: 'Topic pages that answer real searches',
        detail:
          'Useful pages and articles built around the problems your readers and clients actually search, connected by internal links to your books and offers.',
      },
      {
        title: 'Clear location and credential signals',
        detail:
          'Your city, qualifications and experience stated where Google and visitors look for them — headings, titles and structured data — without exaggeration.',
      },
    ],
    included: [
      'Technical SEO audit and fixes',
      'Book, program and service page structure',
      'Topic and article planning',
      'On-page titles, headings and internal linking',
      'Local signals for coaching practices',
      'Clear monthly reporting',
    ],
    pricingTeaser:
      'SEO packages start at £450/month (Essential), with Growth at £750/month for authors and coaches who need new book, topic and service pages built. Every engagement starts with a free written breakdown of your current visibility.',
    inquiryService: 'SEO & Organic Growth',
    serviceLink: { path: '/services/seo-organic-growth', label: 'SEO & Digital Growth' },
    relatedLinks: [
      { path: '/pricing', label: 'Pricing & Packages' },
      { path: '/insights', label: 'Insights' },
      { path: '/seo-for-construction-companies', label: 'SEO for Construction Companies' },
    ],
    faqs: [
      {
        question: 'I already have a website. What would actually change?',
        answer:
          'Usually structure, not a rebuild: dedicated pages for your key books, programs and services, topic pages for the searches your audience makes, and clearer titles and internal links. The free breakdown shows exactly what we would change first on your site.',
      },
      {
        question: 'Can SEO guarantee book sales or coaching clients?',
        answer:
          'No — and you should be cautious of anyone who promises that. What disciplined SEO does is make your work findable by people already searching for it, with clear paths to buy or book. We report what changed and what it is doing, transparently.',
      },
      {
        question: 'Do I need to write articles myself?',
        answer:
          'Your voice and expertise matter, so the strongest content starts with you — but you do not have to do it alone. We plan topics around real searches and can shape, structure and optimise drafts so publishing becomes manageable.',
      },
      {
        question: 'What does the free breakdown include?',
        answer:
          'A short written review of your website: where your books, programs and expertise are invisible to search, why that costs you readers and clients, and exactly what we would change first. Yours to keep, no obligation.',
      },
    ],
  },
  '/ai-video-ads-for-shopify-stores': {
    slug: '/ai-video-ads-for-shopify-stores',
    kicker: 'AI VIDEO ADS FOR SHOPIFY STORES',
    title: 'AI Video Ads for Shopify Stores That Need Creative That Moves',
    intro:
      'Static product photos rarely stop the scroll. Marvel Tech creates AI-assisted product video ads and short-form creative tailored to your brand — hooks, angles and variations built for testing what actually resonates with your customers, without a multi-week studio shoot. No sales or ROAS guarantees; just serious creative, delivered ready to deploy.',
    problems: [
      {
        title: 'Static imagery in a video-first feed',
        detail:
          'Instagram, TikTok and Facebook reward motion. Stores relying on still product shots compete against brands showing the product in use, in context, in the first two seconds.',
      },
      {
        title: 'One creative, no way to learn',
        detail:
          'A single ad tells you almost nothing. Without variations — different hooks, angles and openings — you cannot learn what your customers respond to, so budget gets spent guessing.',
      },
      {
        title: 'Studio production that takes weeks',
        detail:
          'Traditional shoots mean scheduling, locations and cost before a single test runs. By the time creative is ready, the season or trend may have moved on.',
      },
    ],
    solutions: [
      {
        title: 'Product video ads built around hooks',
        detail:
          'Short-form videos that open with the problem, the transformation or the detail that makes your product worth stopping for — tailored to your brand, not generic templates.',
      },
      {
        title: 'Variations for honest testing',
        detail:
          'Multiple angles and openings per product, so you can test, learn and put budget behind what your customers actually respond to.',
      },
      {
        title: 'Formats ready for every placement',
        detail:
          'Vertical and square exports calibrated for Instagram, TikTok and Facebook, delivered ready to upload to your campaigns and product pages.',
      },
    ],
    included: [
      'AI-assisted product video ads',
      'Hooks and angles per audience',
      'Variations for A/B testing',
      'Instagram, TikTok and Facebook formats',
      'Product-page video assets',
      'Seasonal and campaign creative',
    ],
    pricingTeaser:
      'AI video packages start at £300 for 3 video ads (Starter), with Campaign at £700 for 8 videos plus variations, and Monthly Creative at £900/month for ongoing content. Start with a free breakdown of your store’s creative gaps.',
    inquiryService: 'AI Video Ads & Social Media Reels',
    serviceLink: { path: '/services/ai-video-ads-reels', label: 'AI Video & Creative Content' },
    relatedLinks: [
      { path: '/services/shopify-store-development', label: 'Shopify & Ecommerce' },
      { path: '/pricing', label: 'Pricing & Packages' },
      { path: '/insights', label: 'Insights' },
    ],
    faqs: [
      {
        question: 'Will AI video ads guarantee sales?',
        answer:
          'No creative can guarantee sales — product, price, offer and audience all matter, and anyone promising guaranteed ROAS is not being straight with you. What we provide is strong, testable creative in enough variations to learn what works for your store.',
      },
      {
        question: 'Do the videos look like our brand?',
        answer:
          'Yes — creative direction starts from your product, colours, tone and customer. AI-assisted generation is paired with editorial pacing and typography so the result feels like your brand, not a stock template.',
      },
      {
        question: 'What do you need from us to start?',
        answer:
          'Your store link, the products you want to feature, and any brand assets you have. The free breakdown reviews your current creative and proposes specific video concepts for your products before you commit.',
      },
      {
        question: 'Can the videos also go on our product pages?',
        answer:
          'Yes. The same creative can be exported for product pages and collection pages, where motion helps shoppers understand the product before they buy.',
      },
    ],
  },
};
