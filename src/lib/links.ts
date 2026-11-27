/** Liens du pied de page. Les pages legales sont publiees sur le site Ridatic (ridatic.com/powergrid, mentions legales et cookies communs). */
export const COMPANY = { name: 'RIDATIC', site: 'https://ridatic.com' }

const SITE = 'https://ridatic.com'
const LEGAL_BASE = `${SITE}/powergrid`

export const footerLinks = [
  { key: 'help', href: `${LEGAL_BASE}/aide` },
  { key: 'privacy', href: `${LEGAL_BASE}/confidentialite` },
  { key: 'data', href: `${LEGAL_BASE}/confidentialite#droits` },
  { key: 'terms', href: `${LEGAL_BASE}/conditions` },
  { key: 'legal', href: `${SITE}/mentions-legales` },
  { key: 'cookies', href: `${SITE}/cookies` },
] as const
