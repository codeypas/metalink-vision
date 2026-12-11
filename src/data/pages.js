// Copy for the Features-menu pages. Text mirrors the live metalink.vision pages
// (/features, /ai-sales, /ai-sales-intelligence, /marketing-ai, /solutions, /about).
// Each page is: hero → sections (made of "blocks") → closing banner → contact form.
//
// Block types (rendered by components/page/PageBlock.vue):
//   text · statement · checklist · chips · cards · flow · temps · pairs
//   callout · timeline · problems · compare · buttons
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
/* Features menu (header dropdown)                                     */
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
    title: 'Features — AI CRM, Marketing & Sales Intelligence | MetaLink Vision',
    description: 'Explore MetaLink Vision features: AI-powered CRM, marketing automation, sales intelligence, analytics, and end-to-end revenue management in one platform.',
  },
  interest: 'Full platform overview',
  hero: {
    eyebrow: 'Platform Features',
    title: 'Everything Your Business Needs to Automate, Scale, and Grow Faster',
    text: 'METALINK VISION combines AI-powered CRM, sales automation, marketing intelligence, customer engagement, and analytics into one unified platform. Streamline operations, improve productivity, and drive sustainable revenue growth with intelligent automation, all in one platform.',
    image: '/images/crm-dashboard-analytics.png',
    imageAlt: 'METALINK VISION CRM analytics with pipeline, lead sources, revenue trend and conversion funnel',
    frame: 'METALINK VISION CRM · Analytics',
  },
  sections: [
    {
      id: 'crm', nav: 'AI Sales CRM', tone: 'white', layout: 'stack',
      title: 'AI-Powered Lead Management',
      text: 'Transform leads into loyal customers with an intelligent CRM built to streamline sales, automate workflows, and strengthen customer relationships. Manage your entire customer journey from one centralized platform.',
      more: { label: 'Explore AI Sales CRM', to: '/ai-sales' },
      blocks: [
        {
          type: 'cards', title: 'CRM Features', cols: 4,
          items: [
            { icon: UserRound, title: 'Lead & Contact Management', text: 'Capture, organize, and manage leads, contacts, and customer information from one centralized platform. Keep every customer interaction, activity, and opportunity connected.' },
            { icon: Target, title: 'Opportunity Tracking', text: 'Track every sales opportunity from initial interest to closed deal. Understand where each opportunity stands and what action is needed next.' },
            { icon: Zap, title: 'Sales Automation', text: 'Automate follow-ups, reminders, tasks, notifications, and sales workflows so your team can spend more time selling and less time managing routine activities.' },
            { icon: CalendarClock, title: 'Appointment Scheduling', text: 'Schedule meetings, demos, consultations, and follow-ups with automated reminders to keep your sales process moving and reduce missed opportunities.' },
            { icon: SquareKanban, title: 'Pipeline Management', text: 'Get complete visibility across your sales pipeline. Track deal progression, identify bottlenecks, monitor pipeline value, and understand which opportunities need attention.' },
            { icon: Gauge, title: 'AI Lead Scoring', text: 'Automatically identify high-potential leads using AI-powered scoring. Help sales teams prioritize the leads most likely to convert and focus their time where it matters most.' },
            { icon: BrainCircuit, title: 'AI Sales Intelligence', text: 'Go beyond CRM data. Analyze customer interactions, buying signals, deal activity, and engagement to identify risks, opportunities, and the next best action for your sales team.' },
            { icon: TrendingUp, title: 'Revenue Forecasting', text: 'Understand future revenue with intelligent forecasting. Track pipeline performance, deal probability, sales targets, and expected revenue to support better business decisions.' },
          ],
        },
      ],
    },
    {
      id: 'marketing', nav: 'Marketing AI', tone: 'tint', layout: 'stack',
      title: 'Marketing AI Platform',
      text: 'Accelerate business growth with AI-powered marketing automation, content creation, campaign management, and performance analytics—all from one intelligent platform.',
      more: { label: 'Explore Marketing AI', to: '/marketing-ai' },
      blocks: [
        {
          type: 'cards', title: 'Marketing AI Features', cols: 2, compact: true,
          items: [
            { icon: Search, title: 'SEO & Marketing Intelligence', text: 'Monitor search visibility, website performance, rankings, traffic, campaigns, and customer acquisition metrics with actionable marketing intelligence.' },
            { icon: PenLine, title: 'AI Content Creation', text: 'Create high-quality blogs, landing pages, emails, ad copy, social media content, and marketing campaigns faster with AI-powered content generation.' },
            { icon: Workflow, title: 'Marketing Automation', text: 'Automate lead nurturing, customer journeys, email campaigns, follow-ups, segmentation, and engagement workflows to keep prospects moving toward conversion.' },
            { icon: Mail, title: 'Email Marketing', text: 'Create, personalize, schedule, and automate targeted email campaigns. Use customer data and engagement insights to deliver more relevant communications.' },
            { icon: CalendarDays, title: 'Events Management', text: 'Plan and manage webinars, events, demos, conferences, and customer activities from one platform. Track registrations, engagement, attendance, and follow-up opportunities.' },
            { icon: Network, title: 'LinkedIn Outreach Automation', text: 'Build professional connections and generate qualified B2B opportunities through automated outreach, messaging, follow-ups, and engagement workflows.' },
            { icon: ChartPie, title: 'Marketing Analytics & Attribution', text: 'Measure campaign performance, identify lead sources, track conversions, and understand which marketing activities contribute to revenue.' },
            { icon: SlidersHorizontal, title: 'Campaign Performance Optimization', text: 'Analyze marketing performance across channels, identify underperforming campaigns, and discover opportunities to improve engagement, conversions, and ROI.' },
            { icon: Route, title: 'Customer Journey Tracking', text: 'Track customer interactions across multiple touchpoints — from the first visit or enquiry through engagement, conversion, and beyond.' },
            { icon: Lightbulb, title: 'AI-Powered Growth Insights', text: 'Turn marketing data into intelligent recommendations. Identify trends, discover growth opportunities, and understand what actions can improve marketing performance.' },
          ],
        },
      ],
    },
    {
      id: 'intelligence', nav: 'Sales Intelligence', tone: 'dark', layout: 'stack',
      label: 'AI Sales Intelligence & Analytics',
      title: 'Turn Data into Revenue with AI-Powered Sales Intelligence',
      text: 'Unlock predictive insights, improve sales performance, forecast revenue, and make smarter business decisions with advanced AI analytics designed to maximize growth and profitability.',
      more: { label: 'Explore AI Sales Intelligence', to: '/ai-sales-intelligence' },
      blocks: [
        {
          type: 'cards', cols: 4,
          items: [
            { icon: Gauge, title: 'AI Lead Scoring', text: 'Identify and prioritize high-value prospects using intelligent lead scoring based on engagement, behavior, and buying intent.' },
            { icon: Smile, title: 'Customer Sentiment Analysis', text: 'Understand customer emotions and engagement levels through AI-powered conversation and interaction analysis.' },
            { icon: Percent, title: 'Win Probability Prediction', text: 'Predict deal success and focus sales efforts on opportunities with the highest conversion potential.' },
            { icon: ShieldAlert, title: 'AI Objection Detection', text: 'Identify common sales barriers, customer concerns, and competitive risks before they impact deal outcomes.' },
            { icon: Compass, title: 'Next-Best Action Recommendations', text: 'Receive intelligent suggestions that help sales teams improve engagement, follow-ups, and conversion rates.' },
            { icon: ChartNoAxesCombined, title: 'Advanced Analytics & Reporting', text: 'Track sales performance, customer engagement, pipeline health, and business growth with interactive dashboards and reports.' },
            { icon: TrendingUp, title: 'Revenue Forecasting', text: 'Forecast future revenue, monitor pipeline value, and make data-driven decisions with confidence.' },
            { icon: Sprout, title: 'Business Growth Intelligence', text: 'Leverage AI-driven insights to improve sales performance, increase productivity, optimize strategies, and accelerate revenue growth.' },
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
    title: 'AI-Powered Sales CRM — MetaLink Vision',
    description: 'MetaLink Vision AI-powered Sales CRM: capture leads, qualify prospects, manage contacts and opportunities, automate follow-ups, and convert pipeline into revenue.',
  },
  interest: 'AI Sales CRM',
  hero: {
    eyebrow: 'AI Sales',
    title: 'Turn Leads, Conversations and Opportunities Into Revenue',
    text: 'MetaLink Vision is an AI-powered Sales CRM designed to help businesses capture leads, qualify prospects, manage customer relationships, track opportunities and make smarter revenue decisions.',
    image: '/images/crm-dashboard.png',
    imageAlt: 'METALINK VISION CRM dashboard showing leads, opportunities, pipeline and AI insights',
    frame: 'METALINK VISION CRM · Sales',
  },
  sections: [
    {
      id: 'overview', nav: 'Overview', tone: 'white', layout: 'split',
      title: 'Bring your leads, contacts, companies, conversations, activities, opportunities and sales pipeline together in one intelligent CRM.',
      blocks: [
        {
          type: 'checklist', title: 'With AI-powered sales intelligence, MetaLink Vision helps your sales team know:', cols: 2,
          items: ['Who to contact', 'When to follow up', 'Which opportunities need attention', 'What happened in previous conversations', 'What action should happen next', 'Which meetings need to be scheduled', 'Which tasks are overdue', 'Where revenue opportunities may be at risk'],
        },
        { type: 'statement', text: 'Capture. Qualify. Engage. Convert. Grow.' },
        { type: 'flow', items: ['Lead', 'Qualification', 'Contact', 'Company', 'Opportunity', 'Revenue', 'AI Insights'] },
        { type: 'buttons', items: [{ label: 'Book a Demo', primary: true }, { label: 'Explore the Platform', to: '/features' }] },
      ],
    },
    {
      id: 'capture', nav: 'Lead capture', tone: 'tint', layout: 'split',
      title: 'Capture Every Sales Opportunity',
      text: [
        'Bring leads into one central sales workspace from your website, landing pages, contact forms, social media, email, WhatsApp, phone, campaigns, CSV imports, APIs and manual entry.',
        'Every lead is automatically tracked with a unique Lead ID and can move through the complete sales lifecycle without losing valuable information.',
      ],
      blocks: [
        { type: 'chips', items: ['Website', 'Landing pages', 'Contact forms', 'Social media', 'Email', 'WhatsApp', 'Phone', 'Campaigns', 'CSV imports', 'APIs', 'Manual entry'] },
        { type: 'callout', title: 'One Place for Every Lead', text: 'Instead of managing leads across spreadsheets, emails, messaging platforms and disconnected systems, your sales team gets one central workspace to manage every enquiry.' },
        {
          type: 'checklist', title: 'Lead Management', cols: 2,
          items: ['Automatic lead capture', 'Lead source tracking', 'Duplicate detection', 'Lead enrichment', 'Lead ownership', 'Lead status management', 'Lead scoring', 'Lead temperature', 'Buying intent', 'Activity history', 'Follow-up tracking', 'AI recommendations', 'Automated task creation'],
        },
      ],
    },
    {
      id: 'scoring', nav: 'Lead scoring', tone: 'white', layout: 'stack',
      label: 'AI Lead Scoring & Buying Intelligence',
      title: 'Know Which Leads Deserve Attention',
      text: [
        'Not every lead has the same potential.',
        'MetaLink Vision analyses customer information, engagement and buying behaviour to calculate Lead Score, Lead Temperature and Buying Intent.',
      ],
      blocks: [
        {
          type: 'checklist', title: 'AI Evaluates', cols: 3, half: true,
          items: ['Customer profile and job title', 'Company size and industry', 'Website behaviour', 'Email engagement', 'Form submissions', 'Demo requests', 'Pricing-page activity', 'Previous conversations', 'Buying signals', 'Customer fit', 'Engagement history'],
        },
        {
          type: 'temps', title: 'Your sales team can quickly identify:', half: true,
          items: [
            { level: 'HOT', text: 'High purchase potential' },
            { level: 'WARM', text: 'Showing meaningful interest' },
            { level: 'COLD', text: 'Low current buying intent' },
          ],
        },
        { type: 'text', texts: ['But MetaLink Vision goes beyond displaying a score.'] },
        { type: 'callout', title: 'AI Explains Why the Lead Matters', text: "Instead of simply showing a number, AI can highlight the signals behind the lead's current priority and suggest what your salesperson should do next.", half: true },
        { type: 'callout', label: 'Recommended Action', title: 'Contact this lead today and offer a 15-minute product demonstration.', ai: true, half: true },
        { type: 'statement', text: "The CRM doesn't just tell your sales team what happened. It helps tell them what to do next." },
      ],
    },
    {
      id: 'contacts', nav: 'Contacts', tone: 'tint', layout: 'split',
      label: '360° Contact Management',
      title: 'Know Every Contact. Strengthen Every Relationship.',
      text: 'Get a complete 360° view of every contact—from communication history and opportunities to engagement and AI insights.',
      blocks: [
        { type: 'chips', title: 'Track Everything in One Place', items: ['Emails', 'Calls', 'Meetings', 'Tasks', 'Notes', 'Opportunities', 'Follow-ups', 'Engagement'] },
        { type: 'text', texts: ['See the complete relationship history before your salesperson makes the next call or schedules the next meeting.'] },
        { type: 'callout', title: 'AI Contact Intelligence', text: 'AI analyses engagement, relationship strength, sentiment and buying intent to recommend the next best action.' },
        { type: 'callout', label: 'Next Best Action', title: 'Follow up with the decision-maker after the proposal discussion and schedule a product review meeting this week.', ai: true },
      ],
    },
    {
      id: 'qualification', nav: 'Qualification', tone: 'white', layout: 'stack',
      label: 'Intelligent Lead Qualification',
      title: 'Turn Potential Leads Into Qualified Opportunities',
      text: [
        'Stop relying on spreadsheets and disconnected notes to qualify prospects.',
        'MetaLink Vision combines AI pre-qualification with salesperson expertise to help teams make faster and more consistent qualification decisions. AI analyses available customer and company information before the salesperson begins the qualification process.',
      ],
      blocks: [
        {
          type: 'checklist', title: 'Qualification Intelligence', note: 'Sales teams can review:', cols: 2, half: true,
          items: ['Customer needs', 'Pain points', 'Budget', 'Decision-making authority', 'Purchase timeline', 'Company fit', 'Buying intent', 'Expected outcome', 'Estimated deal value', 'Key stakeholders', 'Current solution', 'Competitors', 'Industry', 'Company size'],
          footer: 'AI provides recommendations while the salesperson remains in control.',
        },
        {
          type: 'pairs', title: 'Qualification Outcomes', half: true,
          items: [
            { from: 'Qualified', to: 'Create or update Contact, Company and Opportunity' },
            { from: 'Nurture', to: 'Schedule future follow-up and continue engagement' },
            { from: 'Disqualified', to: 'Close the lead with a clear reason' },
            { from: 'Needs Review', to: 'Send back to sales for further assessment' },
          ],
        },
        { type: 'callout', title: 'Smarter Qualification. Better Opportunities.', text: 'Help your sales team spend more time on prospects with genuine potential to become customers.', half: true },
        { type: 'callout', label: 'Meeting Recommendations', title: 'Schedule a product demonstration with the decision-maker.', text: 'When AI identifies a strong buying signal, it can recommend an action. The salesperson can then take the recommended action and continue the opportunity.', ai: true, half: true },
      ],
    },
    {
      id: 'opportunities', nav: 'Opportunities', tone: 'dark', layout: 'stack',
      label: 'Sales Opportunity Management',
      title: 'Manage Every Opportunity From First Contact to Closed Deal',
      text: 'Turn qualified leads into structured sales opportunities and manage the entire pipeline from one workspace.',
      blocks: [
        { type: 'flow', title: 'Configurable Sales Pipeline', items: ['New Opportunity', 'Discovery', 'Qualified', 'Demo/Meeting', 'Proposal', 'Negotiation', 'Verbal Commit', 'Won/Lost'] },
        { type: 'checklist', title: 'Track', cols: 3, half: true, items: ['Deal value', 'Sales stage', 'Probability', 'Expected close date', 'Opportunity owner', 'Activities', 'Follow-ups', 'Meetings', 'Notes', 'Documents', 'AI insights', 'Buying signals', 'Deal risks'] },
        { type: 'checklist', title: 'AI Opportunity Intelligence', note: 'AI can help identify:', cols: 1, half: true, items: ['Opportunities requiring attention', 'Inactive deals', 'Missing follow-ups', 'Buying signals', 'Customer objections', 'Deal risks', 'Recommended next actions'] },
      ],
    },
    {
      id: 'follow-ups', nav: 'Follow-ups', tone: 'white', layout: 'stack',
      label: 'Follow-Up Management',
      title: 'Keep Every Opportunity Moving',
      text: [
        'Sales opportunities can stall when follow-ups are missed.',
        'MetaLink Vision provides a central follow-up workspace for sales teams to manage:',
      ],
      blocks: [
        {
          type: 'cards', cols: 4, small: true,
          items: [
            { icon: CalendarCheck, title: 'Today', text: 'Activities that need attention now.' },
            { icon: AlarmClock, title: 'Overdue', text: 'Follow-ups that have passed their due date.' },
            { icon: CalendarClock, title: 'Upcoming', text: 'Future activities that need preparation.' },
            { icon: Sparkles, title: 'AI Priority', text: 'Activities that may require additional attention based on lead, contact and opportunity signals.' },
          ],
        },
        { type: 'statement', text: 'Give your team a clear path from first conversation to final decision.', small: true },
      ],
    },
    {
      id: 'activity', nav: 'Activity', tone: 'tint', layout: 'split',
      label: 'Sales Activity Management',
      title: 'Every Interaction Becomes Part of the Customer Story',
      text: 'Keep your entire sales activity history connected to the customer record.',
      blocks: [
        { type: 'chips', title: 'Track', items: ['Calls', 'Emails', 'Meetings', 'Tasks', 'Notes', 'WhatsApp conversations', 'Follow-ups', 'Proposals', 'Documents', 'Status changes', 'Opportunity activity'] },
        { type: 'text', texts: ['Your team can see the full context before taking the next action.'] },
      ],
    },
    {
      id: 'next-best-action', nav: 'Next-best action', tone: 'white', layout: 'stack',
      label: 'AI Next-Best Action',
      title: 'Know What To Do Next',
      text: [
        'Traditional CRM systems often show salespeople what happened. MetaLink Vision is designed to go one step further.',
        'AI analyses available sales signals and recommends potential next actions.',
      ],
      blocks: [
        {
          type: 'pairs', title: 'Examples', grid: true,
          items: [
            { from: 'Lead is highly engaged', to: 'Contact the lead today' },
            { from: 'Pricing page viewed repeatedly', to: 'Offer a product demonstration' },
            { from: 'Proposal sent with no response', to: 'Schedule a follow-up' },
            { from: 'Customer raised an objection', to: 'Address the objection before progressing' },
            { from: 'Opportunity has been inactive', to: 'Review and re-engage' },
            { from: 'Decision-maker identified', to: 'Schedule a meeting with the stakeholder' },
          ],
        },
        { type: 'flow', title: 'From Data to Action', items: ['CRM Data', 'AI Analysis', 'Recommendation', 'Task', 'Reminder', 'Sales Action'] },
      ],
    },
    {
      id: 'automation', nav: 'Automation', tone: 'tint', layout: 'split',
      label: 'Sales Automation',
      title: 'Automate the Repetitive. Focus on the Revenue.',
      text: 'MetaLink Vision helps automate routine sales administration so salespeople can spend more time engaging customers.',
      blocks: [
        {
          type: 'checklist', title: 'Automate', cols: 2,
          items: ['Lead assignment', 'Lead scoring', 'Lead temperature', 'Task creation', 'Follow-up reminders', 'Meeting reminders', 'Status updates', 'Opportunity updates', 'Call summaries', 'Conversation insights', 'Post-meeting actions', 'Sales notifications', 'Customer activity tracking'],
          footer: 'Automation helps create a consistent sales process while keeping salespeople in control.',
        },
      ],
    },
    {
      id: 'revenue', nav: 'Revenue', tone: 'white', layout: 'split',
      label: 'Revenue Intelligence',
      title: 'Turn Sales Activity Into Revenue Insights',
      text: 'Bring your sales data together to understand what is happening across your pipeline.',
      blocks: [
        { type: 'checklist', title: 'Track', cols: 2, items: ['Total leads', 'New leads', 'Hot leads', 'Qualified leads', 'Open opportunities', 'Pipeline value', 'Revenue won', 'Deals closing this month', 'Conversion rate', 'Win rate', 'Overdue follow-ups', 'Sales activities', 'Target vs achievement'] },
        { type: 'callout', title: 'AI Sales Insights', text: 'AI can highlight patterns across your sales data and surface areas that may require attention.' },
        { type: 'statement', text: 'More visibility. Better follow-up. Smarter sales execution.', small: true },
      ],
    },
    {
      id: 'journey', nav: 'Sales journey', tone: 'tint', layout: 'split',
      label: 'From Lead to Revenue',
      title: 'One Intelligent Sales Journey',
      text: 'MetaLink Vision connects every stage of the customer journey.',
      blocks: [
        {
          type: 'timeline',
          items: [
            { title: 'Lead', text: 'Capture every enquiry' },
            { title: 'Qualification', text: 'Understand customer needs and buying intent' },
            { title: 'Contact', text: 'Build a complete relationship profile' },
            { title: 'Company', text: 'Understand the organisation behind the contact' },
            { title: 'Conversation', text: 'Capture calls, emails and meetings' },
            { title: 'AI Analysis', text: 'Extract insights, objections, sentiment and buying signals' },
            { title: 'Task', text: 'Automatically identify the next action' },
            { title: 'Follow-Up', text: 'Stay connected at the right time' },
            { title: 'Meeting', text: 'Turn interest into meaningful conversations' },
            { title: 'Opportunity', text: 'Manage the deal through the pipeline' },
            { title: 'Revenue', text: 'Track won business and sales performance' },
            { title: 'AI Insights', text: 'Continuously identify opportunities to improve sales execution' },
          ],
        },
      ],
    },
    {
      id: 'why', nav: 'Why MetaLink', tone: 'dark', layout: 'stack',
      label: 'Why MetaLink Vision?',
      title: 'More Than a CRM. An Intelligent Sales Operating System.',
      text: 'MetaLink Vision brings together CRM, sales automation and AI sales intelligence in one connected platform.',
      blocks: [
        {
          type: 'cards', cols: 4, small: true,
          items: [
            { icon: Inbox, title: 'Capture', text: 'Bring every lead into one central workspace.' },
            { icon: Eye, title: 'Understand', text: 'Build a complete view of customers, conversations and buying behaviour.' },
            { icon: ListOrdered, title: 'Prioritise', text: 'Identify leads and opportunities requiring attention.' },
            { icon: Zap, title: 'Automate', text: 'Create tasks, reminders and follow-ups automatically.' },
            { icon: MessagesSquare, title: 'Engage', text: 'Help sales teams know when and how to contact prospects.' },
            { icon: Handshake, title: 'Convert', text: 'Move qualified opportunities through a structured sales pipeline.' },
            { icon: TrendingUp, title: 'Grow', text: 'Use sales intelligence to continuously improve revenue performance.' },
          ],
        },
      ],
    },
  ],
  cta: {
    label: "Your CRM Shouldn't Just Store Sales Data.",
    title: 'It Should Help Your Team Act on It.',
    text: [
      'MetaLink Vision connects people, conversations, activities, opportunities and AI intelligence into one sales workflow.',
      'From the moment a lead enters your business to the moment an opportunity becomes revenue, every important action can be tracked, automated and intelligently connected.',
    ],
    tagline: 'Capture. Qualify. Engage. Follow Up. Meet. Convert. Grow.',
    buttons: ['Book a Demo', { label: 'Explore MetaLink Vision', to: '/features' }],
  },
}

/* ------------------------------------------------------------------ */
/* /ai-sales-intelligence                                              */
/* ------------------------------------------------------------------ */
const salesIntelligence = {
  meta: {
    title: 'AI Sales Intelligence & Analytics — MetaLink Vision',
    description: 'Turn data into revenue with MetaLink Vision AI Sales Intelligence: predictive scoring, sentiment, objections, win probability, reporting, and revenue intelligence dashboards.',
  },
  interest: 'AI Sales Intelligence',
  hero: {
    eyebrow: 'AI Sales Intelligence & Analytics',
    title: 'Turn Data into Revenue with AI-Powered Sales Intelligence',
    text: 'MetaLink Vision’s AI Sales Intelligence & Analytics platform helps businesses make smarter decisions, prioritize high-value opportunities, and accelerate revenue growth through advanced artificial intelligence and real-time business insights.',
    image: '/images/sales-intelligence-briefing.png',
    imageAlt: 'METALINK VISION sales intelligence briefing with revenue, forecast, pipeline and win rate',
    frame: 'METALINK VISION · Sales intelligence',
    after: 'By combining predictive AI with powerful analytics, sales and leadership teams gain complete visibility into customer behavior, pipeline performance, revenue forecasts, and conversion opportunities.',
  },
  sections: [
    {
      id: 'intelligence', nav: 'AI Sales Intelligence', tone: 'white', layout: 'stack',
      title: 'AI Sales Intelligence',
      text: 'Empower your sales team with intelligent insights that help identify the right prospects, predict deal outcomes, and maximize conversion rates.',
      blocks: [
        {
          type: 'cards', title: 'AI-Powered Capabilities', cols: 3,
          items: [
            { icon: Gauge, title: 'AI Lead Scoring', text: 'Automatically identify and prioritize the most promising leads based on customer behavior, engagement history, demographics, and buying signals.' },
            { icon: Smile, title: 'Customer Sentiment Analysis', text: 'Analyze customer conversations, emails, messages, and interactions to understand buyer intent and engagement levels.' },
            { icon: ShieldAlert, title: 'AI Objection Detection', text: 'Detect pricing concerns, competitor mentions, purchasing barriers, and potential risks before they impact deal success.' },
            { icon: Percent, title: 'Win Probability Prediction', text: 'Use machine learning models to forecast the likelihood of closing opportunities and focus efforts on high-potential deals.' },
            { icon: Compass, title: 'Next-Best Action Recommendations', text: 'Receive intelligent recommendations on follow-ups, engagement strategies, and actions that improve sales outcomes.' },
            { icon: TrendingUp, title: 'Revenue Forecasting', text: 'Predict future revenue based on pipeline health, deal progression, and historical performance trends.' },
          ],
        },
        { type: 'checklist', title: 'Business Benefits', cols: 3, tinted: true, items: ['Smarter lead prioritization', 'Faster sales decisions', 'Improved forecasting accuracy', 'Higher win rates', 'Reduced sales cycle length', 'Increased revenue growth'] },
      ],
    },
    {
      id: 'analytics', nav: 'Analytics & Reporting', tone: 'tint', layout: 'split',
      title: 'Advanced Analytics & Reporting',
      text: 'Gain complete visibility into your sales and marketing performance with real-time dashboards, interactive reports, and actionable business intelligence.',
      blocks: [
        { type: 'checklist', title: 'Reporting Modules', cols: 2, items: ['Lead Performance Reports', 'Sales Performance Reports', 'Revenue Analytics', 'Marketing Performance Reports', 'Conversion Reports', 'Team Performance Reports', 'Customer Engagement Reports', 'Pipeline Analysis Reports'] },
        { type: 'chips', title: 'Real-Time Dashboard Metrics', items: ['Total Leads Generated', 'Qualified Leads', 'Pipeline Value', 'Revenue Generated', 'Conversion Rates', 'Customer Acquisition Cost (CAC)', 'Cost Per Lead (CPL)', 'Return on Investment (ROI)', 'Sales Team Performance', 'Opportunity Forecasting', 'Customer Engagement Metrics'] },
      ],
    },
    {
      id: 'revenue', nav: 'Revenue Intelligence', tone: 'white', layout: 'split',
      title: 'Revenue Intelligence',
      text: 'Track, forecast, and optimize revenue across your entire sales and marketing operation.',
      blocks: [
        { type: 'checklist', title: 'Revenue Analytics Features', cols: 2, items: ['Revenue Tracking', 'Sales Forecasting', 'Opportunity Valuation', 'Profitability Analysis', 'Revenue Attribution', 'Performance Monitoring', 'Growth Trend Analysis', 'Business Health Metrics'] },
        { type: 'callout', text: 'With real-time revenue intelligence, leadership teams can make confident decisions backed by accurate data and predictive insights.' },
      ],
    },
    {
      id: 'insights', nav: 'Business Insights', tone: 'tint', layout: 'split',
      title: 'Actionable Business Insights',
      text: 'Transform complex data into clear, actionable insights that help teams improve performance and achieve business goals faster.',
      blocks: [
        { type: 'checklist', title: 'Insights Delivered', cols: 2, items: ['Lead Conversion Trends', 'Sales Funnel Performance', 'Customer Engagement Analysis', 'Marketing ROI Measurement', 'Forecast Accuracy Monitoring', 'Team Productivity Insights', 'Revenue Growth Opportunities', 'Customer Retention Metrics'] },
      ],
    },
    {
      id: 'why', nav: 'Why MetaLink', tone: 'dark', layout: 'split',
      title: 'Why Choose MetaLink Vision AI Sales Intelligence & Analytics?',
      text: 'MetaLink Vision combines advanced artificial intelligence, predictive sales analytics, and real-time business reporting into a single platform that helps organizations improve sales performance, increase forecasting accuracy, and drive sustainable revenue growth.',
      blocks: [
        { type: 'checklist', title: 'Key Advantages', cols: 2, items: ['AI Lead Scoring & Qualification', 'Predictive Deal Forecasting', 'AI Sentiment & Objection Analysis', 'Revenue Intelligence Dashboard', 'Real-Time Business Analytics', 'Sales & Marketing Performance Tracking', 'Conversion & ROI Measurement', 'Actionable Growth Insights'] },
      ],
    },
  ],
  cta: {
    title: 'Make Smarter Decisions. Close More Deals. Grow Revenue',
    text: 'with MetaLink Vision AI Sales Intelligence & Analytics.',
    buttons: ['Book a free demo', 'Talk to sales'],
  },
}

/* ------------------------------------------------------------------ */
/* /marketing-ai                                                       */
/* ------------------------------------------------------------------ */
const marketingAi = {
  meta: {
    title: 'Marketing AI Platform — MetaLink Vision',
    description: 'Accelerate marketing growth with MetaLink Vision Marketing AI: automation, SEO intelligence, AI content creation, LinkedIn outreach, and attribution analytics in one platform.',
  },
  interest: 'Marketing AI',
  hero: {
    eyebrow: 'Marketing AI Platform',
    title: 'Accelerate Marketing Growth with AI-Powered Automation',
    text: 'MetaLink Vision’s Marketing AI Platform helps businesses attract, engage, and convert customers through intelligent automation, personalized campaigns, content creation, and real-time marketing insights.',
    image: '/images/marketing-ai-dashboard.png',
    imageAlt: 'METALINK VISION Marketing AI workspace with next best actions and module progress',
    frame: 'METALINK VISION · Marketing AI',
    after: 'From email marketing and customer journeys to SEO performance and LinkedIn outreach, MetaLink Vision brings all your marketing activities into one unified platform designed to maximize growth and ROI.',
  },
  sections: [
    {
      id: 'automation', nav: 'Automation', tone: 'white', layout: 'split',
      title: 'Marketing Automation',
      text: 'Create, automate, and optimize marketing campaigns across multiple channels from a single dashboard. Deliver personalized customer experiences at scale while reducing manual effort.',
      blocks: [
        { type: 'checklist', title: 'Key Features', cols: 2, items: ['Email Marketing Automation', 'Lead Nurturing Campaigns', 'Customer Journey Automation', 'Audience Segmentation', 'Personalized Messaging', 'Campaign Tracking & Attribution', 'Landing Page Tracking', 'Multi-Channel Marketing Workflows', 'Automated Follow-Up Sequences', 'Customer Engagement Automation'] },
        { type: 'checklist', title: 'Business Benefits', cols: 2, tinted: true, items: ['Increased lead engagement', 'Higher campaign ROI', 'Improved customer retention', 'Faster campaign execution', 'Better conversion performance', 'Reduced manual marketing tasks'] },
      ],
    },
    {
      id: 'seo', nav: 'SEO Intelligence', tone: 'tint', layout: 'split',
      title: 'SEO & Marketing Intelligence',
      text: 'Monitor your digital marketing performance and uncover opportunities to improve visibility, traffic, and conversions.',
      blocks: [
        { type: 'chips', title: 'Integrated Marketing Insights', items: ['Google Analytics 4 (GA4) Integration', 'Google Search Console Integration', 'Google Ads Tracking', 'Meta Ads Performance Monitoring', 'LinkedIn Campaign Analytics'] },
        { type: 'checklist', title: 'Intelligence Dashboard', cols: 2, items: ['Keyword Ranking Monitoring', 'Organic Traffic Analysis', 'Search Visibility Tracking', 'Campaign Performance Insights', 'Competitor Benchmarking', 'Conversion Attribution', 'Marketing ROI Measurement'] },
        { type: 'callout', text: 'Gain a complete understanding of what drives traffic, leads, and revenue so you can make smarter marketing decisions.' },
      ],
    },
    {
      id: 'content', nav: 'AI Content', tone: 'white', layout: 'split',
      title: 'AI Content Creation',
      text: 'Generate high-quality marketing content faster with AI-powered content tools designed to improve engagement and consistency across channels.',
      blocks: [
        { type: 'checklist', title: 'Content Capabilities', cols: 2, items: ['Blog Writing Assistance', 'Website Content Creation', 'SEO Content Generation', 'Marketing Copywriting', 'Product Descriptions', 'Landing Page Content', 'Email Campaign Content', 'Social Media Content Creation'] },
        { type: 'checklist', title: 'Benefits', cols: 2, tinted: true, items: ['Faster content production', 'Improved content consistency', 'Better SEO optimization', 'Increased audience engagement', 'Reduced content creation costs'] },
      ],
    },
    {
      id: 'linkedin', nav: 'LinkedIn Outreach', tone: 'tint', layout: 'split',
      title: 'LinkedIn Automation & Outreach',
      text: 'Scale your professional networking and lead generation efforts with intelligent LinkedIn engagement tools.',
      blocks: [
        { type: 'checklist', title: 'Features', cols: 2, items: ['Automated LinkedIn Messaging', 'Prospect Outreach Sequences', 'Connection Request Automation', 'Follow-Up Campaigns', 'Lead Engagement Tracking', 'LinkedIn Lead Management', 'Response Monitoring', 'Campaign Analytics'] },
        { type: 'checklist', title: 'Results', cols: 2, tinted: true, items: ['Increased prospect engagement', 'More qualified conversations', 'Improved lead generation', 'Higher outreach efficiency', 'Better relationship building'] },
      ],
    },
    {
      id: 'analytics', nav: 'Analytics', tone: 'white', layout: 'split',
      title: 'Marketing Analytics & Attribution',
      text: 'Measure the effectiveness of every marketing activity with comprehensive reporting and attribution insights.',
      blocks: [
        { type: 'checklist', title: 'Reporting & Analytics', cols: 2, items: ['Campaign Performance Reports', 'Lead Source Analysis', 'Conversion Tracking', 'Customer Journey Analytics', 'Marketing ROI Reporting', 'Attribution Modeling', 'Traffic & Engagement Metrics', 'Channel Performance Analysis'] },
        { type: 'chips', title: 'Key Metrics', items: ['Leads Generated', 'Conversion Rates', 'Cost Per Lead (CPL)', 'Return on Investment (ROI)', 'Customer Acquisition Cost (CAC)', 'Organic Traffic Growth', 'Campaign Revenue Attribution'] },
      ],
    },
    {
      id: 'why', nav: 'Why MetaLink', tone: 'dark', layout: 'split',
      title: 'Why Choose MetaLink Vision Marketing AI?',
      text: 'MetaLink Vision combines Marketing Automation, SEO Intelligence, AI Content Creation, LinkedIn Automation, and Advanced Analytics into a single platform that helps businesses generate more leads, improve engagement, optimize campaigns, and accelerate growth.',
      blocks: [
        { type: 'checklist', title: 'One Platform for Complete Marketing Success', cols: 2, items: ['Marketing Automation', 'Email Campaign Management', 'SEO & Search Intelligence', 'AI Content Generation', 'Blog & Website Content Creation', 'LinkedIn Outreach Automation', 'Campaign Analytics & Attribution', 'Real-Time Marketing Insights'] },
      ],
    },
  ],
  cta: {
    title: 'Automate Smarter. Create Better. Engage Faster.',
    text: 'Grow with MetaLink Vision Marketing AI.',
    buttons: ['Book a free demo', 'Talk to sales'],
  },
}

/* ------------------------------------------------------------------ */
/* /solutions                                                          */
/* ------------------------------------------------------------------ */
const solutions = {
  meta: {
    title: 'Problems We Solve — MetaLink Vision',
    description: 'Turn sales and marketing challenges into measurable growth. MetaLink Vision solves missed leads, forgotten follow-ups, manual CRM work, scattered tools, weak nurturing and unclear attribution.',
  },
  interest: 'Full platform overview',
  hero: {
    eyebrow: 'Problems We Solve',
    title: 'Sales Problems Shouldn’t Become Lost Revenue.',
    text: 'Businesses don’t usually lose opportunities because they lack leads.',
    image: '/images/marketing-ai-dashboard.png',
    imageAlt: 'METALINK VISION marketing and sales workspace',
    frame: 'METALINK VISION · Solutions',
  },
  sections: [
    {
      id: 'sales', nav: 'Sales problems', tone: 'white', layout: 'stack',
      title: 'Sales Problems We Solve',
      text: [
        'They lose them because leads get missed, follow-ups get forgotten, conversations get lost and sales teams don’t know what to do next.',
        'MetaLink Vision connects your entire sales process and uses AI to help your team turn everyday sales activity into meaningful action.',
      ],
      blocks: [
        {
          type: 'problems',
          items: [
            { icon: Inbox, title: 'Leads Are Getting Lost', text: 'Leads arrive from websites, email, social media, WhatsApp, phone calls and other channels—but managing them across different places makes it easy to miss opportunities.', solution: 'Bring every lead into one intelligent CRM and track it from first enquiry to conversion.' },
            { icon: ListOrdered, title: 'Sales Teams Don’t Know Which Leads to Prioritise', text: 'Salespeople often spend valuable time deciding which lead to call first.', solution: 'AI analyses lead activity, engagement, fit and buying signals to highlight priority leads and recommend the next action.' },
            { icon: BellRing, title: 'Follow-Ups Are Being Missed', text: 'A lead may be interested today but forgotten tomorrow. Missed follow-ups can slow down the entire sales cycle.', solution: 'Automated tasks, reminders and follow-up workflows help your team stay connected at the right time.' },
            { icon: FileText, title: 'Too Much Time Is Spent on CRM Administration', text: "Salespeople shouldn't spend their day updating records, writing notes and creating repetitive tasks.", solution: 'Automate CRM updates, task creation, reminders and follow-up activities so your team can focus more on selling.' },
            { icon: MessageSquareText, title: 'Valuable Information Is Lost in Sales Conversations', text: 'Important customer needs, objections, requirements and next steps can disappear after a call or meeting.', solution: 'AI analyses sales conversations, creates summaries and captures important insights for the CRM.' },
            { icon: History, title: 'Salespeople Forget What Happened Last Time', text: 'When customer history is spread across emails, calls, notes and different systems, preparing for the next conversation takes time.', solution: 'Give your team a complete 360° customer view with conversations, activities, opportunities and relationship history in one place.' },
            { icon: Snowflake, title: 'Opportunities Go Cold', text: 'Deals can remain inactive for days or weeks without anyone noticing.', solution: 'Track opportunity activity, follow-ups and deal signals while AI highlights opportunities that may need attention.' },
            { icon: Compass, title: 'Sales Teams Don’t Know What to Do Next', text: 'Traditional CRM systems often show what happened—but leave the salesperson to decide what happens next.', solution: 'AI turns customer and sales data into next-best-action recommendations.', tags: ['Call', 'Follow up', 'Schedule a meeting', 'Send a proposal', 'Re-engage'] },
            { icon: Database, title: 'Sales Data Doesn’t Become Sales Intelligence', text: 'Businesses collect huge amounts of CRM data but often struggle to turn it into useful decisions.', solution: 'Connect leads, conversations, activities and opportunities with AI-powered sales intelligence to uncover actionable insights.' },
            { icon: Unplug, title: 'Sales Processes Are Disconnected', text: 'When lead management, communication, tasks, meetings and opportunities operate separately, the customer journey becomes fragmented.', solution: 'Connect the entire journey in one intelligent workflow:', flow: ['Lead', 'Qualification', 'Contact', 'Conversation', 'Task', 'Follow-Up', 'Meeting', 'Opportunity', 'Revenue'] },
          ],
        },
      ],
    },
    {
      id: 'act', nav: 'Act intelligently', tone: 'dark', layout: 'split',
      title: 'Stop Managing Sales Manually. Start Acting Intelligently.',
      text: 'MetaLink Vision helps businesses reduce the gaps between lead capture, customer engagement, follow-up and revenue.',
      blocks: [
        {
          type: 'compare',
          columns: [
            { title: 'Less', items: ['Less chasing.', 'Less manual work.', 'Less missed follow-ups.'] },
            { title: 'More', items: ['More visibility.', 'More organised sales activity.', 'More intelligent actions.'] },
          ],
        },
        { type: 'statement', text: 'One CRM. One Sales Process. One Clear View of What Happens Next.', small: true },
        { type: 'buttons', items: [{ label: 'Book a Demo', primary: true }] },
      ],
    },
    {
      id: 'marketing', nav: 'Marketing problems', tone: 'white', layout: 'stack',
      label: 'Marketing Problems We Solve',
      title: 'Turn Marketing Challenges Into Measurable Growth',
      text: [
        'Marketing teams often use multiple tools for campaigns, content, SEO, social outreach and analytics. The result can be scattered data, repetitive work, inconsistent content and limited visibility into what actually drives revenue.',
        'MetaLink Vision brings marketing activities together and uses AI and automation to help teams work smarter, engage customers faster and make better marketing decisions.',
      ],
      blocks: [
        {
          type: 'problems',
          items: [
            { icon: Layers, title: 'Marketing Activities Are Scattered Across Too Many Tools', text: 'Email, SEO, analytics, social media, campaigns and customer data often live in separate platforms.', solution: 'Bring your core marketing activities and insights into one connected marketing workspace.' },
            { icon: Hand, title: 'Too Much Marketing Work Is Still Manual', text: 'Creating campaigns, sending follow-ups, segmenting audiences and monitoring performance can consume valuable time.', solution: 'Automate repetitive marketing workflows so your team can focus on strategy, creativity and growth.' },
            { icon: Sprout, title: 'Leads Are Generated but Not Properly Nurtured', text: 'Businesses may capture leads but fail to consistently engage them after the first interaction.', solution: 'Build automated nurturing journeys, personalised messaging and follow-up sequences that keep prospects engaged.' },
            { icon: PenLine, title: 'Marketing Content Takes Too Long to Create', text: 'Producing blogs, emails, landing pages, website copy and social content consistently requires significant effort.', solution: 'Use AI-powered content creation to accelerate content production while maintaining consistency and marketing relevance.' },
            { icon: Search, title: 'SEO Performance Is Difficult to Understand', text: 'Marketing teams often struggle to connect rankings, traffic, search visibility and conversions.', solution: 'Bring SEO and search performance insights together so your team can identify opportunities and monitor progress.' },
            { icon: ChartPie, title: "You Don't Know Which Marketing Channels Drive Revenue", text: "Traffic and engagement numbers alone don't tell the complete story.", solution: 'Connect campaign activity, lead sources, conversions and revenue to provide clearer marketing performance and attribution insights.' },
            { icon: UserCog, title: 'Campaigns Are Not Personalised Enough', text: 'Sending the same message to every customer can reduce engagement and limit campaign effectiveness.', solution: 'Use audience segmentation and customer data to create more relevant, personalised marketing journeys.' },
            { icon: Eye, title: 'Marketing Teams Lack Real-Time Visibility', text: 'Without a connected view of campaigns, leads, traffic and conversions, decisions can become reactive.', solution: 'Give your team a central marketing intelligence dashboard with performance metrics and actionable insights.' },
            { icon: Link2, title: 'Marketing and Sales Data Are Disconnected', text: "When marketing activity isn't connected to CRM and sales outcomes, it's difficult to understand the complete customer journey.", solution: 'Connect marketing engagement with leads, contacts, opportunities and revenue to create a more complete view of the customer journey.' },
          ],
        },
      ],
    },
    {
      id: 'growth', nav: 'Growth', tone: 'tint', layout: 'stack',
      label: 'From Marketing Activity to Business Growth',
      title: "Don't Just Create More Marketing. Make Every Interaction Count.",
      text: 'MetaLink Vision helps businesses:',
      blocks: [
        { type: 'flow', items: ['Attract', 'Engage', 'Nurture', 'Convert', 'Measure', 'Optimise', 'Grow'] },
      ],
    },
  ],
  cta: {
    title: 'One Platform. Smarter Marketing. Clearer Results.',
    buttons: [{ label: 'Explore Marketing AI', to: '/marketing-ai' }, 'Book a Demo'],
  },
}

/* ------------------------------------------------------------------ */
/* /about                                                              */
/* ------------------------------------------------------------------ */
const about = {
  meta: {
    title: 'About MetaLink Vision — AI Sales, Marketing & Growth Platform',
    description: 'MetaLink Vision is an AI-driven Sales, Marketing, and Business Growth platform that unifies CRM, marketing automation, sales intelligence, SEO, LinkedIn, and reporting so businesses stop losing leads and convert more customers.',
  },
  interest: 'Full platform overview',
  hero: {
    eyebrow: 'About MetaLink Vision',
    title: 'Transforming Sales, Marketing, and Customer Growth with AI',
    text: 'MetaLink Vision is a powerful AI-driven Sales, Marketing, and Business Growth Platform designed to help businesses attract more leads, automate customer engagement, optimize marketing performance, and increase revenue.',
  },
  sections: [
    {
      id: 'mission', nav: 'Our mission', tone: 'white', layout: 'split',
      title: 'Our Mission',
      text: "In today's competitive digital landscape, businesses often lose valuable leads due to delayed follow-ups, disconnected systems, and ineffective marketing processes. MetaLink Vision solves these challenges by bringing CRM, Marketing Automation, AI Sales Intelligence, SEO Analytics, LinkedIn Automation, Social Media Marketing, and Business Reporting into one integrated platform.",
      blocks: [
        { type: 'callout', quote: true, label: 'Our mission is simple', title: 'Help businesses stop losing opportunities and start converting more leads into customers.' },
        { type: 'chips', items: ['CRM', 'Marketing Automation', 'AI Sales Intelligence', 'SEO Analytics', 'LinkedIn Automation', 'Social Media Marketing', 'Business Reporting'] },
      ],
    },
    {
      id: 'why', nav: 'Why businesses choose us', tone: 'tint', layout: 'split',
      title: 'Why Businesses Choose MetaLink Vision',
      text: 'Every day, businesses invest in websites, advertising campaigns, social media marketing, LinkedIn outreach, and SEO efforts. However, many leads are lost because there is no structured system to capture, nurture, and convert them.',
      blocks: [
        { type: 'text', texts: ['MetaLink Vision provides the technology and automation needed to ensure every lead is tracked, engaged, and managed throughout the customer journey.', 'Whether your leads come from Google Search, LinkedIn, Facebook, WhatsApp, email campaigns, landing pages, or paid advertising, our platform helps you capture, manage, and convert them more effectively.'] },
        { type: 'flow', items: ['Capture', 'Nurture', 'Convert'] },
      ],
    },
    {
      id: 'solutions', nav: 'Core solutions', tone: 'white', layout: 'stack',
      title: 'Our Core Solutions',
      blocks: [
        {
          type: 'cards', cols: 3,
          items: [
            { icon: Users, title: 'AI-Powered Sales & Marketing CRM', text: 'Manage leads, contacts, opportunities, and customer relationships from a centralized CRM platform designed to improve productivity and increase conversions.' },
            { icon: Workflow, title: 'Marketing Automation', text: 'Automate email campaigns, customer journeys, lead nurturing workflows, and follow-up sequences to engage prospects at the right time with the right message.' },
            { icon: Search, title: 'SEO & Marketing Intelligence', text: 'Monitor website performance, keyword rankings, search visibility, campaign performance, and conversion metrics to identify growth opportunities and maximize marketing ROI.' },
            { icon: Network, title: 'LinkedIn Automation & Lead Generation', text: 'Generate qualified business leads through LinkedIn outreach automation, personalized messaging, follow-up campaigns, and engagement tracking.' },
            { icon: Share2, title: 'Facebook & Social Media Marketing', text: 'Manage customer engagement, lead generation campaigns, and social media performance across Facebook and other digital marketing channels.' },
            { icon: BrainCircuit, title: 'AI Sales Intelligence', text: 'Use artificial intelligence to score leads, analyze customer sentiment, predict deal outcomes, identify sales opportunities, and improve decision-making.' },
            { icon: ChartColumn, title: 'Analytics & Business Reporting', text: 'Track sales, marketing, revenue, customer engagement, conversion rates, and business performance through real-time dashboards and actionable reports.' },
          ],
        },
      ],
    },
    {
      id: 'stop-losing-leads', nav: 'Stop losing leads', tone: 'dark', layout: 'split',
      title: 'Stop Losing Leads. Start Growing Faster.',
      text: 'MetaLink Vision helps eliminate these challenges with intelligent automation, centralized customer management, and data-driven insights that improve conversion rates and business performance.',
      blocks: [
        { type: 'checklist', title: 'Many businesses lose potential customers because:', cols: 1, cross: true, items: ['Leads are not followed up quickly.', 'Customer information is scattered across multiple systems.', 'Marketing campaigns are not properly tracked.', 'Sales teams lack visibility into opportunities.', 'There is no automation for lead nurturing.'] },
      ],
    },
    {
      id: 'growth', nav: 'Built for growth', tone: 'white', layout: 'split',
      title: 'Built for Growth',
      text: 'Whether you are a startup, small business, sales team, marketing agency, or enterprise organization, MetaLink Vision provides the tools needed to scale operations, improve customer engagement, and drive sustainable growth.',
      blocks: [
        { type: 'chips', items: ['Startups', 'Small businesses', 'Sales teams', 'Marketing agencies', 'Enterprise organizations'] },
        { type: 'checklist', title: 'Our platform supports businesses looking to:', cols: 2, items: ['Generate more leads', 'Improve lead conversion rates', 'Automate marketing campaigns', 'Strengthen customer relationships', 'Increase sales productivity', 'Optimize SEO performance', 'Scale LinkedIn and social media outreach', 'Measure marketing and sales ROI'] },
      ],
    },
  ],
  cta: {
    title: 'Stop losing opportunities. Start converting more leads.',
    buttons: ['Book a free demo', 'Talk to sales'],
  },
}

export const pages = { features, aiSales, salesIntelligence, marketingAi, solutions, about }
