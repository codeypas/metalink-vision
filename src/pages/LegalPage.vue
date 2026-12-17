<script setup>
// One template for all eight legal pages (text from src/data/legal/<slug>.json, same wording as metalink.vision).
// Desktop: sticky contents list on the left that tracks the section in view. Phones: a "Jump to a section" drop-down.
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { motion } from 'motion-v'
import { ArrowRight, Calendar, ChevronDown, Cookie, FileText, Mail, Building2 } from 'lucide-vue-next'
import { legalPages, loadLegal } from '../data/legal'
import { fadeUp, scrollToTarget } from '../composables/motion'
import AppLink from '../components/AppLink.vue'
import Reveal from '../components/Reveal.vue'

const props = defineProps({ slug: { type: String, required: true } })

const doc = ref(null)
const active = ref('')
const tocOpen = ref(false)
let io

const info = computed(() => legalPages.find((p) => p.slug === props.slug))
const related = computed(() => legalPages.filter((p) => p.slug !== props.slug))
// Contents list: numbered sections only (skips the "Effective / Last updated" block).
const toc = computed(() => doc.value?.sections.filter((s) => s.title) ?? [])

async function load(slug) {
  doc.value = null
  io?.disconnect()
  doc.value = await loadLegal(slug)
  active.value = toc.value[0]?.id ?? ''
  await nextTick()
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) active.value = e.target.id
    },
    { rootMargin: '-25% 0px -65% 0px' },
  )
  toc.value.forEach((s) => {
    const el = document.getElementById(s.id)
    if (el) io.observe(el)
  })
  // Arriving with a #section in the address: go there once the text is on the page.
  // Waits for the page fade-in (0.35 s) so the layout has settled.
  if (location.hash) setTimeout(() => scrollToTarget(location.hash, { immediate: true, offset: -96 }), 420)
}
watch(() => props.slug, load, { immediate: true })
onBeforeUnmount(() => io?.disconnect())

function go(id) {
  tocOpen.value = false
  active.value = id
  history.replaceState(history.state, '', `#${id}`)
  scrollToTarget(`#${id}`, { offset: -96 })
}

const openCookieSettings = () => window.dispatchEvent(new Event('mlv:cookie-settings'))

// Links inside the policy text: route same-site pages without a reload, glide to #sections.
function onProseClick(e) {
  const a = e.target.closest('a')
  if (!a) return
  const href = a.getAttribute('href') || ''
  if (href.startsWith('#')) {
    e.preventDefault()
    go(href.slice(1))
  }
}
</script>

<template>
  <div>
    <!-- Header -->
    <section class="relative overflow-hidden bg-gradient-to-b from-teal-50 to-white pt-28 pb-10 sm:pt-32 sm:pb-12">
      <div aria-hidden="true" class="bg-grid absolute inset-0 -z-0 opacity-70" />
      <div class="relative container-x">
        <motion.p v-bind="fadeUp(0)" class="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-teal-600 shadow-xs">
          <FileText class="size-3.5" aria-hidden="true" /> {{ doc?.eyebrow || 'Legal' }}
        </motion.p>
        <motion.h1 v-bind="fadeUp(0.06)" class="mt-4 max-w-3xl text-[2rem] leading-[1.12] font-semibold text-teal-900 sm:text-5xl">
          {{ info?.title }}
        </motion.h1>
        <motion.p v-if="doc?.lead" v-bind="fadeUp(0.12)" class="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {{ doc.lead }}
        </motion.p>
        <motion.ul v-if="doc" v-bind="fadeUp(0.18)" class="mt-5 flex flex-wrap gap-2 text-xs font-medium text-teal-900 sm:text-sm">
          <li v-for="(m, i) in doc.meta" :key="m" class="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5">
            <component :is="i === doc.meta.length - 1 ? Building2 : Calendar" class="size-3.5 text-teal-600" aria-hidden="true" />{{ m }}
          </li>
        </motion.ul>
        <motion.div v-if="slug === 'cookies'" v-bind="fadeUp(0.22)" class="mt-6">
          <button type="button" class="btn-primary group" @click="openCookieSettings">
            <Cookie class="size-4" aria-hidden="true" /> Manage cookie settings
          </button>
        </motion.div>
      </div>
    </section>

    <!-- Loading -->
    <div v-if="!doc" class="container-x py-16" aria-busy="true">
      <div class="h-4 w-1/3 animate-pulse rounded bg-teal-50" />
      <div class="mt-4 h-4 w-2/3 animate-pulse rounded bg-teal-50" />
      <div class="mt-4 h-4 w-1/2 animate-pulse rounded bg-teal-50" />
    </div>

    <section v-else class="container-x pb-14 sm:pb-16">
      <div class="lg:grid lg:grid-cols-12 lg:gap-12">
        <!-- Contents: phones / tablets -->
        <div class="sticky top-16 z-30 -mx-5 mb-6 border-y border-line/80 bg-white/90 px-5 backdrop-blur-xl lg:hidden">
          <button
            type="button"
            class="flex w-full items-center justify-between gap-3 py-3 text-left text-sm font-semibold text-teal-900"
            :aria-expanded="tocOpen"
            aria-controls="legal-toc-mobile"
            @click="tocOpen = !tocOpen"
          >
            <span class="min-w-0 truncate">
              <span class="text-muted">On this page:</span> {{ toc.find((s) => s.id === active)?.title || 'Jump to a section' }}
            </span>
            <ChevronDown class="size-4 shrink-0 transition-transform duration-300" :class="tocOpen && 'rotate-180'" aria-hidden="true" />
          </button>
          <nav v-show="tocOpen" id="legal-toc-mobile" aria-label="On this page" class="max-h-[60vh] overflow-y-auto overscroll-contain pb-3">
            <ol class="space-y-0.5">
              <li v-for="s in toc" :key="s.id">
                <a
                  :href="`#${s.id}`"
                  class="block rounded-lg px-3 py-2 text-sm"
                  :class="active === s.id ? 'bg-teal-900 text-white' : 'text-ink/75 hover:bg-teal-50'"
                  @click.prevent="go(s.id)"
                >{{ s.title }}</a>
              </li>
            </ol>
          </nav>
        </div>

        <!-- Contents: desktop -->
        <aside class="hidden lg:col-span-4 lg:block xl:col-span-3">
          <nav aria-label="On this page" class="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto overscroll-contain pr-2 pb-6">
            <p class="font-ui text-xs font-semibold tracking-[0.14em] text-muted uppercase">On this page</p>
            <ol class="mt-3 space-y-0.5 border-l border-line">
              <li v-for="s in toc" :key="s.id">
                <a
                  :href="`#${s.id}`"
                  class="-ml-px block border-l-2 py-1.5 pr-2 pl-4 text-sm leading-snug transition-colors duration-200"
                  :class="active === s.id ? 'border-brand-600 font-semibold text-teal-900' : 'border-transparent text-muted hover:text-teal-900'"
                  :aria-current="active === s.id ? 'location' : undefined"
                  @click.prevent="go(s.id)"
                >{{ s.title }}</a>
              </li>
            </ol>
          </nav>
        </aside>

        <!-- Policy text -->
        <article class="min-w-0 lg:col-span-8 xl:col-span-9 xl:max-w-3xl" @click="onProseClick">
          <section
            v-for="s in doc.sections"
            :id="s.id"
            :key="s.id"
            :class="s.title ? 'border-t border-line pt-7 pb-2 first:border-t-0 first:pt-0' : 'pb-4'"
          >
            <h2 v-if="s.title" class="text-xl font-semibold text-teal-900 sm:text-2xl">{{ s.title }}</h2>
            <!-- Static, trusted text from our own data file (sanitised when copied from metalink.vision). -->
            <div class="legal-prose" :class="s.title ? 'mt-3' : 'text-sm text-muted'" v-html="s.html" />
          </section>
        </article>
      </div>
    </section>

    <!-- Related policies + contact -->
    <section class="bg-teal-50/60 section-y">
      <div class="container-x">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 class="text-[1.75rem] leading-[1.12] font-semibold text-teal-900 sm:text-4xl">Related policies</h2>
          <a href="mailto:info@metalink.vision" class="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-teal-900">
            <Mail class="size-4" aria-hidden="true" /> Questions? info@metalink.vision
          </a>
        </div>
        <ul class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="(p, i) in related" :key="p.slug">
            <Reveal :delay="0.04 * i" class="h-full">
            <AppLink
              :to="p.path"
              class="group flex h-full flex-col rounded-3xl border border-line bg-white p-5 transition-[translate,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-teal-400/50 hover:shadow-xl hover:shadow-teal-900/5"
            >
              <span class="font-semibold text-teal-900">{{ p.label }}</span>
              <span class="mt-1 text-sm leading-snug text-muted">{{ p.summary }}</span>
              <span class="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-600">
                Read <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </AppLink>
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
