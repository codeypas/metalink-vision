// Legal pages: same text as metalink.vision (copied word for word, 17-18 November 2026 versions).
// The full text of each page lives in ./<slug>.json and is loaded only when that page opens.
// To update a policy, edit its JSON file (section `html` is plain HTML: p, ul, li, h3, table, dl, a, mark).
export const legalPages = [
  {
    "slug": "privacy",
    "path": "/privacy",
    "label": "Privacy Policy",
    "title": "Privacy Policy",
    "summary": "How we collect, use and protect personal information.",
    "seo": {
      "title": "Privacy Policy — MetaLink Vision",
      "description": "Privacy Policy for MetaLink Vision Limited. The notice below is the client wording, followed by additional rights for people outside the United Kingdom."
    }
  },
  {
    "slug": "cookies",
    "path": "/cookies",
    "label": "Cookie Policy",
    "title": "Cookie Policy",
    "summary": "What cookies we use and how to manage them.",
    "seo": {
      "title": "Cookie Policy — MetaLink Vision",
      "description": "Cookie Policy for MetaLink Vision. The notice below is the client wording. A separate section then lists only the cookies this marketing site actually sets."
    }
  },
  {
    "slug": "terms",
    "path": "/terms",
    "label": "Terms of Service",
    "title": "Terms of Service",
    "summary": "The terms for using our website and services.",
    "seo": {
      "title": "Terms of Service — MetaLink Vision",
      "description": "Terms of Service for MetaLink Vision Limited, in the wording provided by the client."
    }
  },
  {
    "slug": "acceptable-use",
    "path": "/acceptable-use",
    "label": "Acceptable Use",
    "title": "Acceptable Use",
    "summary": "What you may and may not do with the platform.",
    "seo": {
      "title": "Acceptable Use — MetaLink Vision",
      "description": "Acceptable use rules from section 5 of the Terms of Service, in the client wording, followed by an additional note on outreach outside the United Kingdom."
    }
  },
  {
    "slug": "dpa",
    "path": "/dpa",
    "label": "Data Processing Agreement",
    "title": "Data Processing Agreement",
    "summary": "How we process personal data on your behalf.",
    "seo": {
      "title": "Data Processing Agreement — MetaLink Vision",
      "description": "Data Processing Agreement for MetaLink Vision Limited, in the wording provided by the client, including the processing schedules."
    }
  },
  {
    "slug": "security",
    "path": "/security",
    "label": "Security",
    "title": "Security Policy",
    "summary": "How we protect our platform and your data.",
    "seo": {
      "title": "Security Policy — MetaLink Vision",
      "description": "Security Policy for MetaLink Vision Limited, in the wording provided by the client."
    }
  },
  {
    "slug": "data-protection",
    "path": "/legal/data-protection",
    "label": "Data protection",
    "title": "Data Protection & GDPR Compliance",
    "summary": "Our approach to UK GDPR and data protection.",
    "seo": {
      "title": "Data Protection & GDPR Compliance — MetaLink Vision",
      "description": "Data protection and GDPR wording provided by the client, followed by additional notes for India, the United States, Canada, Australia and Brazil."
    }
  },
  {
    "slug": "integrations",
    "path": "/legal/integrations",
    "label": "Integrations and sub-processors",
    "title": "Third-Party Services & Integrations Policy",
    "summary": "Third-party services, integrations and sub-processors.",
    "seo": {
      "title": "Third-Party Services & Integrations Policy — MetaLink Vision",
      "description": "Third-Party Services & Integrations Policy in the wording provided by the client. Listing a service here does not mean that integration is currently available."
    }
  }
]

// Loads one policy's full text on demand (keeps it out of the main bundle).
const files = import.meta.glob('./*.json')
export const loadLegal = (slug) => files[`./${slug}.json`]().then((m) => m.default)
