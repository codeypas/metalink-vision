// All copy below mirrors the current https://metalink.vision home page.
// Edit text here; components only handle layout and animation.
import {
  Magnet, Zap, MessagesSquare, ChartNoAxesCombined, BrainCircuit, Megaphone, Infinity as InfinityIcon,
  Building2, Briefcase, Rocket, Cpu, GraduationCap, Stethoscope, Factory,
  Filter, Users, Workflow, LineChart, Target, Bot, TrendingUp,
  Clock, Gauge, Repeat, Smile, CircleCheck, Lightbulb, Globe, Network,
} from 'lucide-vue-next'

// Placeholder demo video: swap for your real product walkthrough when ready.
export const DEMO_VIDEO_URL =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4'

// `menu` turns a nav item into a dropdown (see Navbar.vue).
// `match` lists the pages that light the item up as "current".
export const nav = [
  { label: 'Home', href: '/', match: ['/'] },
  { label: 'Features', href: '/features', menu: 'features', match: ['/features', '/ai-sales', '/ai-sales-intelligence', '/marketing-ai'] },
  { label: 'Solutions', href: '/solutions', match: ['/solutions'] },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Resources', href: '/resources' },
  { label: 'About', href: '/about', match: ['/about'] },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  badge: 'AI-Powered CRM, Sales & Marketing Automation',
  titleLine1: 'Capture Every Lead.',
  titleStart: 'Grow Your',
  titleHighlight: 'Revenue.',
  description:
    'METALINK VISION captures leads, qualifies them with AI and follows up on every channel automatically, so your team converts more and grows revenue from one platform.',
  proof: 'Websites, ads, WhatsApp, email, SMS and calls in one place',
}

// Hero diagram: where leads come from -> MetaLink AI -> what you get.
// Every item is a real METALINK VISION feature (see the Features pages in pages.js).
export const heroFlow = {
  hub: 'MetaLink AI',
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
  inputs: [
    { icon: Globe, title: 'Lead Capture', sub: 'Website, forms and ads', tone: 'from-teal-900 to-teal-600' },
    { icon: MessagesSquare, title: 'Omnichannel Inbox', sub: 'WhatsApp, email, SMS, calls', tone: 'from-brand-600 to-brand-400' },
    { icon: Network, title: 'LinkedIn & Events', sub: 'Outreach and webinars', tone: 'from-teal-600 to-teal-400' },
  ],
  outputs: [
    { icon: Gauge, title: 'AI Lead Scoring', sub: 'Hot, warm or cold', tone: 'from-brand-600 to-brand-400' },
    { icon: Zap, title: 'Sales Automation', sub: 'Follow-ups and reminders', tone: 'from-teal-900 to-teal-600' },
    { icon: TrendingUp, title: 'Revenue Forecasting', sub: 'Pipeline and win probability', tone: 'from-[#c2412c] to-[#e0664f]' },
  ],
}

export const trusted = {
  eyebrow: 'Why METALINK VISION',
  title: 'Grow your business with less manual work',
  text: 'Finding leads, talking to customers, understanding your sales and tracking revenue all happen in one place, so nothing slips between tools.',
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
  { icon: Magnet, title: 'AI-Powered Lead Management', text: 'Capture leads from websites, ads, WhatsApp, email, and social channels. Automatically score, qualify, and prioritize prospects to improve conversion rates.' },
  { icon: Zap, title: 'Smart Sales Automation', text: 'Automate lead assignments, follow-ups, reminders, and pipeline workflows. Help your sales team close more deals with less manual effort.' },
  { icon: MessagesSquare, title: 'Omnichannel Customer Engagement', text: 'Manage WhatsApp, Email, SMS, Calls, and Live Chat from one platform. Give customers quick, consistent replies on every channel.' },
  { icon: ChartNoAxesCombined, title: 'Real-Time Business Intelligence', text: 'Track sales, marketing performance, revenue, and customer engagement on live dashboards that show what to do next.' },
  { icon: BrainCircuit, title: 'AI Sales Intelligence', text: 'Analyze customer conversations, detect sentiment, identify objections, and predict which deals will close.' },
  { icon: Megaphone, title: 'Marketing Automation', text: 'Run automated campaigns, nurture leads, and improve customer journeys to win more qualified opportunities and revenue.' },
  { icon: InfinityIcon, title: 'Complete Revenue Management', text: 'Manage the complete customer lifecycle from lead acquisition to deal closure, revenue tracking, and business growth.' },
]


export const ecosystem = [
  { icon: Filter, title: 'Lead Generation', text: 'Bring in leads from online and offline sources. Their details are saved and tracked automatically.', tags: ['Online sources', 'Offline sources', 'Automatic data entry', 'Tracking'] },
  { icon: Users, title: 'Customer Relationship Management', text: 'Keep contacts, companies, deals, activities and your sales pipeline together in one CRM.', tags: ['Contacts', 'Companies', 'Opportunities', 'Activities', 'Sales pipelines'] },
  { icon: Workflow, title: 'Marketing Automation', text: 'Send personal campaigns, set up automatic follow-up sequences, and keep many prospects warm at once.', tags: ['Personal campaigns', 'Follow-up sequences', 'Lead nurturing'] },
  { icon: Bot, title: 'AI Sales Intelligence', text: 'AI scores your leads, reads customer mood, spots objections, predicts which deals will close and suggests what to do next.', tags: ['Lead scoring', 'Customer mood', 'Objections', 'Deal prediction', 'Next steps'] },
  { icon: LineChart, title: 'Analytics & Reporting', text: 'See how leads move through each stage of sales and marketing, and where you can improve.', tags: ['Funnel stages', 'Clear reports', 'Team performance'] },
]

export const steps = [
  { title: 'Capture Leads', text: 'Collect leads from websites, ads, social media, WhatsApp, emails, events, and referrals.' },
  { title: 'Qualify with AI', text: 'AI scores each lead by how interested they are, so you know who to contact first.' },
  { title: 'Automate Engagement', text: 'Send personal follow-ups by email, WhatsApp, SMS and other channels automatically.' },
  { title: 'Manage Opportunities', text: 'Follow each deal through every stage of your pipeline and always know where it stands.' },
  { title: 'Analyze Performance', text: 'Check customer activity, campaign results, team performance and revenue in one place.' },
  { title: 'Improve and Grow', text: 'Use AI suggestions and forecasts to convert more leads and get more from your spend.' },
]

export const industries = [
  { icon: Building2, title: 'Real Estate', text: 'Manage inquiries, automate follow-ups, and convert more property leads.' },
  { icon: Briefcase, title: 'Professional Services', text: 'Track prospects, win new clients faster, and stay in touch with existing ones.' },
  { icon: Rocket, title: 'Marketing Agencies', text: 'Manage campaigns, leads, reporting, and client performance from one platform.' },
  { icon: Cpu, title: 'SaaS & Technology Companies', text: 'Win more customers and run sales at a bigger scale with AI and automation.' },
  { icon: GraduationCap, title: 'Education & Training', text: 'Simplify admissions, student engagement, and enrollment workflows.' },
  { icon: Stethoscope, title: 'Healthcare & Clinics', text: 'Improve patient communication, appointment management, and lead conversion.' },
  { icon: Factory, title: 'B2B Enterprises', text: 'Manage long sales cycles with automatic follow-ups and AI forecasts.' },
]

export const results = {
  title: 'What You Can Expect',
  intro: 'Real, measurable improvements from automating your sales and marketing and making decisions based on your own data.',
  items: [
    { icon: Clock, title: 'Faster Lead Response', text: 'Reply to new leads straight away and never miss a sale.' },
    { icon: Gauge, title: 'Higher Sales Productivity', text: 'Automate repetitive tasks so your team can focus on closing deals.' },
    { icon: Target, title: 'Increased Conversion Rates', text: 'Turn more leads into customers with lead scoring and timely follow-ups.' },
    { icon: Repeat, title: 'Reduced Manual Work', text: 'Let automation handle routine work and keep everything in one system.' },
    { icon: Smile, title: 'Happier Customers', text: 'Give every customer quick, personal and consistent replies on any channel.' },
    { icon: TrendingUp, title: 'Better Marketing Returns', text: 'See which campaigns work, improve them, and get more back from your marketing spend.' },
    { icon: CircleCheck, title: 'Predictable Revenue Growth', text: 'See your full pipeline, forecasts and business performance at any time.' },
    { icon: Lightbulb, title: 'Smarter Business Decisions', text: 'Use AI suggestions and live reports to make decisions you can trust.' },
  ],
  closing:
    'METALINK VISION helps businesses grow faster and work more efficiently, using AI, automation and better conversations with customers.',
}

export const contact = {
  title: 'Start your MetaLink Vision journey',
  text: 'Share your details once. We create a lead in MetaLink Vision CRM, qualify it with AI, assign a specialist, and follow up with next steps.',
  details: [
    { label: 'Company', value: 'MetaLink Vision Limited' },
    { label: 'Company Number', value: '17330389' },
    { label: 'Email', value: 'info@metalink.vision', href: 'mailto:info@metalink.vision' },
    { label: 'Support', value: 'support@metalink.vision', href: 'mailto:support@metalink.vision' },
    { label: 'Location', value: 'Norwich, United Kingdom' },
  ],
  countries: ['India', 'United Arab Emirates', 'United States', 'United Kingdom', 'Singapore', 'Australia', 'Canada', 'Saudi Arabia', 'Other'],
  products: ['Full platform overview', 'AI Sales CRM', 'AI Sales Intelligence', 'Marketing AI'],
}
