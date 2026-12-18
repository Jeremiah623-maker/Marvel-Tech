import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { RoutePath } from '../data/marvelTechData';

const SITE = 'https://marvel-tech-uk.vercel.app';
const LINKEDIN = 'https://www.linkedin.com/in/jeremiah-akindokun-642169389/';

interface JeremiahMarvelPageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

const EXPERTISE: { title: string; detail: string; path: RoutePath }[] = [
  {
    title: 'Website Design & Development',
    detail:
      'Premium business websites, WordPress and Elementor builds, landing pages and redesigns structured for clarity, speed and enquiries.',
    path: '/services/website-design-development',
  },
  {
    title: 'SEO & Organic Growth',
    detail:
      'Technical SEO, on-page structure, local search visibility and honest reporting — so the right customers can find the business on Google.',
    path: '/services/seo-organic-growth',
  },
  {
    title: 'Shopify & Ecommerce',
    detail:
      'Shopify store design and setup, product and collection structure, and conversion-focused storefront refinement.',
    path: '/services/shopify-store-development',
  },
  {
    title: 'AI Video Ads & Creative Content',
    detail:
      'AI-assisted product video ads and short-form creative for Shopify stores and brands that need to stop the scroll.',
    path: '/services/ai-video-ads-reels',
  },
  {
    title: 'Website Speed Optimization',
    detail:
      'Core Web Vitals performance tuning and asset optimization for fast, responsive WordPress and Shopify experiences.',
    path: '/services/website-speed-optimization',
  },
];

export function JeremiahMarvelPage({ onNavigate }: JeremiahMarvelPageProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE}/jeremiah-marvel#profile`,
    url: `${SITE}/jeremiah-marvel`,
    name: 'Jeremiah Marvel — Marvel Tech, United Kingdom',
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE}/jeremiah-marvel#person`,
      name: 'Jeremiah Marvel',
      url: `${SITE}/jeremiah-marvel`,
      jobTitle: 'Digital Solutions Partner',
      description:
        'Jeremiah Marvel is the person behind Marvel Tech, a premium digital solutions partner based in the United Kingdom, specialising in website design and development, Shopify ecommerce, SEO and organic growth, AI video ads and website speed optimization. He is also an expert illustrator, sketcher and cartoonist with expertise in Adobe Illustrator and Adobe Photoshop.',
      address: { '@type': 'PostalAddress', addressCountry: 'GB' },
      worksFor: {
        '@type': 'Organization',
        '@id': `${SITE}/#studio`,
        name: 'Marvel Tech',
        url: `${SITE}/`,
      },
      knowsAbout: [
        'Website Design & Development',
        'WordPress',
        'Elementor',
        'Shopify Store Design & Ecommerce',
        'SEO & Organic Growth',
        'Local SEO',
        'AI Video Ads & Creative Content',
        'Website Speed Optimization',
        'Illustration',
        'Sketching',
        'Cartooning',
        'Adobe Illustrator',
        'Adobe Photoshop',
      ],
      sameAs: [LINKEDIN],
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="border-b border-[#F5F1E8]/[0.08] bg-[#0B0B0B] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C6A15B]">
                Jeremiah Marvel · Marvel Tech · United Kingdom
              </p>
              <h1 className="mt-5 font-serif text-5xl font-medium tracking-tight text-[#F5F1E8] sm:text-6xl">
                Jeremiah Marvel
              </h1>
              <div className="mt-7 h-px w-14 bg-[#C6A15B]/60" aria-hidden="true" />
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#CFC9BC] sm:text-lg">
                Jeremiah Marvel is the person behind Marvel Tech, a premium digital solutions
                partner based in the United Kingdom. Marvel Tech builds, optimizes and creates
                digital experiences that help businesses move forward — websites, Shopify stores,
                SEO and organic growth, AI video ads and website speed optimization.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A7A198]">
                Jeremiah is also an expert illustrator, sketcher and cartoonist, with expertise in
                Adobe Illustrator and Adobe Photoshop — a creative eye that shapes how every
                Marvel Tech project looks, reads and performs.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="/#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', '#contact');
                  }}
                  className="inline-flex items-center gap-2 bg-[#C6A15B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0B] transition-colors hover:bg-[#D8BC83]"
                >
                  Request a Free Breakdown
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#F5F1E8]/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F1E8] transition-colors hover:border-[#C6A15B] hover:text-[#D8BC83]"
                >
                  Jeremiah Marvel on LinkedIn
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className="flex aspect-[4/5] w-full flex-col items-center justify-center border border-[#C6A15B]/30 bg-[#111111] px-8 text-center"
                role="img"
                aria-label="Jeremiah Marvel — Marvel Tech monogram"
              >
                <svg width="72" height="72" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="24" height="24" stroke="#C6A15B" strokeWidth="0.75" />
                  <path
                    d="M8 19V9L14 15L20 9V19"
                    stroke="#F5F1E8"
                    strokeWidth="1.1"
                    strokeLinecap="square"
                  />
                </svg>
                <p className="mt-8 font-serif text-3xl text-[#F5F1E8]">Jeremiah Marvel</p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">
                  Marvel Tech — United Kingdom
                </p>
                <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#A7A198]">
                  Digital Excellence, Crafted for Growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#F5F1E8]/[0.08] bg-[#171717] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#C6A15B]">
            What Jeremiah Marvel Does
          </p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl font-medium tracking-tight text-[#F5F1E8] sm:text-5xl">
            A digital solutions partner, not just a website designer.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A7A198]">
            Through Marvel Tech, Jeremiah works with small and medium businesses, startups,
            ecommerce brands, coaches, consultants and service-based businesses that want a
            stronger presence on Google and a website that turns attention into enquiries. Every
            engagement starts with a free, short written breakdown — what is holding the business
            back, what it is costing, and what to fix first. No invented results, no guarantees.
          </p>

          <div className="mt-14 divide-y divide-[#F5F1E8]/10 border-t border-b border-[#F5F1E8]/10">
            {EXPERTISE.map((item) => (
              <article key={item.path} className="grid grid-cols-1 gap-4 py-10 lg:grid-cols-12 lg:gap-12">
                <h3 className="font-serif text-2xl font-medium text-[#F5F1E8] lg:col-span-5 sm:text-3xl">
                  {item.title}
                </h3>
                <div className="lg:col-span-7">
                  <p className="max-w-xl text-sm leading-relaxed text-[#A7A198] sm:text-base">
                    {item.detail}
                  </p>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    aria-label={`Explore ${item.title} at Marvel Tech`}
                    className="mt-4 inline-flex min-h-[40px] items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#C6A15B] transition-colors hover:text-[#D8BC83]"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap gap-4">
            <a
              href="/pricing"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/pricing');
              }}
              className="inline-flex items-center gap-2 border border-[#F5F1E8]/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F1E8] transition-colors hover:border-[#C6A15B] hover:text-[#D8BC83]"
            >
              Pricing &amp; Packages
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/insights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/insights');
              }}
              className="inline-flex items-center gap-2 border border-[#F5F1E8]/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F1E8] transition-colors hover:border-[#C6A15B] hover:text-[#D8BC83]"
            >
              Insights by Jeremiah Marvel
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
