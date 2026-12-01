const medium = new Set(['instagram','google_maps','google_search','google_referral','facebook','yelp'])
const key = 'solcrest.website-source.v1'
const knownHost = (host, domain) => host === domain || host.endsWith('.' + domain)

export function detectSource(href, referrer = '') {
  try {
    const p = new URL(href).searchParams
    const source = p.get('utm_source')?.trim().toLowerCase()
    const campaign = p.get('utm_campaign')?.trim().toLowerCase()
    if (source === 'instagram') return 'instagram'
    if (source === 'facebook') return 'facebook'
    if (source === 'yelp') return 'yelp'
    if (source === 'google' && campaign === 'gbp_profile') return 'google_maps'
    if (p.has('utm_source') || p.has('gclid') || p.has('gbraid') || p.has('wbraid')) return ''
    const r = new URL(referrer), host = r.hostname.toLowerCase()
    if (knownHost(host,'instagram.com')) return 'instagram'
    if (knownHost(host,'facebook.com') || host === 'fb.com' || host === 'fb.me') return 'facebook'
    if (knownHost(host,'yelp.com')) return 'yelp'
    if (host === 'maps.google.com' || (knownHost(host,'google.com') && /^\/maps(?:\/|$)/.test(r.pathname))) return 'google_maps'
    if (knownHost(host,'google.com') && /^\/search(?:\/|$)/.test(r.pathname)) return 'google_search'
    if (knownHost(host,'google.com')) return 'google_referral'
  } catch {}
  return ''
}

export function captureSource(win) {
  let previous = ''
  try { previous = win.sessionStorage.getItem(key) || '' } catch {}
  if (medium.has(previous)) return previous
  const current = detectSource(win.location.href, win.document.referrer)
  if (current) try { win.sessionStorage.setItem(key, current) } catch {}
  return current
}

export function leadAttribution(method, win = window) {
  const source = captureSource(win)
  return { website_contact_method: method === 'chat_widget' ? 'chat_widget' : 'estimate_form', ...(source ? { website_acquisition: source } : {}) }
}

if (typeof window !== 'undefined') captureSource(window)
