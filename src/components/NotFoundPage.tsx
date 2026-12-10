import type { RoutePath } from '../data/marvelTechData';

interface NotFoundPageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <main className="bg-[#0B0B0B] py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
        <p className="text-[11px] uppercase tracking-[0.24em] font-medium text-[#C6A15B]">
          PAGE NOT FOUND
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#F5F1E8] sm:text-5xl">
          This Page Has Moved On.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#A7A198]">
          The page you are looking for does not exist or may have been moved. Explore our
          services, or start a conversation — we reply personally within one business day.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="bg-[#C6A15B] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#0B0B0B] hover:bg-[#D8BC83] transition-colors min-h-[46px] inline-flex items-center"
          >
            Return Home
          </a>
          <a
            href="/services/seo-organic-growth"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/services/seo-organic-growth');
            }}
            className="text-xs uppercase tracking-[0.16em] text-[#F5F1E8] hover:text-[#C6A15B] transition-colors min-h-[44px] inline-flex items-center"
          >
            Explore SEO &amp; Digital Growth
          </a>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/', '#contact');
            }}
            className="text-xs uppercase tracking-[0.16em] text-[#F5F1E8] hover:text-[#C6A15B] transition-colors min-h-[44px] inline-flex items-center"
          >
            Start a Conversation
          </a>
        </div>
      </div>
    </main>
  );
}
