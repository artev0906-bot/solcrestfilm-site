/**
 * Vercel Serverless Function — Contact form proxy
 * POST /api/contact → forwards to n8n webhook
 * Handles both application/json and multipart/form-data (with file uploads)
 */

// Disable Vercel's automatic body parsing so we can forward raw multipart data
export const config = { api: { bodyParser: false } }

const N8N_WEBHOOK = 'https://artev0906.app.n8n.cloud/webhook/solcrest-website-lead'
const ALLOWED_ORIGIN = 'https://solcrestfilm.com'

function sendBrowserResult(res, status, title, message, goBack = false) {
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Robots-Tag', 'noindex')
  const back = goBack ? '<p>Use your browser’s Back button to return to your form.</p>' : ''
  return res.status(status).send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | Solcrest Film Co</title></head><body><main><h1>${title}</h1><p>${message}</p>${back}<p><a href="/">Return to Solcrest Film Co</a></p></main></body></html>`)
}

export default async function handler(req, res) {
  // CORS — only allow our own domain
  const origin = req.headers.origin || ''
  if (origin === ALLOWED_ORIGIN || process.env.NODE_ENV === 'development') {
    res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN)
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const nativeForm = /(?:^|,)\s*text\/html(?:[;,]|$)/i.test(req.headers.accept || '')

  try {
    const contentType = req.headers['content-type'] || ''

    // Collect raw body chunks
    const chunks = []
    for await (const chunk of req) chunks.push(chunk)
    const rawBody = Buffer.concat(chunks)

    if (nativeForm) {
      let fields
      try {
        fields = await new Response(rawBody, { headers: { 'Content-Type': contentType } }).formData()
      } catch {
        return sendBrowserResult(res, 400, 'Check your form', 'We could not read your form. Please try again.', true)
      }
      const value = (key) => typeof fields.get(key) === 'string' ? fields.get(key).trim() : ''
      if (!value('Name') || (!value('Phone') && !value('Email'))) {
        return sendBrowserResult(res, 400, 'Check your contact details', 'Please enter your name and either your phone number or your email.', true)
      }
    }

    const n8nRes = await fetch(N8N_WEBHOOK, {
      method: 'POST',
      headers: { 'content-type': contentType },
      body: rawBody,
    })

    if (!n8nRes.ok) {
      throw new Error(`n8n responded with ${n8nRes.status}`)
    }

    if (nativeForm) return sendBrowserResult(res, 200, 'Thank you', 'We received your request and will get back to you soon.')
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Contact proxy error:', err)
    if (nativeForm) return sendBrowserResult(res, 502, 'Your request could not be sent', 'Please try again, or call or text (213) 214-3212.', true)
    return res.status(500).json({ error: 'Failed to forward submission' })
  }
}
