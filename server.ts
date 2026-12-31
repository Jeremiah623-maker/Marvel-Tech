import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

app.set('trust proxy', 1);
app.use(express.json({ limit: '64kb' }));

const ALLOWED_SERVICES = new Set([
  'Website Design & Development',
  'Shopify Store Design & Development',
  'SEO & Organic Growth',
  'AI Video Ads & Social Media Reels',
  'Website Speed Optimization',
  'Multi-Service Digital Partnership',
]);

const ALLOWED_BUDGETS = new Set([
  'Under $1,000',
  '$1,000 – $2,500',
  '$2,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
  'To Be Discussed',
]);

interface InquiryRecord {
  referenceId: string;
  fullName: string;
  email: string;
  businessName: string;
  websiteUrl: string;
  service: string;
  budget: string;
  details: string;
  submittedAt: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isPrivateOrLocalHostname(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host === '0.0.0.0' ||
    host === '169.254.169.254' ||
    host.endsWith('.local')
  ) {
    return true;
  }
  if (/^10\./.test(host) || /^192\.168\./.test(host) || /^127\./.test(host)) {
    return true;
  }
  const match172 = /^172\.(\d+)\./.exec(host);
  if (match172) {
    const secondOctet = Number(match172[1]);
    if (secondOctet >= 16 && secondOctet <= 31) {
      return true;
    }
  }
  return false;
}

function getBaseUrl(req: Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && /^https?:\/\//i.test(configured) && !configured.includes('MY_APP_URL')) {
    return configured.replace(/\/+$/, '');
  }
  const protocol = req.protocol === 'https' || req.get('x-forwarded-proto') === 'https' ? 'https' : 'http';
  const host = req.get('x-forwarded-host') || req.get('host') || `localhost:${PORT}`;
  return `${protocol}://${host}`;
}

async function persistInquiry(record: InquiryRecord): Promise<void> {
  const dataDir = path.resolve(process.cwd(), 'data');
  await fs.promises.mkdir(dataDir, { recursive: true });
  const targetFile = path.resolve(dataDir, 'inquiries.json');

  if (!targetFile.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid storage path');
  }

  let existing: InquiryRecord[] = [];
  try {
    const raw = await fs.promises.readFile(targetFile, 'utf-8');
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed as InquiryRecord[];
    }
  } catch {
    existing = [];
  }

  const nextRecords = [...existing.slice(-199), record];
  await fs.promises.writeFile(targetFile, JSON.stringify(nextRecords, null, 2), 'utf-8');
}

async function notifyWebhookIfConfigured(record: InquiryRecord): Promise<void> {
  const rawWebhook = process.env.INQUIRY_WEBHOOK_URL?.trim();
  if (!rawWebhook) {
    return;
  }
  try {
    const parsedUrl = new URL(rawWebhook);
    if (parsedUrl.protocol !== 'https:' || isPrivateOrLocalHostname(parsedUrl.hostname)) {
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    await fetch(parsedUrl.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
      signal: controller.signal,
    });
    clearTimeout(timer);
  } catch {
    // Do not fail inquiry submission if optional webhook delivery encounters a network issue
  }
}

app.post('/api/inquiries', async (req: Request, res: Response) => {
  const body = req.body as Record<string, unknown> | undefined;
  if (!body || typeof body !== 'object') {
    res.status(400).json({ ok: false, error: 'Invalid request payload.' });
    return;
  }

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const businessName = typeof body.businessName === 'string' ? body.businessName.trim() : '';
  const rawWebsiteUrl = typeof body.websiteUrl === 'string' ? body.websiteUrl.trim() : '';
  const service = typeof body.service === 'string' ? body.service.trim() : '';
  const budget = typeof body.budget === 'string' ? body.budget.trim() : '';
  const details = typeof body.details === 'string' ? body.details.trim() : '';

  if (fullName.length < 2 || fullName.length > 100) {
    res.status(400).json({ ok: false, error: 'Please enter your full name (2 to 100 characters).' });
    return;
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
    return;
  }
  if (businessName.length < 2 || businessName.length > 120) {
    res.status(400).json({ ok: false, error: 'Please enter your business or brand name.' });
    return;
  }

  let normalizedWebsiteUrl = '';
  if (rawWebsiteUrl.length > 0) {
    if (rawWebsiteUrl.length > 300) {
      res.status(400).json({ ok: false, error: 'Website URL is too long.' });
      return;
    }
    const candidate = /^https?:\/\//i.test(rawWebsiteUrl) ? rawWebsiteUrl : `https://${rawWebsiteUrl}`;
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        res.status(400).json({ ok: false, error: 'Website URL must use http or https.' });
        return;
      }
      normalizedWebsiteUrl = parsed.toString();
    } catch {
      res.status(400).json({ ok: false, error: 'Please enter a valid website URL or leave the field blank.' });
      return;
    }
  }

  if (!ALLOWED_SERVICES.has(service)) {
    res.status(400).json({ ok: false, error: 'Please select a valid service category.' });
    return;
  }
  if (!ALLOWED_BUDGETS.has(budget)) {
    res.status(400).json({ ok: false, error: 'Please select an estimated project budget.' });
    return;
  }
  if (details.length < 10 || details.length > 2500) {
    res.status(400).json({
      ok: false,
      error: 'Please share brief project details (at least 10 characters).',
    });
    return;
  }

  const record: InquiryRecord = {
    referenceId: `MT-${Date.now().toString(36).toUpperCase()}`,
    fullName,
    email,
    businessName,
    websiteUrl: normalizedWebsiteUrl,
    service,
    budget,
    details,
    submittedAt: new Date().toISOString(),
  };

  try {
    await persistInquiry(record);
    void notifyWebhookIfConfigured(record);
    res.status(201).json({
      ok: true,
      referenceId: record.referenceId,
      submittedAt: record.submittedAt,
      message: 'Your inquiry has been received. Expect a personal reply within one business day.',
    });
  } catch {
    res.status(500).json({
      ok: false,
      error: 'We could not record your inquiry right now. Please email josephmarvel73@gmail.com directly.',
    });
  }
});

app.get('/jeremiah-marvel', (_req: Request, res: Response) => {
  res.redirect(308, '/joseph-marvel');
});

app.get('/robots.txt', (req: Request, res: Response) => {
  const baseUrl = getBaseUrl(req);
  res.type('text/plain');
  res.send(`User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
});

app.get('/sitemap.xml', (req: Request, res: Response) => {
  const baseUrl = getBaseUrl(req);
  const routes = [
    '/',
    '/services/website-design-development',
    '/services/shopify-store-development',
    '/services/seo-organic-growth',
    '/services/ai-video-ads-reels',
    '/services/website-speed-optimization',
    '/services/marvel-response-system',
    '/pricing',
    '/joseph-marvel',
    '/seo-for-construction-companies',
    '/seo-for-authors-and-coaches',
    '/ai-video-ads-for-shopify-stores',
    '/insights',
    '/insights/why-builders-dont-show-up-on-google',
    '/insights/google-business-profile-for-builders-checklist',
    '/insights/how-much-does-seo-cost-small-construction-business',
    '/insights/why-authors-books-dont-show-up-on-google',
    '/insights/seo-for-life-coaches-get-found-in-your-city',
    '/insights/ai-video-ads-for-shopify-stores-product-videos-that-sell',
    '/privacy-policy',
    '/terms-of-service',
  ];
  const lastMod = new Date().toISOString().split('T')[0];
  const urlsXml = routes
    .map(
      (route) => `  <url>
    <loc>${baseUrl}${route}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '/' ? '1.0' : (route.startsWith('/services/') || route.startsWith('/seo-for-') || route.startsWith('/ai-video-ads-')) ? '0.9' : route === '/joseph-marvel' ? '0.8' : route.startsWith('/insights') ? '0.7' : '0.4'}</priority>
  </url>`
    )
    .join('\n');

  res.type('application/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`);
});

async function startServer(): Promise<void> {
  if (IS_PROD) {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { maxAge: '7d' }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MARVEL TECH server listening on http://localhost:${PORT}`);
  });
}

void startServer();
