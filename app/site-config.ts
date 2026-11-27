// ══════════════════════════════════════════════════════════════════════════
//  SITE SETTINGS: ONE PLACE, USED EVERYWHERE
//
//  SITE_URL is used for link previews (WhatsApp, X, LinkedIn), the sitemap and
//  robots.txt. Keep it on the vercel.app address until the domain is bought.
//  When dawnova.app is bought and pointed at Vercel, change it to
//  'https://dawnova.app', then redeploy.
//
//  Anything left as '' is hidden on the site, so a dead link or a mailbox that
//  doesn't exist yet can never go live by accident.
// ══════════════════════════════════════════════════════════════════════════

export const SITE_URL = 'https://dawnova-website.vercel.app'

export const SETTINGS = {
  // WhatsApp number in international format, digits only (no +, no spaces).
  whatsappNumber: '2349158525876',

  // Email shows only once a real mailbox exists on a domain we own.
  // Leave '' until then; visitors are offered WhatsApp instead.
  contactEmail: '',

  socials: {
    x: 'https://x.com/dawnovatech',
    instagram: 'https://instagram.com/dawnovatech',
    linkedin: '',
  },

  // The waitlist counter appears once this many people have joined.
  showCounterAfter: 25,
}

export const whatsappLink = (text?: string) =>
  `https://wa.me/${SETTINGS.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`
