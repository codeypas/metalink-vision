<script setup>
// Four counters that count up once when they scroll into view, then the benefits as short chips.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { motion } from 'motion-v'
import { results } from '../data/content'
import { effects, stagger, staggerItem } from '../composables/motion'
import SectionHeading from './SectionHeading.vue'

const shown = ref(results.stats.map(() => 0))
const strip = ref(null)
let io
let raf

function run() {
  const start = performance.now()
  const dur = 1400
  const tick = (now) => {
    const t = Math.min(1, (now - start) / dur)
    const e = 1 - Math.pow(1 - t, 3) // ease-out
    shown.value = results.stats.map((s) => Math.round(s.value * e))
    if (t < 1) raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    shown.value = results.stats.map((s) => s.value)
    return
  }
  io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      run()
    },
    { threshold: 0.4 },
  )
  const el = strip.value?.$el ?? strip.value
  if (el instanceof Element) io.observe(el)
})
onBeforeUnmount(() => {
  io?.disconnect()
  cancelAnimationFrame(raf)
})
</script>

<template>
  <section id="results" class="relative overflow-hidden bg-[linear-gradient(135deg,#002a33_0%,#00404d_55%,#005463_100%)] section-y text-white">
    <div aria-hidden="true" class="absolute inset-0 bg-[radial-gradient(50rem_25rem_at_90%_0%,rgb(43_181_196/0.10),transparent)]" />
    <!-- AI "scan" light sweeping across the panel -->
    <div aria-hidden="true" class="animate-scan pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-teal-400/[0.07] to-transparent" />
    <div class="container-x relative">
      <SectionHeading dark :title="results.title" />

      <!-- Counters: 2 x 2 on phones, one row from tablet up -->
      <motion.dl
        ref="strip"
        :variants="stagger"
        initial="hidden"
        whileInView="show"
        :inViewOptions="{ once: true, margin: '-40px' }"
        class="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
      >
        <motion.div
          v-for="(s, i) in results.stats"
          :key="s.label"
          :variants="effects.flip"
          class="rounded-3xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur sm:p-6"
        >
          <dt class="sr-only">{{ s.label }}</dt>
          <dd>
            <span class="block font-display text-4xl font-semibold text-teal-400 tabular-nums sm:text-5xl" aria-hidden="true">{{ shown[i] }}{{ s.suffix }}</span>
            <span class="sr-only">{{ s.value }}{{ s.suffix }}</span>
            <span class="mt-1 block text-sm leading-snug text-white/75">{{ s.label }}</span>
          </dd>
        </motion.div>
      </motion.dl>

      <!-- Benefits: short chips that pop in -->
      <motion.ul
        :variants="stagger"
        initial="hidden"
        whileInView="show"
        :inViewOptions="{ once: true, margin: '-40px' }"
        class="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-wrap sm:gap-3"
        aria-label="Benefits"
      >
        <motion.li
          v-for="r in results.items"
          :key="r.title"
          :variants="staggerItem"
          class="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.06] py-2 pr-3 pl-2 text-[13px] leading-tight font-medium sm:rounded-full sm:pr-4 sm:pl-2.5 sm:text-sm transition-colors duration-300 hover:border-teal-400/40 hover:bg-white/10"
        >
          <span class="grid size-7 shrink-0 place-items-center rounded-full bg-white/10 text-teal-400">
            <component :is="r.icon" class="size-4" aria-hidden="true" />
          </span>
          {{ r.title }}
        </motion.li>
      </motion.ul>
    </div>
  </section>
</template>
