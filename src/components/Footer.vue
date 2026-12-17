<script setup>
import { ArrowRight, ArrowUp, Mail } from 'lucide-vue-next'
import { scrollToTop } from '../composables/motion'
import Reveal from './Reveal.vue'
import AppLink from './AppLink.vue'

// Same links as the live metalink.vision footer.
const columns = [
  {
    title: 'Platform',
    links: [
      { label: 'Features', href: '/features' },
      { label: 'AI Sales', href: '/ai-sales' },
      { label: 'AI Sales Intelligence', href: '/ai-sales-intelligence' },
      { label: 'Marketing AI', href: '/marketing-ai' },
      { label: 'Solutions', href: '/solutions' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Insights blog', href: 'https://metalink.blog/insight' },
      { label: 'Contact', href: '#contact' },
      { label: 'info@metalink.vision', href: 'mailto:info@metalink.vision', mail: true },
      { label: 'support@metalink.vision', href: 'mailto:support@metalink.vision', mail: true },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Cookie Policy', href: '/cookies' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Acceptable Use', href: '/acceptable-use' },
      { label: 'Data Processing Agreement', href: '/dpa' },
      { label: 'Security', href: '/security' },
      { label: 'Data protection', href: '/legal/data-protection' },
      { label: 'Integrations', href: '/legal/integrations' },
      { label: 'Cookie settings', cookieSettings: true },
    ],
  },
]

const year = new Date().getFullYear()
const mails = columns[1].links.filter((l) => l.mail)

const linkCls = 'group inline-flex items-center gap-2 py-1 text-left text-sm text-white/70 transition-colors duration-300 hover:text-white'
// Underline that slides in from the left on hover.
const underline =
  'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:bg-[length:100%_1px]'

const openCookieSettings = () => window.dispatchEvent(new Event('mlv:cookie-settings'))
</script>

<template>
  <footer class="relative overflow-hidden bg-teal-950 text-white">
    <div aria-hidden="true" class="absolute inset-0 bg-[radial-gradient(40rem_20rem_at_0%_0%,rgb(43_181_196/0.12),transparent)]" />

    <div class="container-x relative pt-12 pb-8 sm:pt-14">
      <div class="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <!-- Brand -->
        <Reveal class="lg:col-span-4">
          <AppLink to="/" aria-label="METALINK VISION home" class="inline-flex items-center gap-2">
            <img src="/images/logo-mark.png" alt="" class="h-11 w-16 object-cover object-center" />
            <span class="font-ui text-xl font-semibold tracking-wide">METALINK <span class="text-teal-400">VISION</span></span>
          </AppLink>
          <p class="mt-4 max-w-sm text-sm leading-6 text-white/70">
            Smarter CRM. Clearer Vision. One platform for lead capture, AI qualification, omnichannel follow-up, pipeline and revenue reporting.
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <AppLink to="#contact" class="btn-primary group py-2.5">
              Book a free demo <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </AppLink>
            <AppLink to="#contact" class="btn-ghost-dark py-2.5">Talk to sales</AppLink>
          </div>
          <!-- On phones the emails sit here, where they fit on one line. -->
          <ul class="mt-6 space-y-1 sm:hidden">
            <li v-for="l in mails" :key="l.label">
              <a :href="l.href" :class="linkCls"><Mail class="size-3.5 shrink-0 text-teal-400" aria-hidden="true" /><span :class="underline">{{ l.label }}</span></a>
            </li>
          </ul>
        </Reveal>

        <!-- Link columns: 2 per row on phones, Legal spans full width with its own 2 columns -->
        <nav aria-label="Footer" class="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 lg:col-span-8">
          <Reveal v-for="(col, i) in columns" :key="col.title" :delay="0.06 * (i + 1)" :class="{ 'col-span-2': col.title === 'Legal' }">
            <p class="text-xs font-semibold tracking-[0.14em] text-teal-400 uppercase">{{ col.title }}</p>
            <ul class="mt-3" :class="{ 'gap-x-6 min-[420px]:columns-2': col.title === 'Legal' }">
              <li v-for="l in col.links" :key="l.label" class="break-inside-avoid" :class="{ 'hidden sm:list-item': l.mail }">
                <button v-if="l.cookieSettings" type="button" :class="[linkCls, 'cursor-pointer']" @click="openCookieSettings">
                  <span :class="underline">{{ l.label }}</span>
                </button>
                <AppLink v-else :to="l.href" :class="linkCls">
                  <Mail v-if="l.mail" class="size-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                  <span :class="underline">{{ l.label }}</span>
                </AppLink>
              </li>
            </ul>
          </Reveal>
        </nav>
      </div>

      <!-- Bottom bar -->
      <div class="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-left">© {{ year }} MetaLink Vision Limited. All rights reserved.</p>
        <div class="flex items-center justify-between gap-4 sm:justify-end">
          <p class="text-left">Smarter CRM. Clearer Vision.</p>
          <button
            type="button"
            aria-label="Back to top"
            class="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-400 hover:text-teal-400"
            @click="scrollToTop"
          >
            <ArrowUp class="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>
