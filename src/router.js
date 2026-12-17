import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import FeaturePage from './pages/FeaturePage.vue'
import ComingSoonPage from './pages/ComingSoonPage.vue'
import PricingPage from './pages/PricingPage.vue'
import { pricing } from './data/content'
import { pages } from './data/pages'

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
    // Pages not built yet (legal) and unknown links.
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: ComingSoonPage,
      meta: { title: 'Coming soon | MetaLink Vision', description: homeMeta.description },
    },
  ],
  // Scrolling is handled in App.vue so it works with smooth scrolling and page transitions.
  scrollBehavior: () => false,
})

router.afterEach((to) => {
  if (to.meta.title) document.title = to.meta.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', to.meta.description ?? '')
})
