/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { ExpertiseAndAboutSection } from './components/ExpertiseAndAboutSection';
import { TrustAndProcessSection } from './components/TrustAndProcessSection';
import { FinalCtaAndContactSection, LuxuryFooter } from './components/ContactAndFooterSection';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { LegalPage } from './components/LegalPage';
import { ROUTE_META, SERVICE_PAGES, type RoutePath } from './data/marvelTechData';

function normalizePath(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned in ROUTE_META) {
    return cleaned as RoutePath;
  }
  return '/';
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

  const canonicalUrl = `${window.location.origin}${path === '/' ? '/' : path}`;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname)
  );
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
    updateDocumentSeo(currentPath);

    if (currentPath === '/' && window.location.hash) {
      scrollToHashOrTop(window.location.hash);
    }

    const onPopState = () => {
      const next = normalizePath(window.location.pathname);
      setCurrentPath(next);
      updateDocumentSeo(next);
      if (next === '/' && window.location.hash) {
        scrollToHashOrTop(window.location.hash);
      } else {
        window.scrollTo({ top: 0 });
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [currentPath, scrollToHashOrTop]);

  const isServicePage = currentPath in SERVICE_PAGES;
  const isPrivacyPage = currentPath === '/privacy-policy';
  const isTermsPage = currentPath === '/terms-of-service';

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F5F1E8] flex flex-col">
      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />

      <div className="flex-1">
        {isServicePage ? (
          <ServiceDetailPage
            path={currentPath}
            onNavigate={handleNavigate}
            onStartProjectForService={handleSelectServiceForInquiry}
          />
        ) : isPrivacyPage ? (
          <LegalPage type="privacy" onNavigate={handleNavigate} />
        ) : isTermsPage ? (
          <LegalPage type="terms" onNavigate={handleNavigate} />
        ) : (
          <main>
            <HeroSection onNavigate={handleNavigate} />
            <SelectedWorkSection onSelectServiceForInquiry={handleSelectServiceForInquiry} />
            <ExpertiseAndAboutSection onNavigate={handleNavigate} />
            <TrustAndProcessSection />
            <FinalCtaAndContactSection
              preselectedService={preselectedService}
              onNavigate={handleNavigate}
            />
          </main>
        )}
      </div>

      <LuxuryFooter onNavigate={handleNavigate} />
    </div>
  );
}
