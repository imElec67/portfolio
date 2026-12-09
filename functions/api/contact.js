/**
 * Cloudflare Pages Function — POST /api/contact
 *
 * 1. Validates the form fields
 * 2. Verifies the Cloudflare Turnstile token (captcha)
 * 3. Sends the message by email through Resend
 *
 * Environment variables (Cloudflare Pages > Settings > Variables and Secrets):
 *   TURNSTILE_SECRET_KEY  (secret)   Turnstile secret key
 *   RESEND_API_KEY        (secret)   Resend API key
 *   CONTACT_TO                       address that receives the messages
 *   CONTACT_FROM          (optional) sender, defaults to "Portfolio <onboarding@resend.dev>"
 */

const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  })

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

export async function onRequestPost({ request, env }) {
  if (!env.TURNSTILE_SECRET_KEY || !env.RESEND_API_KEY || !env.CONTACT_TO) {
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

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>',
      to: [env.CONTACT_TO],
      reply_to: [email],
      subject: `[Portfolio] ${subject}`,
      text: `New message from the portfolio contact form\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}\n`
    })
  })

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text())
    return json({ ok: false, error: 'The message could not be sent. Please email me directly.' }, 502)
  }

  return json({ ok: true })
}
