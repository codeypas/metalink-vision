import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import FeaturePage from './pages/FeaturePage.vue'
import NotFoundPage from './pages/NotFoundPage.vue'
import PricingPage from './pages/PricingPage.vue'
import { pricing } from './data/content'
import { pages } from './data/pages'
import { legalPages } from './data/legal'

// Legal pages load their template and text only when opened.
const LegalPage = () => import('./pages/LegalPage.vue')

// Home page title/description come from index.html.
const homeMeta = {
  title: document.title,
  description: document.querySelector('meta[name="description"]')?.content ?? '',
}

const page = (path, key) => ({
  path,
  component: FeaturePage,
  props: { page: pages[key] },
  meta: pages[key].meta,
})

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomePage, meta: homeMeta },
    page('/features', 'features'),
    page('/ai-sales', 'aiSales'),
    page('/ai-sales-intelligence', 'salesIntelligence'),
    page('/marketing-ai', 'marketingAi'),
    page('/solutions', 'solutions'),
    page('/about', 'about'),
    { path: '/pricing', component: PricingPage, meta: pricing.meta },
    // Legal pages: same addresses and wording as metalink.vision.
    ...legalPages.map((l) => ({ path: l.path, component: LegalPage, props: { slug: l.slug }, meta: l.seo })),
    // Old or alternative addresses the live site also accepts.
    { path: '/privacy-policy', redirect: '/privacy' },
    { path: '/cookie-policy', redirect: '/cookies' },
    { path: '/terms-of-service', redirect: '/terms' },
    { path: '/gdpr', redirect: '/legal/data-protection' },
    { path: '/contact', redirect: { path: '/', hash: '#contact' } },
    // Unknown links.
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundPage,
      meta: { title: 'Page not found | MetaLink Vision', description: homeMeta.description },
    },
  ],
  // Scrolling is handled in App.vue so it works with smooth scrolling and page transitions.
  scrollBehavior: () => false,
})

router.afterEach((to) => {
  if (to.meta.title) document.title = to.meta.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', to.meta.description ?? '')
})
