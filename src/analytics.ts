type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  const gtag = (window as GtagWindow).gtag;
  if (typeof gtag !== 'function') return;
  gtag('event', name, {
    page_path: window.location.pathname,
    page_location: window.location.href,
    ...params,
  });
}

/** Lead actions to mark as GA4 key events: generate_lead, whatsapp_click, phone_click, email_click. */
export function trackLeadClick(href: string, linkText: string) {
  const lower = href.toLowerCase();
  if (lower.includes('wa.me/') || lower.includes('api.whatsapp.com')) {
    trackEvent('whatsapp_click', { link_url: href, link_text: linkText, lead_channel: 'whatsapp' });
  } else if (lower.startsWith('tel:')) {
    trackEvent('phone_click', { link_url: href, link_text: linkText, lead_channel: 'phone' });
  } else if (lower.startsWith('mailto:')) {
    trackEvent('email_click', { link_url: href, link_text: linkText, lead_channel: 'email' });
  }
}
