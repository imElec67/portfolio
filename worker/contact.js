/**
 * POST /api/contact — contact form handler, called from worker/index.js
 *
 * 1. Validates the form fields
 * 2. Verifies the Cloudflare Turnstile token (captcha)
 * 3. Sends the message by email through Cloudflare Email Service (REST API)
 *
 * Environment variables (Workers & Pages > portfolio > Settings > Variables and Secrets):
 *   TURNSTILE_SECRET_KEY   (secret)  Turnstile secret key
 *   CF_EMAIL_API_TOKEN     (secret)  Cloudflare API token allowed to send emails
 *   CF_ACCOUNT_ID                    Cloudflare account ID
 *   CONTACT_TO                       address that receives the messages (a verified destination address:
 *                                    sending to it is free on every Cloudflare plan)
 *   CONTACT_FROM                     sender on a domain onboarded in Email Service, e.g. contact@your-domain
 */

const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  })

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const clean = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '')

async function verifyTurnstile(token, secret, ip) {
  const form = new FormData()
  form.append('secret', secret)
  form.append('response', token)
  if (ip) form.append('remoteip', ip)

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: form
  })
  const result = await res.json()
  return result.success === true
}

export async function handleContact(request, env) {
  const configured = ['TURNSTILE_SECRET_KEY', 'CF_EMAIL_API_TOKEN', 'CF_ACCOUNT_ID', 'CONTACT_TO', 'CONTACT_FROM']
  if (configured.some((key) => !env[key])) {
    return json({ ok: false, error: 'The contact form is not configured yet.' }, 503)
  }

  let body
  try {
    body = await request.json()
  } catch {
    return json({ ok: false, error: 'Invalid request.' }, 400)
  }

  // Honeypot: real visitors never fill this hidden field. Pretend it worked.
  if (body.website) return json({ ok: true })

  const name = clean(body.name, LIMITS.name)
  const email = clean(body.email, LIMITS.email)
  const subject = clean(body.subject, LIMITS.subject).replace(/[\r\n]+/g, ' ')
  const message = clean(body.message, LIMITS.message)
  const token = clean(body.token, 2048)

  if (!name || !subject || !message || !EMAIL_RE.test(email)) {
    return json({ ok: false, error: 'Please fill in every field with a valid email address.' }, 400)
  }
  if (!token) {
    return json({ ok: false, error: 'Please complete the captcha.' }, 400)
  }

  const human = await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, request.headers.get('CF-Connecting-IP'))
  if (!human) {
    return json({ ok: false, error: 'Captcha verification failed, please try again.' }, 403)
  }

  const text = `New message from the portfolio contact form\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}\n`
  const html =
    `<p>New message from the portfolio contact form</p>` +
    `<p><strong>Name:</strong> ${escapeHtml(name)}<br><strong>Email:</strong> ${escapeHtml(email)}<br>` +
    `<strong>Subject:</strong> ${escapeHtml(subject)}</p>` +
    `<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`

  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/email/sending/send`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.CF_EMAIL_API_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      to: env.CONTACT_TO,
      from: { address: env.CONTACT_FROM, name: 'Portfolio' },
      reply_to: email,
      subject: `[Portfolio] ${subject}`,
      text,
      html
    })
  })

  const result = await res.json().catch(() => null)
  if (!res.ok || !result?.success) {
    console.error('Cloudflare Email Service error', res.status, JSON.stringify(result?.errors ?? result))
    return json({ ok: false, error: 'The message could not be sent. Please email me directly.' }, 502)
  }

  return json({ ok: true })
}
