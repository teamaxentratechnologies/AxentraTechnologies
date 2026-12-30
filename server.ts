import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(express.json({ limit: '128kb' }));

// Baseline security headers for API and HTML responses
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

// Lightweight in-memory rate limiter (per IP, sliding window)
function createRateLimiter(maxRequests: number, windowMs: number) {
  const buckets = new Map<string, number[]>();

  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const recent = (buckets.get(ip) || []).filter((ts) => now - ts < windowMs);

    if (recent.length >= maxRequests) {
      res.setHeader('Retry-After', String(Math.ceil(windowMs / 1000)));
      return res.status(429).json({
        error: 'Too many requests. Please wait a few minutes before trying again.',
      });
    }

    recent.push(now);
    buckets.set(ip, recent);

    // Opportunistic cleanup to keep memory bounded
    if (buckets.size > 1000) {
      for (const [key, timestamps] of buckets.entries()) {
        if (timestamps.every((ts) => now - ts >= windowMs)) {
          buckets.delete(key);
        }
      }
    }

    return next();
  };
}

const contactRateLimit = createRateLimiter(5, 15 * 60 * 1000);
const aiReviewRateLimit = createRateLimiter(10, 15 * 60 * 1000);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^(?:\+91[\s-]?)?[6-9]\d{9}$|^\+[1-9]\d{6,14}$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function asCleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Dynamic sitemap matching current host
app.get('/sitemap.xml', (req, res) => {
  const protocol = req.protocol || 'https';
  const host = req.get('host') || 'localhost:3000';
  const baseUrl = (process.env.APP_URL || `${protocol}://${host}`).replace(/\/+$/, '');
  const routes = [
    { path: '/', priority: '1.0', freq: 'weekly' },
    { path: '/services', priority: '0.9', freq: 'weekly' },
    { path: '/products', priority: '0.9', freq: 'weekly' },
    { path: '/products/inventory-management-system', priority: '0.8', freq: 'monthly' },
    { path: '/products/retail-pos-and-billing-software', priority: '0.8', freq: 'monthly' },
    { path: '/products/wholesale-management-system', priority: '0.8', freq: 'monthly' },
    { path: '/products/restaurant-management-system', priority: '0.8', freq: 'monthly' },
    { path: '/products/pharmacy-management-system', priority: '0.8', freq: 'monthly' },
    { path: '/products/supermarket-management-system', priority: '0.8', freq: 'monthly' },
    { path: '/products/jewellery-shop-management-system', priority: '0.8', freq: 'monthly' },
    { path: '/products/crm-and-customer-management', priority: '0.8', freq: 'monthly' },
    { path: '/products/business-accounting-software', priority: '0.8', freq: 'monthly' },
    { path: '/products/ecommerce-management-system', priority: '0.8', freq: 'monthly' },
    { path: '/portfolio', priority: '0.9', freq: 'weekly' },
    { path: '/about', priority: '0.8', freq: 'monthly' },
    { path: '/contact', priority: '0.8', freq: 'monthly' },
    { path: '/internships', priority: '0.7', freq: 'weekly' },
    { path: '/internships/domains', priority: '0.6', freq: 'weekly' },
    { path: '/internships/certificates', priority: '0.5', freq: 'monthly' },
    { path: '/internships/how-it-works', priority: '0.5', freq: 'monthly' },
    { path: '/privacy', priority: '0.3', freq: 'yearly' },
    { path: '/terms', priority: '0.3', freq: 'yearly' },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${escapeHtml(baseUrl + r.path)}</loc>
    <changefreq>${r.freq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  res.type('application/xml').send(xml);
});

// Contact form endpoint (mirrors Vercel serverless /api/contact)
app.post('/api/contact', contactRateLimit, async (req, res) => {
  try {
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;

    // Honeypot check: return success silently to deter automated spam
    if (asCleanString(body.website, 200).length > 0) {
      return res.status(200).json({ ok: true });
    }

    const fullName = asCleanString(body.fullName, 120);
    const company = asCleanString(body.company, 160);
    const email = asCleanString(body.email, 160);
    const phone = asCleanString(body.phone, 40);
    const service = asCleanString(body.service, 120);
    const projectType = asCleanString(body.projectType, 80);
    const budget = asCleanString(body.budget, 80);
    const timeline = asCleanString(body.timeline, 80);
    const description = asCleanString(body.description, 5000);

    if (!fullName || fullName.length < 2) {
      return res.status(400).json({ error: 'Please provide your full name.' });
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (phone) {
      const normalized = phone.replace(/[\s\-()]/g, '');
      const cleanPhone =
        normalized.startsWith('0') && normalized.length === 11 ? normalized.slice(1) : normalized;
      if (!PHONE_REGEX.test(cleanPhone)) {
        return res.status(400).json({
          error: 'Please provide a valid Indian mobile number or international phone number.',
        });
      }
    }
    if (!service) {
      return res.status(400).json({ error: 'Please select the service you are looking for.' });
    }
    if (!description || description.length < 20) {
      return res.status(400).json({ error: 'Please share at least 20 characters describing your project.' });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;

    if (!resendApiKey || !toEmail || !fromEmail) {
      return res.status(501).json({
        code: 'NOT_CONFIGURED',
        error: 'Direct email delivery is not configured yet. Please send via your email client.',
      });
    }

    const html = `
      <div style="font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif; color: #1d1d1f; max-width: 640px;">
        <h2 style="margin-bottom: 16px;">New Project Inquiry — Axentra Technologies</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #6e6e73; width: 160px;">Full Name</td><td style="padding: 8px 0;"><strong>${escapeHtml(fullName)}</strong></td></tr>
          <tr><td style="padding: 8px 0; color: #6e6e73;">Email</td><td style="padding: 8px 0;">${escapeHtml(email)}</td></tr>
          ${company ? `<tr><td style="padding: 8px 0; color: #6e6e73;">Company</td><td style="padding: 8px 0;">${escapeHtml(company)}</td></tr>` : ''}
          ${phone ? `<tr><td style="padding: 8px 0; color: #6e6e73;">Phone</td><td style="padding: 8px 0;">${escapeHtml(phone)}</td></tr>` : ''}
          <tr><td style="padding: 8px 0; color: #6e6e73;">Service Required</td><td style="padding: 8px 0;">${escapeHtml(service)}</td></tr>
          ${projectType ? `<tr><td style="padding: 8px 0; color: #6e6e73;">Project Type</td><td style="padding: 8px 0;">${escapeHtml(projectType)}</td></tr>` : ''}
          ${budget ? `<tr><td style="padding: 8px 0; color: #6e6e73;">Estimated Budget (INR)</td><td style="padding: 8px 0;">${escapeHtml(budget)}</td></tr>` : ''}
          ${timeline ? `<tr><td style="padding: 8px 0; color: #6e6e73;">Timeline</td><td style="padding: 8px 0;">${escapeHtml(timeline)}</td></tr>` : ''}
        </table>
        <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e5e5e7;">
          <p style="color: #6e6e73; font-size: 13px; margin-bottom: 6px;">Project Description</p>
          <p style="white-space: pre-wrap; line-height: 1.6; font-size: 14px;">${escapeHtml(description)}</p>
        </div>
      </div>
    `;

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New Project Inquiry: ${service} — ${fullName}`,
        html,
      }),
    });

    if (!resendResponse.ok) {
      return res.status(502).json({
        error: 'Could not deliver message right now. Please try again or use direct email.',
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Error in /api/contact:', err);
    return res.status(500).json({ error: 'Failed to process contact inquiry.' });
  }
});

// AI Mentor Task Review Endpoint using Gemini 2.5 Flash
// Never masks AI outages with fake heuristic scores.
app.post('/api/ai-review-task', aiReviewRateLimit, async (req, res) => {
  try {
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const { taskTitle, taskDescription, requirements, submittedCode, notes } = body;

    if (typeof submittedCode !== 'string' || submittedCode.trim().length < 10) {
      return res.status(400).json({
        error: 'Submitted content is too short for AI evaluation (minimum 10 characters).',
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return res.status(503).json({
        code: 'AI_SERVICE_UNAVAILABLE',
        error:
          'Automated AI review is currently unavailable because the AI service is not configured on this server. Your submission was not evaluated.',
      });
    }

    const boundedCode = submittedCode.trim().slice(0, 15000);
    const boundedNotes = typeof notes === 'string' ? notes.trim().slice(0, 1500) : 'None provided';

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are a Senior Technical Mentor at Axentra Technologies.
Review this student submission for the following task:

Task Title: ${asCleanString(taskTitle, 200)}
Description: ${asCleanString(taskDescription, 1000)}
Requirements:
${Array.isArray(requirements) ? requirements.slice(0, 10).map((r) => `- ${asCleanString(r, 300)}`).join('\n') : asCleanString(requirements, 1000)}

Student Code/Submission:
\`\`\`
${boundedCode}
\`\`\`

Student Notes: ${boundedNotes}

Provide a structured assessment as JSON with the following schema:
{
  "score": number (0 to 100),
  "feedback": "2-3 sentences summarizing the overall quality and readiness",
  "strengths": ["bullet 1", "bullet 2"],
  "improvements": ["bullet 1", "bullet 2"],
  "passed": boolean (true if score >= 70)
}
Return ONLY raw valid JSON.`;

    const aiResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [prompt],
    });

    const text = aiResponse.text || '';
    const cleanJsonText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleanJsonText) as {
      score?: unknown;
      feedback?: unknown;
      strengths?: unknown;
      improvements?: unknown;
      passed?: unknown;
    };

    const score =
      typeof parsed.score === 'number' && Number.isFinite(parsed.score)
        ? Math.max(0, Math.min(100, Math.round(parsed.score)))
        : null;

    if (score === null || typeof parsed.feedback !== 'string') {
      return res.status(502).json({
        code: 'AI_INVALID_RESPONSE',
        error: 'The AI review service returned an incomplete response. Please try again later.',
      });
    }

    return res.json({
      score,
      feedback: parsed.feedback,
      strengths: Array.isArray(parsed.strengths) ? parsed.strengths.filter((s) => typeof s === 'string').slice(0, 6) : [],
      improvements: Array.isArray(parsed.improvements) ? parsed.improvements.filter((s) => typeof s === 'string').slice(0, 6) : [],
      passed: typeof parsed.passed === 'boolean' ? parsed.passed : score >= 70,
      evaluationSource: 'gemini',
    });
  } catch (err) {
    console.error('Error in /api/ai-review-task:', err);
    return res.status(502).json({
      code: 'AI_SERVICE_ERROR',
      error: 'Unable to reach the AI review service right now. Please try again later.',
    });
  }
});

// Return clean JSON 404 for unknown API routes (never fall through to SPA HTML)
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

// JSON error handler for malformed request bodies, oversized payloads, and unexpected errors
app.use(
  (
    err: { status?: number; type?: string } & Error,
    _req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    if (res.headersSent) {
      return next(err);
    }
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      return res.status(400).json({ error: 'Invalid JSON payload.' });
    }
    if (err.type === 'entity.too.large' || err.status === 413) {
      return res.status(413).json({ error: 'Request payload is too large.' });
    }
    console.error('Unhandled server error:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  }
);

// Vite middleware for development / Express static for production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(
      '/assets',
      express.static(path.join(distPath, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(
      express.static(distPath, {
        maxAge: 0,
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Axentra Technologies Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
