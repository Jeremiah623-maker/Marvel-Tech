import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import type { RoutePath } from '../data/marvelTechData';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath, hash?: string) => void;
}

const NAV_LINKS: { label: string; hash?: string; path?: RoutePath }[] = [
  { label: 'Work', hash: '#work' },
  { label: 'Services', hash: '#services' },
  { label: 'About', hash: '#about' },
  { label: 'Process', hash: '#process' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Insights', path: '/insights' },
  { label: 'Contact', hash: '#contact' },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; setScrolled((prev) => { const next = window.scrollY > 20; return prev === next ? prev : next; }); }); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const handleLinkClick = (hash: string) => {
    setMobileOpen(false);
    onNavigate('/', hash);
  };

  const handleNavItem = (item: { hash?: string; path?: RoutePath }) => {
    setMobileOpen(false);
    if (item.path) {
      onNavigate(item.path);
    } else if (item.hash) {
      onNavigate('/', item.hash);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled || currentPath !== '/'
          ? 'bg-[#0B0B0B]/95 lg:backdrop-blur-md border-b border-[#F5F1E8]/[0.08]'
          : 'bg-[#0B0B0B]/90 lg:backdrop-blur-sm border-b border-[#F5F1E8]/[0.04]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 lg:px-10 lg:py-5">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="inline-flex items-center gap-3 text-base font-semibold tracking-[0.18em] text-[#F5F1E8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] rounded-sm"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect x="2" y="2" width="24" height="24" stroke="#C6A15B" strokeWidth="1.25" />
            <path
              d="M8 19V9L14 15L20 9V19"
              stroke="#F5F1E8"
              strokeWidth="1.5"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </svg>
          <span>MARVEL TECH</span>
        </a>

        {/* Zone 2: Minimalist Single-Line Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 xl:gap-9">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.path ?? `/${item.hash}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavItem(item);
              }}
              className="text-xs uppercase tracking-[0.16em] text-[#A7A198] hover:text-[#F5F1E8] transition-colors duration-200 whitespace-nowrap shrink-0 relative py-1 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 hover:after:w-full after:bg-[#C6A15B] after:transition-all after:duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
            className="hidden sm:inline-flex items-center justify-center border border-[#C6A15B]/70 bg-transparent px-5 py-2 text-xs uppercase tracking-[0.14em] font-medium text-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#0B0B0B] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Start a Project
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex lg:hidden items-center justify-center border border-[#F5F1E8]/15 bg-[#171717] p-2.5 text-[#F5F1E8] hover:border-[#C6A15B] transition-colors min-h-[44px] min-w-[44px]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Minimal Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#F5F1E8]/[0.08] bg-[#171717]">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col px-6 py-5 gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.path ?? `/${item.hash}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavItem(item);
                }}
                className="py-3 text-xs uppercase tracking-[0.18em] text-[#A7A198] hover:text-[#F5F1E8] transition-colors min-h-[44px] flex items-center"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 mt-2 border-t border-[#F5F1E8]/[0.08]">
              <a
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#contact');
                }}
                className="flex w-full items-center justify-center bg-[#C6A15B] px-5 py-3 text-xs uppercase tracking-[0.16em] font-semibold text-[#0B0B0B] hover:bg-[#D8BC83] transition-colors min-h-[44px]"
              >
                Start a Project
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
