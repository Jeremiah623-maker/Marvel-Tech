/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServiceMarquee } from './components/ServiceMarquee';
import { FirstLookSection } from './components/FirstLookSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { ExpertiseAndAboutSection } from './components/ExpertiseAndAboutSection';
import { TrustAndProcessSection } from './components/TrustAndProcessSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FinalCtaAndContactSection, LuxuryFooter } from './components/ContactAndFooterSection';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { LegalPage } from './components/LegalPage';
import { FaqSection, GENERAL_FAQS } from './components/FaqSection';
import { NotFoundPage } from './components/NotFoundPage';
import { InsightsIndexPage, InsightArticlePage } from './components/InsightsPages';
import { PricingPage } from './components/PricingPage';
import { JosephMarvelPage } from './components/JeremiahMarvelPage';
import { NichePage, NicheSection } from './components/NichePage';
import { NICHE_PAGES } from './data/nichePagesData';
import { INSIGHT_BY_PATH } from './data/insightsData';
import { ROUTE_META, SERVICE_PAGES, type RoutePath } from './data/marvelTechData';
import { trackEvent, trackLeadClick } from './analytics';

function normalizePath(pathname: string): RoutePath | null {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned in ROUTE_META) {
    return cleaned as RoutePath;
  }
  return null;
}

function updateDocumentSeo(path: RoutePath) {
  const meta = ROUTE_META[path] || ROUTE_META['/'];
  document.title = meta.title;

  const setMetaContent = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[property="og:description"]', meta.description);
  setMetaContent('meta[name="twitter:title"]', meta.title);
  setMetaContent('meta[name="twitter:description"]', meta.description);

  const canonicalUrl = `https://marvel-tech-uk.vercel.app${path === '/' ? '/' : path}`;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);
}

export default function App({ initialPath }: { initialPath?: string } = {}) {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() => {
    const start =
      initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
    return normalizePath(start) ?? '/';
  });
  const [notFound, setNotFound] = useState<boolean>(() => {
    const start =
      initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
    return normalizePath(start) === null;
  });
  const [preselectedService, setPreselectedService] = useState<string>('Website Design & Development');

  const scrollToHashOrTop = useCallback((hash?: string) => {
    if (hash) {
      const targetId = hash.replace(/^#/, '');
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigate = useCallback(
    (path: RoutePath, hash?: string) => {
      const fullUrl = hash ? `${path === '/' ? '/' : path}${hash}` : path;
      if (window.location.pathname !== path || (hash && window.location.hash !== hash)) {
        window.history.pushState({}, '', fullUrl);
      }
      setCurrentPath(path);
      setNotFound(false);
      updateDocumentSeo(path);
      scrollToHashOrTop(hash);
    },
    [scrollToHashOrTop]
  );

  const handleSelectServiceForInquiry = useCallback(
    (serviceName: string) => {
      setPreselectedService(serviceName);
      handleNavigate('/', '#contact');
    },
    [handleNavigate]
  );

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a');
      if (a?.href) trackLeadClick(a.href, (a.textContent || '').trim().slice(0, 80));
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  useEffect(() => {
    if (notFound) trackEvent('page_not_found', { requested_path: window.location.pathname, referrer: document.referrer || undefined });
  }, [notFound]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'));
    const cio = new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) return; cio.unobserve(en.target);
      const el = en.target as HTMLElement, end = Number(el.dataset.count || 0), t0 = performance.now();
      const tick = (t: number) => { const k = Math.min(1, (t-t0)/1100); el.textContent = String(Math.round(end * (1-Math.pow(1-k,3)))); if (k<1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick); }), { threshold: .6 });
    counters.forEach(c => cio.observe(c));
    return () => { cio.disconnect(); };
  }, [currentPath, notFound]);

  const isFirstPageView = useRef(true);
  useEffect(() => {
    // GA4 sends the initial page_view via gtag config in index.html;
    // report subsequent SPA route changes only.
    if (isFirstPageView.current) {
      isFirstPageView.current = false;
    } else if (
      typeof window !== 'undefined' &&
      typeof (window as { gtag?: unknown }).gtag === 'function'
    ) {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', 'page_view', {
        page_path: currentPath,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  }, [currentPath]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('main section:not(#home), .premium-card'));
    els.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } }), { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => io.observe(el));
    const cards = Array.from(document.querySelectorAll<HTMLElement>('.premium-card'));
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let tiltRaf = 0; let pending: { el: HTMLElement; x: number; y: number } | null = null;
    const rects = new WeakMap<HTMLElement, DOMRect>();
    const onEnter = (e: PointerEvent) => { const el = e.currentTarget as HTMLElement; rects.set(el, el.getBoundingClientRect()); };
    const onMove = (e: PointerEvent) => { const el = e.currentTarget as HTMLElement; const r = rects.get(el); if (!r) return;
      pending = { el, x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
      if (!tiltRaf) tiltRaf = requestAnimationFrame(() => { tiltRaf = 0; if (!pending) return; const { el, x, y } = pending;
        el.style.setProperty('--px', `${x * 100}%`); el.style.setProperty('--py', `${y * 100}%`);
        el.style.setProperty('--ry', `${(x - .5) * 5}deg`); el.style.setProperty('--rx', `${(.5 - y) * 5}deg`); }); };
    const onLeave = (e: PointerEvent) => { rects.delete(e.currentTarget as HTMLElement); };
    if (fine) cards.forEach((c) => { c.addEventListener('pointerenter', onEnter, { passive: true }); c.addEventListener('pointermove', onMove, { passive: true }); c.addEventListener('pointerleave', onLeave, { passive: true }); });
    return () => { io.disconnect(); cancelAnimationFrame(tiltRaf); if (fine) cards.forEach((c) => { c.removeEventListener('pointerenter', onEnter); c.removeEventListener('pointermove', onMove); c.removeEventListener('pointerleave', onLeave); }); };
  }, [currentPath, notFound]);

  useEffect(() => {
    if (!notFound) {
      updateDocumentSeo(currentPath);
    }

    if (currentPath === '/' && window.location.hash) {
      scrollToHashOrTop(window.location.hash);
    }

    const onPopState = () => {
      const next = normalizePath(window.location.pathname);
      setCurrentPath(next ?? '/');
      setNotFound(next === null);
      if (next) {
        updateDocumentSeo(next);
      }
      if (next === '/' && window.location.hash) {
        scrollToHashOrTop(window.location.hash);
      } else {
        window.scrollTo({ top: 0 });
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [currentPath, notFound, scrollToHashOrTop]);

  const isServicePage = currentPath in SERVICE_PAGES;
  const insightArticle = INSIGHT_BY_PATH[currentPath];
  const isPricingPage = currentPath === '/pricing';
  const isJosephMarvelPage = currentPath === '/joseph-marvel';
  const isNichePage = currentPath in NICHE_PAGES;
  const isInsightsIndex = currentPath === '/insights';
  const isPrivacyPage = currentPath === '/privacy-policy';
  const isTermsPage = currentPath === '/terms-of-service';

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F5F1E8] flex flex-col">
      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />

      <div className="flex-1">
        {notFound ? (
          <NotFoundPage onNavigate={handleNavigate} />
        ) : isServicePage ? (
          <ServiceDetailPage
            path={currentPath}
            onNavigate={handleNavigate}
            onStartProjectForService={handleSelectServiceForInquiry}
          />
        ) : isNichePage ? (
          <NichePage
            path={currentPath}
            onNavigate={handleNavigate}
            onSelectServiceForInquiry={handleSelectServiceForInquiry}
          />
        ) : isPricingPage ? (
          <PricingPage
            onNavigate={handleNavigate}
            onSelectServiceForInquiry={handleSelectServiceForInquiry}
          />
        ) : isJosephMarvelPage ? (
          <JosephMarvelPage onNavigate={handleNavigate} />
        ) : isInsightsIndex ? (
          <InsightsIndexPage onNavigate={handleNavigate} />
        ) : insightArticle ? (
          <InsightArticlePage article={insightArticle} onNavigate={handleNavigate} />
        ) : isPrivacyPage ? (
          <LegalPage type="privacy" onNavigate={handleNavigate} />
        ) : isTermsPage ? (
          <LegalPage type="terms" onNavigate={handleNavigate} />
        ) : (
          <main>
            <HeroSection onNavigate={handleNavigate} />
            <ServiceMarquee />
            <FirstLookSection onNavigate={handleNavigate} />
            <SelectedWorkSection onSelectServiceForInquiry={handleSelectServiceForInquiry} />
            <ExpertiseAndAboutSection onNavigate={handleNavigate} />
            <TrustAndProcessSection />
            <NicheSection onNavigate={handleNavigate} />
            <ReviewsSection />
            <FaqSection items={GENERAL_FAQS} onNavigate={handleNavigate} showBreakdownCta />
            <FinalCtaAndContactSection
              preselectedService={preselectedService}
              onNavigate={handleNavigate}
            />
          </main>
        )}
      </div>

      <LuxuryFooter onNavigate={handleNavigate} />

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-[#C6A15B]/40 bg-[#0B0B0B]/95 backdrop-blur lg:hidden">
        <a
          href="/#contact"
          onClick={(e) => { e.preventDefault(); handleNavigate('/', '#contact'); }}
          className="flex min-h-[52px] items-center justify-center bg-[#C6A15B] px-3 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B0B0B]"
        >
          Free Breakdown
        </a>
        <a
          href="https://wa.me/447853788307"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[52px] items-center justify-center px-3 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5F1E8]"
        >
          WhatsApp
        </a>
      </div>
      <div aria-hidden="true" className="h-[52px] lg:hidden" />
    </div>
  );
}
