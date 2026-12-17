<script setup>
import { computed, onBeforeUnmount, ref, watchEffect } from 'vue'
import { AnimatePresence, motion, useReducedMotion } from 'motion-v'
import { Check } from 'lucide-vue-next'
import { ecosystem } from '../data/content'
import SectionHeading from './SectionHeading.vue'

const DURATION = 6000
// Decorative bar heights per module, purely visual.
const bars = [
  [30, 45, 40, 60, 55, 75, 90],
  [50, 55, 60, 58, 70, 72, 80],
  [20, 35, 50, 45, 65, 80, 85],
  [40, 38, 55, 70, 68, 82, 95],
  [35, 50, 45, 62, 70, 66, 88],
]

const active = ref(0)
const auto = ref(true)
const reduce = useReducedMotion()
const item = computed(() => ecosystem[active.value])

// Auto-advance every 6s until the visitor clicks a tab.
let timer
watchEffect(() => {
  clearTimeout(timer)
  const current = active.value
  if (!auto.value || reduce.value) return
  timer = setTimeout(() => (active.value = (current + 1) % ecosystem.length), DURATION)
})
onBeforeUnmount(() => clearTimeout(timer))

function pick(i) {
  auto.value = false
  active.value = i
}
</script>

<template>
  <section id="ecosystem" class="section-y">
    <div class="container-x">
      <SectionHeading eyebrow="The platform" title="Complete Revenue Growth Ecosystem" />

      <div class="mt-7 grid gap-6 lg:grid-cols-12 lg:gap-8">
        <!-- Tab list: horizontal scroll on mobile, vertical on desktop -->
        <div
          role="tablist"
          aria-label="Platform modules"
          class="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 lg:col-span-5 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          <button
            v-for="(m, i) in ecosystem"
            :id="`eco-tab-${i}`"
            :key="m.title"
            role="tab"
            :aria-selected="i === active"
            aria-controls="eco-panel"
            class="relative shrink-0 overflow-hidden rounded-xl border px-4 py-3 text-left transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] lg:p-5"
            :class="i === active ? 'border-teal-900 bg-teal-900 text-white shadow-lg shadow-teal-900/15' : 'border-line bg-white text-teal-900 hover:border-teal-400/60'"
            @click="pick(i)"
          >
            <span class="flex items-center gap-3">
              <component :is="m.icon" class="size-5 shrink-0" :class="i === active ? 'text-teal-400' : 'text-teal-600'" aria-hidden="true" />
              <span class="font-ui text-sm font-semibold whitespace-nowrap lg:text-base lg:whitespace-normal">{{ m.title }}</span>
            </span>
            <span class="mt-2 hidden text-sm leading-relaxed lg:block" :class="i === active ? 'text-white/75' : 'text-muted'">{{ m.text }}</span>
            <motion.span
              v-if="i === active && auto && !reduce"
              :key="`p-${active}`"
              aria-hidden="true"
              class="absolute bottom-0 left-0 h-0.5 bg-brand-600"
              :initial="{ width: '0%' }"
              :animate="{ width: '100%' }"
              :transition="{ duration: DURATION / 1000, ease: 'linear' }"
            />
          </button>
        </div>

        <!-- Panel -->
        <div id="eco-panel" role="tabpanel" :aria-labelledby="`eco-tab-${active}`" class="lg:col-span-7">
          <div class="relative h-full min-h-[24rem] overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-teal-50 to-white p-6 sm:p-10">
            <div aria-hidden="true" class="bg-grid absolute inset-0 opacity-60" />
            <AnimatePresence mode="wait">
              <motion.div
                :key="active"
                class="relative"
                :initial="{ opacity: 0, y: 16 }"
                :animate="{ opacity: 1, y: 0 }"
                :exit="{ opacity: 0, y: -16 }"
                :transition="{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }"
              >
                <span class="grid size-14 place-items-center rounded-3xl bg-brand-600 text-white shadow-lg shadow-brand-600/25">
                  <component :is="item.icon" class="size-7" aria-hidden="true" />
                </span>
                <h3 class="mt-6 text-2xl font-semibold text-teal-900 sm:text-3xl">{{ item.title }}</h3>
                <p class="mt-3 max-w-xl text-base leading-relaxed text-muted lg:hidden">{{ item.text }}</p>

                <ul class="mt-6 flex flex-wrap gap-2">
                  <motion.li
                    v-for="(t, i) in item.tags"
                    :key="t"
                    class="flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-medium text-teal-900"
                    :initial="{ opacity: 0, scale: 0.9 }"
                    :animate="{ opacity: 1, scale: 1 }"
                    :transition="{ delay: 0.15 + i * 0.07 }"
                  >
                    <Check class="size-3.5 text-teal-600" aria-hidden="true" /> {{ t }}
                  </motion.li>
                </ul>

                <div aria-hidden="true" class="mt-8 flex h-36 items-end gap-2 rounded-xl border border-line bg-white p-4 sm:gap-3">
                  <motion.div
                    v-for="(h, i) in bars[active]"
                    :key="i"
                    class="flex-1 rounded-t-md"
                    :class="i === bars[active].length - 1 ? 'bg-brand-600' : 'bg-teal-400/70'"
                    :initial="{ height: 0 }"
                    :animate="{ height: `${h}%` }"
                    :transition="{ duration: 0.7, delay: 0.2 + i * 0.05, ease: [0.22, 1, 0.36, 1] }"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
