// Copy for the Features-menu pages, based on the live metalink.vision pages
// (/features, /ai-sales, /ai-sales-intelligence, /marketing-ai, /solutions, /about),
// shortened and written in plain words.
//
// Each page is: hero → sections (made of "blocks") → closing banner → contact form.
// Block types (rendered by components/page/PageBlock.vue):
//   text · statement · checklist · chips · cards · flow · temps · pairs
//   callout · timeline · problems · compare · buttons
//
// Writing rules for this file: short sentences, plain words, no long dashes.
import {
  UserRound, Target, Zap, CalendarClock, SquareKanban, Gauge, BrainCircuit, TrendingUp,
  Search, PenLine, Workflow, Mail, CalendarDays, Network, ChartPie, SlidersHorizontal, Route, Lightbulb,
  Smile, Percent, ShieldAlert, Compass, ChartNoAxesCombined, Sprout,
  Inbox, Eye, ListOrdered, MessagesSquare, Handshake,
  CalendarCheck, AlarmClock, Sparkles,
  Users, Share2, ChartColumn,
  BellRing, FileText, MessageSquareText, History, Snowflake, Database, Unplug,
  Layers, Hand, UserCog, Link2,
} from 'lucide-vue-next'

/* ------------------------------------------------------------------ */
/* Features menu (header dropdown), same items as the live site        */
/* ------------------------------------------------------------------ */
export const featureMenu = {
  title: 'The MetaLink Vision Platform',
  text: 'AI-powered CRM, sales intelligence, and marketing automation in one connected system.',
  overview: { label: 'Overview of all features', to: '/features' },
  items: [
    { icon: Users, title: 'AI Sales CRM', text: 'Capture, qualify, and convert leads in one CRM', cta: 'Explore AI Sales', to: '/ai-sales' },
    { icon: BrainCircuit, title: 'AI Sales Intelligence', text: 'Predictive scoring, forecasting, and analytics', cta: 'Explore Intelligence', to: '/ai-sales-intelligence' },
    { icon: Sprout, title: 'Marketing AI', text: 'Automation, SEO, content, and LinkedIn outreach', cta: 'Explore Marketing AI', to: '/marketing-ai' },
    { icon: Target, title: 'Solutions', text: 'Marketing problems we solve for growth teams', cta: 'See solutions', to: '/solutions' },
    { icon: Layers, title: 'Platform Overview', text: 'CRM, marketing, and sales intelligence together', cta: 'View all features', to: '/features' },
    { icon: Compass, title: 'About MetaLink Vision', text: 'Mission, story, and why teams choose us', cta: 'Learn more', to: '/about' },
  ],
  extra: [
    { title: 'Problems we solve', text: 'Turn marketing challenges into growth', to: '/solutions' },
    { title: 'Why MetaLink Vision', text: 'Mission and platform story', to: '/about' },
  ],
}

/* ------------------------------------------------------------------ */
/* /features                                                           */
/* ------------------------------------------------------------------ */
const features = {
  meta: {
    title: 'Features: AI CRM, Marketing & Sales Intelligence | MetaLink Vision',
    description: 'MetaLink Vision features: AI sales CRM, marketing automation, sales intelligence and reporting in one platform.',
  },
  interest: 'Full platform overview',
  hero: {
    eyebrow: 'Platform Features',
    title: 'Everything Your Business Needs to Automate, Scale, and Grow Faster',
    text: 'One platform for your CRM, sales automation, marketing, customer messages and reports. Less admin for your team, more time with customers.',
    image: '/images/crm-dashboard-analytics.png',
    imageAlt: 'METALINK VISION CRM analytics with pipeline, lead sources, revenue trend and conversion funnel',
    frame: 'METALINK VISION CRM · Analytics',
  },
  sections: [
    {
      id: 'crm', nav: 'AI Sales CRM', tone: 'white', layout: 'stack',
      title: 'AI-Powered Lead Management',
      text: 'Track every lead from first contact to closed deal, all in one place.',
      more: { label: 'Explore AI Sales CRM', to: '/ai-sales' },
      blocks: [
        {
          type: 'cards', cols: 4,
          items: [
            { icon: UserRound, title: 'Lead & Contact Management', text: 'Keep every lead, contact and conversation in one place.' },
            { icon: Target, title: 'Opportunity Tracking', text: 'See where each deal stands and what to do next.' },
            { icon: Zap, title: 'Sales Automation', text: 'Follow-ups, reminders and tasks happen on their own.' },
            { icon: CalendarClock, title: 'Appointment Scheduling', text: 'Book demos and meetings with automatic reminders.' },
            { icon: SquareKanban, title: 'Pipeline Management', text: 'See deal value by stage and spot where deals get stuck.' },
            { icon: Gauge, title: 'AI Lead Scoring', text: 'AI ranks your leads so the team calls the best ones first.' },
            { icon: BrainCircuit, title: 'AI Sales Intelligence', text: 'Spot buying signals, risks and the best next step.' },
            { icon: TrendingUp, title: 'Revenue Forecasting', text: 'Know what revenue is coming in, and when.' },
          ],
        },
      ],
    },
    {
      id: 'marketing', nav: 'Marketing AI', tone: 'tint', layout: 'stack',
      title: 'Marketing AI Platform',
      text: 'Plan, create, send and measure your marketing from one dashboard.',
      more: { label: 'Explore Marketing AI', to: '/marketing-ai' },
      blocks: [
        {
          type: 'cards', cols: 2, compact: true,
          items: [
            { icon: Search, title: 'SEO & Marketing Insights', text: 'Track rankings, traffic and where your customers come from.' },
            { icon: PenLine, title: 'AI Content Creation', text: 'Draft blogs, emails, ads and social posts in minutes.' },
            { icon: Workflow, title: 'Marketing Automation', text: 'Nurture leads with automatic emails and follow-ups.' },
            { icon: Mail, title: 'Email Marketing', text: 'Send personal, well-timed email campaigns.' },
            { icon: CalendarDays, title: 'Events Management', text: 'Run webinars and events, then follow up with every attendee.' },
            { icon: Network, title: 'LinkedIn Outreach Automation', text: 'Connect, message and follow up on LinkedIn automatically.' },
            { icon: ChartPie, title: 'Marketing Analytics & Attribution', text: 'See which campaigns bring in leads and revenue.' },
            { icon: SlidersHorizontal, title: 'Campaign Performance', text: 'Find weak campaigns early and fix them.' },
            { icon: Route, title: 'Customer Journey Tracking', text: 'Follow each customer from first visit to purchase.' },
            { icon: Lightbulb, title: 'AI Recommendations', text: 'Get plain suggestions on what to improve next.' },
          ],
        },
      ],
    },
    {
      id: 'intelligence', nav: 'Sales Intelligence', tone: 'dark', layout: 'stack',
      title: 'AI Sales Intelligence & Analytics',
      text: 'Know which deals will close, which are at risk, and what to do about it.',
      more: { label: 'Explore AI Sales Intelligence', to: '/ai-sales-intelligence' },
      blocks: [
        {
          type: 'cards', cols: 4,
          items: [
            { icon: Gauge, title: 'AI Lead Scoring', text: 'Rank prospects by engagement and buying intent.' },
            { icon: Smile, title: 'Customer Sentiment', text: 'Know how customers feel from their calls and messages.' },
            { icon: Percent, title: 'Win Probability', text: 'See how likely each deal is to close.' },
            { icon: ShieldAlert, title: 'Objection Detection', text: 'Catch price worries and competitor mentions early.' },
            { icon: Compass, title: 'Next-Best Action', text: 'Get a clear next step for every deal.' },
            { icon: ChartNoAxesCombined, title: 'Analytics & Reporting', text: 'Live dashboards for sales, pipeline and team results.' },
            { icon: TrendingUp, title: 'Revenue Forecasting', text: 'Forecast revenue from your real pipeline.' },
            { icon: Sprout, title: 'Growth Insights', text: 'See trends and where to focus next.' },
          ],
        },
      ],
    },
  ],
  cta: {
    title: 'Let AI Run Your Entire Sales & Marketing System',
    buttons: ['Get Started', 'Book Demo', 'Contact Sales'],
  },
}

/* ------------------------------------------------------------------ */
/* /ai-sales                                                           */
/* ------------------------------------------------------------------ */
const aiSales = {
  meta: {
    title: 'AI-Powered Sales CRM | MetaLink Vision',
    description: 'MetaLink Vision AI Sales CRM: capture leads, qualify prospects, follow up on time and turn your pipeline into revenue.',
  },
  interest: 'AI Sales CRM',
  hero: {
    eyebrow: 'AI Sales',
    title: 'Turn Leads, Conversations and Opportunities Into Revenue',
    text: 'An AI sales CRM that helps you capture leads, qualify them, follow up on time and close more deals.',
    image: '/images/crm-dashboard.png',
    imageAlt: 'METALINK VISION CRM dashboard showing leads, opportunities, pipeline and AI insights',
    frame: 'METALINK VISION CRM · Sales',
  },
  sections: [
    {
      id: 'overview', nav: 'Overview', tone: 'white', layout: 'split',
      title: 'Your Whole Sales Process in One CRM',
      text: 'Leads, contacts, companies, conversations and deals live together. Your team always knows:',
      blocks: [
        {
          type: 'checklist', cols: 2,
          items: ['Who to contact', 'When to follow up', 'Which deals need attention', 'What was said last time', 'What to do next', 'Which meetings to book', 'Which tasks are overdue', 'Where revenue is at risk'],
        },
        { type: 'flow', items: ['Lead', 'Qualification', 'Contact', 'Company', 'Opportunity', 'Revenue', 'AI Insights'] },
      ],
    },
    {
      id: 'capture', nav: 'Lead capture', tone: 'tint', layout: 'split',
      title: 'Capture Every Sales Opportunity',
      text: 'Leads from every channel land in one place, each with its own Lead ID. Nothing gets lost in spreadsheets or inboxes.',
      blocks: [
        { type: 'chips', title: 'Lead sources', items: ['Website', 'Landing pages', 'Contact forms', 'Social media', 'Email', 'WhatsApp', 'Phone', 'Campaigns', 'CSV imports', 'APIs', 'Manual entry'] },
        { type: 'checklist', title: 'Lead management', cols: 2, items: ['Automatic capture', 'Source tracking', 'Duplicate detection', 'Lead enrichment', 'Ownership and status', 'Lead scoring', 'Activity history', 'Automatic tasks'] },
      ],
    },
    {
      id: 'scoring', nav: 'Lead scoring', tone: 'white', layout: 'stack',
      label: 'AI Lead Scoring',
      title: 'Know Which Leads Deserve Attention',
      text: 'AI scores each lead on fit, behaviour and buying signals, then tells you why it matters.',
      blocks: [
        {
          type: 'checklist', title: 'What AI looks at', cols: 2, half: true,
          items: ['Job title and role', 'Company size and industry', 'Website visits', 'Email opens and replies', 'Forms and demo requests', 'Pricing page visits', 'Past conversations', 'Buying signals'],
        },
        {
          type: 'temps', title: 'Every lead gets a temperature', half: true,
          items: [
            { level: 'HOT', text: 'Ready to buy' },
            { level: 'WARM', text: 'Showing interest' },
            { level: 'COLD', text: 'Not ready yet' },
          ],
        },
        { type: 'callout', label: 'Recommended action', title: 'Contact this lead today and offer a 15-minute demo.', ai: true },
      ],
    },
    {
      id: 'contacts', nav: 'Contacts', tone: 'tint', layout: 'split',
      label: '360° Contact Management',
      title: 'Know Every Contact. Strengthen Every Relationship.',
      text: 'See every email, call, meeting and note before you reach out. AI then helps you decide where each lead goes.',
      blocks: [
        { type: 'chips', title: 'Everything in one record', items: ['Emails', 'Calls', 'Meetings', 'Tasks', 'Notes', 'Opportunities', 'Follow-ups'] },
        {
          type: 'pairs', title: 'Qualification outcomes',
          items: [
            { from: 'Qualified', to: 'Create the contact, company and opportunity' },
            { from: 'Nurture', to: 'Plan a future follow-up' },
            { from: 'Disqualified', to: 'Close with a clear reason' },
            { from: 'Needs review', to: 'Send back to sales' },
          ],
        },
      ],
    },
    {
      id: 'pipeline', nav: 'Pipeline', tone: 'dark', layout: 'stack',
      label: 'Sales Opportunity Management',
      title: 'Manage Every Deal From First Contact to Close',
      text: 'A clear pipeline, with follow-ups sorted so nothing slips.',
      blocks: [
        { type: 'flow', title: 'Sales pipeline', items: ['New', 'Discovery', 'Qualified', 'Demo', 'Proposal', 'Negotiation', 'Verbal commit', 'Won / Lost'] },
        {
          type: 'cards', title: 'Follow-ups', cols: 4, small: true,
          items: [
            { icon: CalendarCheck, title: 'Today', text: 'What needs doing now.' },
            { icon: AlarmClock, title: 'Overdue', text: 'Follow-ups past their due date.' },
            { icon: CalendarClock, title: 'Upcoming', text: 'What to prepare for next.' },
            { icon: Sparkles, title: 'AI Priority', text: 'Deals AI thinks need attention.' },
          ],
        },
      ],
    },
    {
      id: 'next-steps', nav: 'Next steps', tone: 'white', layout: 'stack',
      label: 'AI Next-Best Action',
      title: 'Know What To Do Next',
      text: 'AI reads the signals and suggests the next step. Routine admin runs on its own.',
      blocks: [
        {
          type: 'pairs', grid: true,
          items: [
            { from: 'Lead is highly engaged', to: 'Contact the lead today' },
            { from: 'Pricing page viewed again and again', to: 'Offer a product demo' },
            { from: 'Proposal sent, no reply', to: 'Schedule a follow-up' },
            { from: 'Customer raised an objection', to: 'Answer it before moving on' },
            { from: 'Deal has gone quiet', to: 'Review and re-engage' },
            { from: 'Decision-maker found', to: 'Book a meeting with them' },
          ],
        },
        { type: 'checklist', title: 'Done for you automatically', cols: 3, tinted: true, items: ['Lead assignment', 'Lead scoring', 'Tasks and reminders', 'Meeting reminders', 'Status updates', 'Call summaries', 'Post-meeting actions', 'Sales notifications'] },
      ],
    },
    {
      id: 'revenue', nav: 'Revenue', tone: 'tint', layout: 'split',
      label: 'Revenue Intelligence',
      title: 'See What Is Happening in Your Pipeline',
      text: 'The numbers that matter, live, in one place.',
      blocks: [
        { type: 'chips', items: ['Total leads', 'Hot leads', 'Qualified leads', 'Open opportunities', 'Pipeline value', 'Revenue won', 'Deals closing this month', 'Conversion rate', 'Win rate', 'Overdue follow-ups', 'Target vs achievement'] },
      ],
    },
    {
      id: 'why', nav: 'Why MetaLink', tone: 'dark', layout: 'stack',
      label: 'Why MetaLink Vision?',
      title: 'More Than a CRM. A Sales System That Tells You What To Do.',
      blocks: [
        {
          type: 'cards', cols: 4, small: true,
          items: [
            { icon: Inbox, title: 'Capture', text: 'Every lead in one workspace.' },
            { icon: Eye, title: 'Understand', text: 'See customers, conversations and buying behaviour.' },
            { icon: ListOrdered, title: 'Prioritise', text: 'Know which leads and deals need you.' },
            { icon: Zap, title: 'Automate', text: 'Tasks, reminders and follow-ups on autopilot.' },
            { icon: MessagesSquare, title: 'Engage', text: 'Know when and how to reach out.' },
            { icon: Handshake, title: 'Convert', text: 'Move deals through a clear pipeline.' },
            { icon: TrendingUp, title: 'Grow', text: 'Learn from your data and sell more.' },
          ],
        },
      ],
    },
  ],
  cta: {
    label: "Your CRM shouldn't just store sales data.",
    title: 'It should help your team act on it.',
    text: 'From first enquiry to closed deal, every step is tracked, automated and connected.',
    tagline: 'Capture. Qualify. Engage. Follow Up. Meet. Convert. Grow.',
    buttons: ['Book a Demo', { label: 'Explore MetaLink Vision', to: '/features' }],
  },
}

/* ------------------------------------------------------------------ */
/* /ai-sales-intelligence                                              */
/* ------------------------------------------------------------------ */
const salesIntelligence = {
  meta: {
    title: 'AI Sales Intelligence & Analytics | MetaLink Vision',
    description: 'MetaLink Vision AI Sales Intelligence: lead scoring, sentiment, objections, win probability, forecasting and live sales reports.',
  },
  interest: 'AI Sales Intelligence',
  hero: {
    eyebrow: 'AI Sales Intelligence & Analytics',
    title: 'Turn Data into Revenue with AI-Powered Sales Intelligence',
    text: 'See which leads to call, which deals will close and what revenue is coming. AI reads your sales data for you.',
    image: '/images/sales-intelligence-briefing.png',
    imageAlt: 'METALINK VISION sales intelligence briefing with revenue, forecast, pipeline and win rate',
    frame: 'METALINK VISION · Sales intelligence',
  },
  sections: [
    {
      id: 'intelligence', nav: 'AI Sales Intelligence', tone: 'white', layout: 'stack',
      title: 'AI Sales Intelligence',
      text: 'Find the right prospects and know how every deal is going.',
      blocks: [
        {
          type: 'cards', cols: 3,
          items: [
            { icon: Gauge, title: 'AI Lead Scoring', text: 'Rank leads by behaviour, history and buying signals.' },
            { icon: Smile, title: 'Customer Sentiment', text: 'Read buyer mood from calls, emails and messages.' },
            { icon: ShieldAlert, title: 'Objection Detection', text: 'Catch price worries, competitors and blockers early.' },
            { icon: Percent, title: 'Win Probability', text: 'See how likely each deal is to close.' },
            { icon: Compass, title: 'Next-Best Action', text: 'Get a suggested next step for every deal.' },
            { icon: TrendingUp, title: 'Revenue Forecasting', text: 'Predict revenue from your pipeline and past results.' },
          ],
        },
        { type: 'checklist', title: 'What you get', cols: 3, tinted: true, items: ['Better lead priorities', 'Faster decisions', 'More accurate forecasts', 'Higher win rates', 'Shorter sales cycles', 'More revenue'] },
      ],
    },
    {
      id: 'analytics', nav: 'Reports', tone: 'tint', layout: 'split',
      title: 'Analytics & Reporting',
      text: 'Live dashboards and reports for sales and marketing.',
      blocks: [
        { type: 'checklist', title: 'Reports', cols: 2, items: ['Lead performance', 'Sales performance', 'Revenue', 'Marketing performance', 'Conversions', 'Team performance', 'Customer engagement', 'Pipeline analysis'] },
        { type: 'chips', title: 'Dashboard metrics', items: ['Leads', 'Qualified leads', 'Pipeline value', 'Revenue', 'Conversion rate', 'Customer acquisition cost', 'Cost per lead', 'ROI', 'Team performance', 'Forecast'] },
      ],
    },
    {
      id: 'revenue', nav: 'Revenue', tone: 'white', layout: 'split',
      title: 'Revenue Intelligence',
      text: 'Track, forecast and grow revenue across sales and marketing, so leaders can decide with confidence.',
      blocks: [
        { type: 'checklist', cols: 2, items: ['Revenue tracking', 'Sales forecasting', 'Deal value', 'Profitability', 'Revenue attribution', 'Performance monitoring', 'Growth trends', 'Business health'] },
      ],
    },
    {
      id: 'insights', nav: 'Insights', tone: 'tint', layout: 'split',
      title: 'Business Insights',
      text: 'Clear answers from complex data.',
      blocks: [
        { type: 'chips', items: ['Lead conversion trends', 'Funnel performance', 'Customer engagement', 'Marketing ROI', 'Forecast accuracy', 'Team productivity', 'Growth opportunities', 'Customer retention'] },
      ],
    },
    {
      id: 'why', nav: 'Why MetaLink', tone: 'dark', layout: 'split',
      title: 'Why Choose MetaLink Vision Sales Intelligence?',
      text: 'AI, forecasting and live reports in one platform. Sell more and guess less.',
      blocks: [
        { type: 'checklist', cols: 2, items: ['AI lead scoring and qualification', 'Deal forecasting', 'Sentiment and objection analysis', 'Revenue dashboard', 'Live business analytics', 'Sales and marketing tracking', 'Conversion and ROI tracking', 'Growth insights'] },
      ],
    },
  ],
  cta: {
    title: 'Make Better Decisions. Close More Deals. Grow Revenue.',
    buttons: ['Book a free demo', 'Talk to sales'],
  },
}

/* ------------------------------------------------------------------ */
/* /marketing-ai                                                       */
/* ------------------------------------------------------------------ */
const marketingAi = {
  meta: {
    title: 'Marketing AI Platform | MetaLink Vision',
    description: 'MetaLink Vision Marketing AI: automation, SEO insights, AI content, LinkedIn outreach and campaign reporting in one platform.',
  },
  interest: 'Marketing AI',
  hero: {
    eyebrow: 'Marketing AI Platform',
    title: 'Grow Your Marketing with AI-Powered Automation',
    text: 'Attract, engage and convert customers with automated campaigns, AI content and live marketing reports.',
    image: '/images/marketing-ai-dashboard.png',
    imageAlt: 'METALINK VISION Marketing AI workspace with next best actions and module progress',
    frame: 'METALINK VISION · Marketing AI',
  },
  sections: [
    {
      id: 'automation', nav: 'Automation', tone: 'white', layout: 'split',
      title: 'Marketing Automation',
      text: 'Run campaigns on every channel from one dashboard, with far less manual work.',
      blocks: [
        { type: 'checklist', title: 'Key features', cols: 2, items: ['Email automation', 'Lead nurturing', 'Customer journeys', 'Audience segments', 'Personal messages', 'Campaign tracking', 'Landing page tracking', 'Automatic follow-ups'] },
        { type: 'checklist', title: 'Results', cols: 2, tinted: true, items: ['More engaged leads', 'Higher campaign ROI', 'Better retention', 'Faster campaigns', 'More conversions', 'Less manual work'] },
      ],
    },
    {
      id: 'seo', nav: 'SEO', tone: 'tint', layout: 'split',
      title: 'SEO & Marketing Insights',
      text: 'See what brings in traffic, leads and revenue.',
      blocks: [
        { type: 'chips', title: 'Connects with', items: ['Google Analytics 4', 'Google Search Console', 'Google Ads', 'Meta Ads', 'LinkedIn Campaigns'] },
        { type: 'checklist', title: 'In your dashboard', cols: 2, items: ['Keyword rankings', 'Organic traffic', 'Search visibility', 'Campaign results', 'Competitor benchmarks', 'Conversion attribution', 'Marketing ROI'] },
      ],
    },
    {
      id: 'content', nav: 'AI Content', tone: 'white', layout: 'split',
      title: 'AI Content Creation',
      text: 'Write good marketing content faster, in one consistent voice.',
      blocks: [
        { type: 'chips', title: 'Write with AI', items: ['Blog posts', 'Website copy', 'SEO content', 'Ad copy', 'Product descriptions', 'Landing pages', 'Emails', 'Social posts'] },
        { type: 'checklist', title: 'Results', cols: 2, tinted: true, items: ['Faster content', 'Consistent voice', 'Better SEO', 'More engagement', 'Lower content costs'] },
      ],
    },
    {
      id: 'linkedin', nav: 'LinkedIn', tone: 'tint', layout: 'split',
      title: 'LinkedIn Automation & Outreach',
      text: 'Reach more of the right people on LinkedIn without the manual work.',
      blocks: [
        { type: 'checklist', cols: 2, items: ['Automated messages', 'Outreach sequences', 'Connection requests', 'Follow-up campaigns', 'Engagement tracking', 'LinkedIn lead management', 'Reply monitoring', 'Campaign analytics'] },
      ],
    },
    {
      id: 'analytics', nav: 'Analytics', tone: 'white', layout: 'split',
      title: 'Marketing Analytics & Attribution',
      text: 'Know what every campaign brings in.',
      blocks: [
        { type: 'checklist', title: 'Reports', cols: 2, items: ['Campaign performance', 'Lead sources', 'Conversion tracking', 'Customer journeys', 'Marketing ROI', 'Attribution', 'Traffic and engagement', 'Channel performance'] },
        { type: 'chips', title: 'Key metrics', items: ['Leads', 'Conversion rate', 'Cost per lead', 'ROI', 'Customer acquisition cost', 'Organic traffic growth', 'Campaign revenue'] },
      ],
    },
    {
      id: 'why', nav: 'Why MetaLink', tone: 'dark', layout: 'split',
      title: 'Why Choose MetaLink Vision Marketing AI?',
      text: 'Automation, SEO, AI content, LinkedIn outreach and analytics in one platform.',
      blocks: [
        { type: 'checklist', cols: 2, items: ['Marketing automation', 'Email campaigns', 'SEO and search insights', 'AI content', 'Blog and website copy', 'LinkedIn outreach', 'Campaign analytics', 'Live marketing reports'] },
      ],
    },
  ],
  cta: {
    title: 'Automate More. Create Better. Engage Faster.',
    text: 'Grow with MetaLink Vision Marketing AI.',
    buttons: ['Book a free demo', 'Talk to sales'],
  },
}

/* ------------------------------------------------------------------ */
/* /solutions                                                          */
/* ------------------------------------------------------------------ */
const solutions = {
  meta: {
    title: 'Problems We Solve | MetaLink Vision',
    description: 'How MetaLink Vision fixes missed leads, forgotten follow-ups, manual CRM work, scattered marketing tools and unclear results.',
  },
  interest: 'Full platform overview',
  hero: {
    eyebrow: 'Problems We Solve',
    title: 'Sales Problems Shouldn’t Become Lost Revenue.',
    text: 'Most businesses don’t lose deals for lack of leads. They lose them to missed leads, forgotten follow-ups and unclear next steps.',
    image: '/images/marketing-ai-dashboard.png',
    imageAlt: 'METALINK VISION marketing and sales workspace',
    frame: 'METALINK VISION · Solutions',
  },
  sections: [
    {
      id: 'sales', nav: 'Sales problems', tone: 'white', layout: 'stack',
      title: 'Sales Problems We Solve',
      text: 'MetaLink Vision connects your sales process and turns daily activity into clear actions.',
      blocks: [
        {
          type: 'problems',
          items: [
            { icon: Inbox, title: 'Leads Are Getting Lost', text: 'Leads arrive by web, email, social, WhatsApp and phone, and some slip through.', solution: 'Every lead goes into one CRM and is tracked to the end.' },
            { icon: ListOrdered, title: 'No One Knows Which Lead to Call First', text: 'Salespeople waste time deciding who to call.', solution: 'AI ranks leads and suggests the next action.' },
            { icon: BellRing, title: 'Follow-Ups Are Being Missed', text: 'An interested lead today is forgotten tomorrow.', solution: 'Automatic tasks and reminders keep you on time.' },
            { icon: FileText, title: 'Too Much CRM Admin', text: 'Updating records and writing notes eats the day.', solution: 'Updates, tasks and reminders happen automatically.' },
            { icon: MessageSquareText, title: 'Details Get Lost After Calls', text: 'Needs, objections and next steps are forgotten after the meeting.', solution: 'AI summarises each conversation and saves the key points.' },
            { icon: History, title: 'No One Remembers Last Time', text: 'History is spread across emails, calls and notes.', solution: 'A full 360° view of each customer in one place.' },
            { icon: Snowflake, title: 'Deals Go Cold', text: 'Deals sit idle for weeks and nobody notices.', solution: 'AI flags quiet deals before they are lost.' },
            { icon: Compass, title: 'No Clear Next Step', text: 'The CRM shows what happened, not what to do.', solution: 'AI suggests the next best action.', tags: ['Call', 'Follow up', 'Book a meeting', 'Send a proposal', 'Re-engage'] },
            { icon: Database, title: 'Data, But No Answers', text: 'Lots of CRM data, few useful decisions.', solution: 'AI turns your sales data into clear insights.' },
            { icon: Unplug, title: 'The Sales Process Is Disconnected', text: 'Leads, tasks, meetings and deals live in different places.', solution: 'One connected workflow, start to finish:', flow: ['Lead', 'Contact', 'Task', 'Meeting', 'Opportunity', 'Revenue'] },
          ],
        },
      ],
    },
    {
      id: 'act', nav: 'Less chasing', tone: 'dark', layout: 'split',
      title: 'Stop Managing Sales by Hand. Start Acting on Clear Next Steps.',
      text: 'Close the gaps between lead capture, follow-up and revenue.',
      blocks: [
        {
          type: 'compare',
          columns: [
            { title: 'Less', items: ['Less chasing', 'Less manual work', 'Fewer missed follow-ups'] },
            { title: 'More', items: ['More visibility', 'More organised sales', 'More of the right actions'] },
          ],
        },
        { type: 'buttons', items: [{ label: 'Book a Demo', primary: true }] },
      ],
    },
    {
      id: 'marketing', nav: 'Marketing problems', tone: 'white', layout: 'stack',
      label: 'Marketing Problems We Solve',
      title: 'Turn Marketing Challenges Into Measurable Growth',
      text: 'Too many tools, too much manual work and no clear view of what drives revenue. We bring it together.',
      blocks: [
        {
          type: 'problems',
          items: [
            { icon: Layers, title: 'Too Many Tools', text: 'Email, SEO, social and analytics all live in different places.', solution: 'One connected marketing workspace.' },
            { icon: Hand, title: 'Too Much Manual Work', text: 'Campaigns, follow-ups and reports take hours.', solution: 'Repeat work runs automatically.' },
            { icon: Sprout, title: 'Leads Are Not Nurtured', text: 'Leads go quiet after the first contact.', solution: 'Automatic nurture journeys keep them engaged.' },
            { icon: PenLine, title: 'Content Takes Too Long', text: 'Blogs, emails and posts need constant effort.', solution: 'AI drafts content in your voice.' },
            { icon: Search, title: 'SEO Is Hard to Read', text: 'Rankings, traffic and conversions don’t connect.', solution: 'SEO results in one clear view.' },
            { icon: ChartPie, title: 'Unclear Which Channels Pay Off', text: 'Traffic numbers alone don’t show revenue.', solution: 'See which campaigns bring in revenue.' },
            { icon: UserCog, title: 'Campaigns Feel Generic', text: 'Everyone gets the same message.', solution: 'Segments and customer data make it personal.' },
            { icon: Eye, title: 'No Live View', text: 'Decisions are made too late.', solution: 'A live dashboard for every campaign.' },
            { icon: Link2, title: 'Marketing and Sales Are Apart', text: 'Marketing data never reaches the CRM.', solution: 'Marketing connects to leads, deals and revenue.' },
          ],
        },
      ],
    },
    {
      id: 'growth', nav: 'Growth', tone: 'tint', layout: 'stack',
      title: "Don't Just Create More Marketing. Make Every Interaction Count.",
      blocks: [
        { type: 'flow', items: ['Attract', 'Engage', 'Nurture', 'Convert', 'Measure', 'Improve', 'Grow'] },
      ],
    },
  ],
  cta: {
    title: 'One Platform. Better Marketing. Clearer Results.',
    buttons: [{ label: 'Explore Marketing AI', to: '/marketing-ai' }, 'Book a Demo'],
  },
}

/* ------------------------------------------------------------------ */
/* /about                                                              */
/* ------------------------------------------------------------------ */
const about = {
  meta: {
    title: 'About MetaLink Vision | AI Sales, Marketing & Growth Platform',
    description: 'MetaLink Vision brings CRM, marketing automation, AI sales insights, SEO, LinkedIn and reporting together so businesses stop losing leads.',
  },
  interest: 'Full platform overview',
  hero: {
    eyebrow: 'About MetaLink Vision',
    title: 'Helping Businesses Win More Customers with AI',
    text: 'MetaLink Vision is a sales, marketing and growth platform. It helps businesses get more leads, follow up automatically and turn more of them into customers.',
  },
  sections: [
    {
      id: 'mission', nav: 'Our mission', tone: 'white', layout: 'split',
      title: 'Our Mission',
      text: 'Businesses lose good leads to slow follow-ups and disconnected tools. We put CRM, marketing, AI sales insights, SEO, LinkedIn, social media and reporting in one place.',
      blocks: [
        { type: 'callout', quote: true, label: 'Our mission is simple', title: 'Help businesses stop losing opportunities and start converting more leads into customers.' },
      ],
    },
    {
      id: 'why', nav: 'Why us', tone: 'tint', layout: 'split',
      title: 'Why Businesses Choose MetaLink Vision',
      text: 'Many leads are lost because there is no clear system to capture, nurture and convert them. Wherever your leads come from, we make sure each one is followed up.',
      blocks: [
        { type: 'chips', title: 'Lead sources', items: ['Google Search', 'LinkedIn', 'Facebook', 'WhatsApp', 'Email campaigns', 'Landing pages', 'Paid ads'] },
        { type: 'flow', items: ['Capture', 'Nurture', 'Convert'] },
      ],
    },
    {
      id: 'solutions', nav: 'What we offer', tone: 'white', layout: 'stack',
      title: 'Our Core Solutions',
      blocks: [
        {
          type: 'cards', cols: 3,
          items: [
            { icon: Users, title: 'AI Sales & Marketing CRM', text: 'Leads, contacts, deals and customers in one CRM.' },
            { icon: Workflow, title: 'Marketing Automation', text: 'Emails, journeys and follow-ups that run on their own.' },
            { icon: Search, title: 'SEO & Marketing Insights', text: 'Rankings, traffic and campaign results in one view.' },
            { icon: Network, title: 'LinkedIn Lead Generation', text: 'Automated outreach, messages and follow-ups.' },
            { icon: Share2, title: 'Facebook & Social Media', text: 'Social campaigns and engagement in one place.' },
            { icon: BrainCircuit, title: 'AI Sales Intelligence', text: 'Lead scores, sentiment and deal predictions.' },
            { icon: ChartColumn, title: 'Analytics & Reporting', text: 'Live dashboards for sales, marketing and revenue.' },
          ],
        },
      ],
    },
    {
      id: 'stop-losing-leads', nav: 'Stop losing leads', tone: 'dark', layout: 'split',
      title: 'Stop Losing Leads. Start Growing Faster.',
      text: 'Automation, one shared customer record and clear reports fix these leaks.',
      blocks: [
        { type: 'checklist', title: 'Why leads usually get lost', cols: 1, cross: true, items: ['Slow follow-up', 'Customer details spread across tools', 'Campaigns not tracked', 'No clear view of deals', 'No automatic nurturing'] },
      ],
    },
    {
      id: 'growth', nav: 'Built for growth', tone: 'white', layout: 'split',
      title: 'Built for Growth',
      text: 'For startups, small businesses, sales teams, agencies and large companies.',
      blocks: [
        { type: 'checklist', title: 'Use it to', cols: 2, items: ['Get more leads', 'Convert more leads', 'Automate campaigns', 'Build stronger relationships', 'Make sales teams faster', 'Improve SEO', 'Grow LinkedIn and social outreach', 'Measure sales and marketing ROI'] },
      ],
    },
  ],
  cta: {
    title: 'Stop losing opportunities. Start converting more leads.',
    buttons: ['Book a free demo', 'Talk to sales'],
  },
}

export const pages = { features, aiSales, salesIntelligence, marketingAi, solutions, about }
