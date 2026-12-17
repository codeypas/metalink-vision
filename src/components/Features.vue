<script setup>
import { motion } from 'motion-v'
import { ChevronRight } from 'lucide-vue-next'
import { features } from '../data/content'
import { stagger, staggerItem, spotlight } from '../composables/motion'
import SectionHeading from './SectionHeading.vue'

const leads = [
  { name: 'Website form', score: 92, hot: true },
  { name: 'WhatsApp chat', score: 78, hot: true },
  { name: 'Ad campaign', score: 54 },
  { name: 'Email reply', score: 36 },
]
const stages = ['Lead acquisition', 'Engagement', 'Deal closure', 'Revenue tracking', 'Growth']
const last = features.length - 1

// First card is wide from tablet up; last card only on 3-column desktop, so rows never leave a gap.
const span = (i) => (i === 0 ? 'sm:col-span-2' : i === last ? 'xl:col-span-2' : '')
const split = (i) =>
  i === 0 ? 'sm:grid sm:grid-cols-2 sm:items-center sm:gap-8' : i === last ? 'xl:grid xl:grid-cols-2 xl:items-center xl:gap-8' : ''
</script>

<template>
  <section id="features" class="bg-teal-50/60 section-y">
    <div class="container-x">
      <SectionHeading eyebrow="Why teams choose us" title="Why Choose METALINK VISION?" />

      <motion.ul
        :variants="stagger"
        initial="hidden"
        whileInView="show"
        :inViewOptions="{ once: true, margin: '-60px' }"
        class="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        <motion.li
          v-for="(f, i) in features"
          :key="f.title"
          :variants="staggerItem"
          class="spotlight group overflow-hidden rounded-3xl border border-line bg-white p-5 transition-[translate,box-shadow,border-color,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-teal-400/50 hover:shadow-xl hover:shadow-teal-900/5 sm:p-7"
          :class="span(i)"
          @pointermove="spotlight"
        >
          <div class="relative" :class="split(i)">
            <div>
              <span class="grid size-11 place-items-center rounded-xl bg-teal-900 text-white transition-colors duration-500 group-hover:bg-brand-600">
                <component :is="f.icon" class="size-5" aria-hidden="true" />
              </span>
              <h3 class="mt-5 text-lg font-semibold text-teal-900">{{ f.title }}</h3>
              <p class="mt-2 text-[15px] leading-relaxed text-muted">{{ f.text }}</p>
            </div>

            <!-- Lead score visual -->
            <div v-if="i === 0" aria-hidden="true" class="mt-6 space-y-2.5 rounded-xl border border-line bg-white p-4">
              <div v-for="(l, j) in leads" :key="l.name" class="flex items-center gap-3 text-xs">
                <span class="w-28 shrink-0 truncate font-medium text-teal-900">{{ l.name }}</span>
                <div class="h-2 flex-1 overflow-hidden rounded-full bg-teal-50">
                  <motion.div
                    class="h-full rounded-full"
                    :class="l.hot ? 'bg-brand-600' : 'bg-teal-400'"
                    :initial="{ width: 0 }"
                    :whileInView="{ width: `${l.score}%` }"
                    :inViewOptions="{ once: true }"
                    :transition="{ duration: 1.2, delay: 0.2 + j * 0.12, ease: [0.22, 1, 0.36, 1] }"
                  />
                </div>
                <span class="w-7 text-right font-semibold text-teal-900 tabular-nums">{{ l.score }}</span>
              </div>
            </div>

            <!-- Lifecycle visual -->
            <div v-if="i === last" aria-hidden="true" class="mt-6 flex flex-wrap items-center gap-2">
              <motion.span
                v-for="(s, j) in stages"
                :key="s"
                class="flex items-center gap-2"
                :initial="{ opacity: 0, x: -8 }"
                :whileInView="{ opacity: 1, x: 0 }"
                :inViewOptions="{ once: true }"
                :transition="{ delay: 0.15 * j }"
              >
                <span
                  class="rounded-lg px-3 py-1.5 text-xs font-semibold"
                  :class="j === stages.length - 1 ? 'bg-brand-600 text-white' : 'border border-line bg-white text-teal-900'"
                >{{ s }}</span>
                <ChevronRight v-if="j < stages.length - 1" class="size-4 text-teal-400" />
              </motion.span>
            </div>
          </div>
        </motion.li>
      </motion.ul>
    </div>
  </section>
</template>
