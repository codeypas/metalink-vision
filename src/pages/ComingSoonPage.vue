<script setup>
// Shown for pages that are not built yet (Pricing, Resources, legal pages) and for unknown links,
// instead of silently sending visitors to the home page.
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { fadeUp } from '../composables/motion'
import { motion } from 'motion-v'
import AppLink from '../components/AppLink.vue'

const route = useRoute()
const known = {
  pricing: 'Pricing', resources: 'Resources', privacy: 'Privacy Policy', cookies: 'Cookie Policy',
  terms: 'Terms of Service', 'acceptable-use': 'Acceptable Use', dpa: 'Data Processing Agreement',
  security: 'Security', 'data-protection': 'Data protection', integrations: 'Integrations',
}
const slug = computed(() => route.path.split('/').filter(Boolean).pop() ?? '')
const name = computed(() => known[slug.value])
</script>

<template>
  <section class="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
    <div aria-hidden="true" class="bg-grid absolute inset-0 -z-10" />
    <div class="container-x text-center">
      <motion.p v-bind="fadeUp(0)" class="eyebrow">{{ name ? 'Coming soon' : 'Page not found' }}</motion.p>
      <motion.h1 v-bind="fadeUp(0.08)" class="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-teal-900 sm:text-5xl">
        {{ name ? `${name} is on its way` : 'We couldn’t find that page' }}
      </motion.h1>
      <motion.p v-bind="fadeUp(0.16)" class="mx-auto mt-4 max-w-lg text-muted">
        {{ name ? 'This page is being rebuilt. Need it now? Email us and we will send it to you.' : 'The link may be old or mistyped.' }}
      </motion.p>
      <motion.div v-bind="fadeUp(0.24)" class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <AppLink to="/" class="btn-primary group">
          <ArrowLeft class="size-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" /> Back to home
        </AppLink>
        <a href="mailto:info@metalink.vision" class="btn-secondary group">
          info@metalink.vision <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </motion.div>
    </div>
  </section>
</template>
