// Vercel serverless function: POST /api/inquiries
// Converted from the Express handler in server.ts so the contact form
// works on Vercel (where the Express server does not run).
//
// Delivery: set INQUIRY_WEBHOOK_URL in Vercel Project Settings ->
// Environment Variables to an https endpoint that accepts a JSON POST
// (e.g. Make, Zapier, or a Google Sheets webhook). Every inquiry is
// also written to the Vercel function logs as a backup record.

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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isPrivateOrLocalHostname(hostname) {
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

async function notifyWebhookIfConfigured(record) {
  const rawWebhook = process.env.INQUIRY_WEBHOOK_URL?.trim();
  if (!rawWebhook) {
    return false;
  }
  try {
    const parsedUrl = new URL(rawWebhook);
    if (parsedUrl.protocol !== 'https:' || isPrivateOrLocalHostname(parsedUrl.hostname)) {
      return false;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const response = await fetch(parsedUrl.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
      signal: controller.signal,
    });
    clearTimeout(timer);
    return response.ok;
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = undefined;
    }
  }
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

  const record = {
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

  // Backup record in Vercel function logs (disk storage does not persist
  // on Vercel, unlike the Express server's data/inquiries.json).
  console.log('MARVEL_TECH_INQUIRY', JSON.stringify(record));

  const delivered = await notifyWebhookIfConfigured(record);
  if (!delivered && !process.env.INQUIRY_WEBHOOK_URL) {
    console.warn(
      'INQUIRY_WEBHOOK_URL is not set: inquiry was logged but not delivered anywhere. ' +
        'Set it in Vercel Project Settings -> Environment Variables.'
    );
  }

  res.status(201).json({
    ok: true,
    referenceId: record.referenceId,
    submittedAt: record.submittedAt,
    message: 'Your inquiry has been received. Expect a personal reply within one business day.',
  });
}
