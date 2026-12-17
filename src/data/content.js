// All copy below mirrors the current https://metalink.vision home page.
// Edit text here; components only handle layout and animation.
import {
  Magnet, Zap, MessagesSquare, ChartNoAxesCombined, BrainCircuit, Megaphone, Infinity as InfinityIcon,
  Building2, Briefcase, Rocket, Cpu, GraduationCap, Stethoscope, Factory,
  Target, TrendingUp,
  Clock, Gauge, Repeat, Smile, CircleCheck, Lightbulb,
} from 'lucide-vue-next'

// Product walkthrough (served from public/videos). Loads only when the visitor presses play.
export const DEMO_VIDEO_URL = '/videos/metalink-demo.mp4'
export const DEMO_VIDEO_POSTER = '/images/demo-poster.jpg'
export const DEMO_VIDEO_LENGTH = '6:45'

// `menu` turns a nav item into a dropdown (see Navbar.vue).
// `match` lists the pages that light the item up as "current".
export const nav = [
  { label: 'Home', href: '/', match: ['/'] },
  { label: 'Features', href: '/features', menu: 'features', match: ['/features', '/ai-sales', '/ai-sales-intelligence', '/marketing-ai'] },
  { label: 'Solutions', href: '/solutions', match: ['/solutions'] },
  { label: 'Pricing', href: '/pricing', match: ['/pricing'] },
  { label: 'Insights', href: 'https://metalink.blog/insight' },
  { label: 'About', href: '/about', match: ['/about'] },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  badge: 'AI-Powered CRM, Sales & Marketing Automation',
  titleLine1: 'Capture Every Lead.',
  titleStart: 'Grow Your',
  titleHighlight: 'Revenue.',
  description: 'Capture leads, let AI qualify them, and follow up on every channel, all from one platform.',
  proof: 'Websites, ads, WhatsApp, email, SMS and calls in one place',
}

// Hero diagram: the six Features-menu items (featureMenu in pages.js) around the MetaLink hub.
// Only the hub ticker lives here; the cards come straight from the menu so they always match.
export const heroFlow = {
  // Rotates under the hub: the platform's AI features at work.
  tasks: [
    'Scoring a lead: HOT',
    'Assigning it to the right rep',
    'Reading customer sentiment',
    'Detecting a price objection',
    'Predicting win probability',
    'Suggesting the next-best action',
    'Forecasting this month’s revenue',
  ],
}

export const trusted = {
  title: 'Grow your business with less manual work',
  text: 'Leads, conversations, sales and revenue in one place, so nothing slips between tools.',
  points: [
    'Your team works faster, with less repetitive admin',
    'See exactly where every deal stands',
    'CRM, automation, messaging, reports and AI together',
  ],
  before: ['Spreadsheets', 'Separate inbox', 'Email tool', 'WhatsApp on staff phones', 'Reporting sheets'],
  pillars: [
    { icon: Magnet, title: 'Find leads' },
    { icon: MessagesSquare, title: 'Talk to customers' },
    { icon: ChartNoAxesCombined, title: 'Understand sales' },
    { icon: TrendingUp, title: 'Track revenue' },
  ],
}

export const features = [
  { icon: Magnet, title: 'AI Lead Management', text: 'Capture, score and prioritise leads from every channel.' },
  { icon: Zap, title: 'Smart Sales Automation', text: 'Assignments, follow-ups and reminders on autopilot.' },
  { icon: MessagesSquare, title: 'Omnichannel Inbox', text: 'WhatsApp, email, SMS, calls and chat in one place.' },
  { icon: ChartNoAxesCombined, title: 'Live Business Intelligence', text: 'Real-time dashboards for sales, marketing and revenue.' },
  { icon: BrainCircuit, title: 'AI Sales Intelligence', text: 'Sentiment, objections and win predictions from every chat.' },
  { icon: Megaphone, title: 'Marketing Automation', text: 'Campaigns and nurture journeys that run themselves.' },
  { icon: InfinityIcon, title: 'Complete Revenue Management', text: 'One view from first lead to closed revenue.' },
]


export const steps = [
  { title: 'Capture', text: 'Leads from websites, ads, social, WhatsApp and events.' },
  { title: 'Qualify with AI', text: 'AI scores interest, so you call the hottest first.' },
  { title: 'Engage', text: 'Personal follow-ups on every channel, automatically.' },
  { title: 'Close', text: 'Every deal tracked through your pipeline.' },
  { title: 'Analyse', text: 'Activity, campaigns, team and revenue in one view.' },
  { title: 'Grow', text: 'AI suggestions and forecasts help you convert more.' },
]

export const industries = [
  { icon: Building2, title: 'Real Estate', text: 'Turn more property enquiries into viewings.' },
  { icon: Briefcase, title: 'Professional Services', text: 'Win clients faster and keep them close.' },
  { icon: Rocket, title: 'Marketing Agencies', text: 'Campaigns, leads and client reports together.' },
  { icon: Cpu, title: 'SaaS & Technology', text: 'Scale sales with AI and automation.' },
  { icon: GraduationCap, title: 'Education & Training', text: 'Simpler admissions and enrolment follow-ups.' },
  { icon: Stethoscope, title: 'Healthcare & Clinics', text: 'Better patient replies and bookings.' },
  { icon: Factory, title: 'B2B Enterprises', text: 'Long sales cycles, never a missed follow-up.' },
]

export const results = {
  title: 'What You Can Expect',
  // Product facts, not customer claims: safe to animate as counters.
  stats: [
    { value: 6, suffix: '', label: 'channels in one inbox' },
    { value: 24, suffix: '/7', label: 'automated follow-ups' },
    { value: 100, suffix: '%', label: 'of leads scored by AI' },
    { value: 1, suffix: '', label: 'view from lead to revenue' },
  ],
  items: [
    { icon: Clock, title: 'Faster lead response' },
    { icon: Gauge, title: 'Higher productivity' },
    { icon: Target, title: 'More conversions' },
    { icon: Repeat, title: 'Less manual work' },
    { icon: Smile, title: 'Happier customers' },
    { icon: TrendingUp, title: 'Better marketing returns' },
    { icon: CircleCheck, title: 'Predictable revenue' },
    { icon: Lightbulb, title: 'Smarter decisions' },
  ],
}

// Latest CRM articles from the MetaLink blog (metalink.blog/insight). Images are copies in public/images/insights.
export const insights = {
  blog: 'https://metalink.blog/insight',
  items: [
    {
      tag: 'CRM',
      title: 'Traditional CRM vs AI-Powered CRM: What Is Your Business Missing?',
      text: 'The key differences between the two, and how an AI CRM helps you manage B2B leads.',
      image: '/images/insights/ai-crm-vs-traditional.jpg',
      read: '6 min read',
      href: 'https://metalink.blog/insight/traditional-crm-vs-ai-powered-crm-what-is-your-business-missing',
    },
    {
      tag: 'Business Growth',
      title: 'Why Are Your Leads Not Converting Into Customers?',
      text: 'Eight common conversion problems, and how CRM, lead scoring, follow-ups and AI fix them.',
      image: '/images/insights/leads-not-converting.jpg',
      read: '6 min read',
      href: 'https://metalink.blog/insight/why-are-your-leads-not-converting-into-customers',
    },
    {
      tag: 'Business Growth',
      title: 'Businesses Struggling to Generate Leads? How to Fix It',
      text: 'Why lead generation stalls, and practical fixes using SEO, content, CRM, automation and AI.',
      image: '/images/insights/struggling-to-generate-leads.jpg',
      read: '4 min read',
      href: 'https://metalink.blog/insight/businesses-struggling-to-generate-leads-how-to-fix-it',
    },
  ],
}

export const contact = {
  title: 'Start your MetaLink Vision journey',
  text: 'Tell us about your team. A specialist will reply within one business day.',
  details: [
    { label: 'Company', value: 'MetaLink Vision Limited' },
    { label: 'Email', value: 'info@metalink.vision', href: 'mailto:info@metalink.vision' },
    { label: 'Support', value: 'support@metalink.vision', href: 'mailto:support@metalink.vision' },
    { label: 'Location', value: 'Norwich, United Kingdom' },
  ],
  countries: ['India', 'United Arab Emirates', 'United States', 'United Kingdom', 'Singapore', 'Australia', 'Canada', 'Saudi Arabia', 'Other'],
  products: ['Full platform overview', 'AI Sales CRM', 'AI Sales Intelligence', 'Marketing AI'],
}

// Pricing page (same plans and wording as metalink.vision/pricing).
export const pricing = {
  meta: {
    title: 'Pricing — MetaLink Vision AI CRM & Marketing Platform',
    description: 'Choose a MetaLink Vision plan that fits your team. Talk to sales about CRM, Marketing AI, and Sales Intelligence.',
  },
  titleStart: 'Plans built for growing',
  titleHighlight: 'revenue teams',
  text: 'Starter, Growth, and Scale. Tell us how you work and we will recommend the right fit. Price on request.',
  features: [
    'Lead and contact capture',
    'Pipeline visibility',
    'AI lead qualification',
    'Email, WhatsApp and SMS follow-up',
    'Marketing journeys',
    'Sales intelligence and forecasting',
    'Integrations agreed at setup',
    'Guided onboarding',
  ],
  // `includes` lists the indexes of `features` each plan has.
  plans: [
    { name: 'Starter', text: 'For small teams capturing leads and running first follow-ups.', includes: [0, 1, 7] },
    { name: 'Growth', text: 'For teams that need qualification, automation, and pipeline visibility.', includes: [0, 1, 2, 3, 4, 7], featured: 'Most teams start here' },
    { name: 'Scale', text: 'For organisations that want intelligence, integrations, and onboarding with our team.', includes: [0, 1, 2, 3, 4, 5, 6, 7] },
  ],
}
