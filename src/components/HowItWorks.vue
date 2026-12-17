<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion-v'
import { ArrowRight } from 'lucide-vue-next'
import { steps } from '../data/content'
import { easeOut } from '../composables/motion'
import Reveal from './Reveal.vue'

// Desktop: the timeline line fills as the steps scroll past.
const list = ref(null)
const { scrollYProgress } = useScroll({ target: list, offset: ['start 70%', 'end 60%'] })
const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

// Phones and tablets: one step at a time. Advances every 3.5 s while on screen, until the visitor taps a step.
const STEP_MS = 3500
const active = ref(0)
const auto = ref(true)
const inView = ref(false)
const stepper = ref(null)
const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
let timer
let io

function schedule() {
  clearTimeout(timer)
  if (!auto.value || !inView.value || reduce) return
  timer = setTimeout(() => (active.value = (active.value + 1) % steps.length), STEP_MS)
}
watch([active, auto, inView], schedule)

function pick(i) {
  auto.value = false
  active.value = i
}

onMounted(() => {
  io = new IntersectionObserver(([e]) => (inView.value = e.isIntersecting), { threshold: 0.5 })
  if (stepper.value) io.observe(stepper.value)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  io?.disconnect()
})
</script>

<template>
  <section id="how-it-works" class="bg-teal-50/60 section-y">
    <div class="container-x grid gap-6 lg:grid-cols-12 lg:gap-12">
      <div class="lg:col-span-5">
        <Reveal class="lg:sticky lg:top-32">
          <h2 class="text-[1.75rem] leading-[1.12] font-semibold text-teal-900 sm:text-4xl lg:text-[2.6rem]">
            How METALINK VISION Works
          </h2>
          <a href="#contact" class="btn-primary group mt-5 hidden lg:inline-flex">
            Book a free demo <ArrowRight class="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      <!-- Phones and tablets: numbered stepper + one card -->
      <div ref="stepper" class="lg:hidden">
        <div role="tablist" aria-label="Steps" class="relative flex items-center justify-between">
          <span aria-hidden="true" class="absolute inset-x-4 top-1/2 h-0.5 -translate-y-1/2 bg-line" />
          <span
            aria-hidden="true"
            class="absolute top-1/2 left-4 h-0.5 -translate-y-1/2 bg-gradient-to-r from-brand-400 to-brand-600 transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            :style="{ width: `calc((100% - 2rem) * ${active / (steps.length - 1)})` }"
          />
          <button
            v-for="(s, i) in steps"
            :id="`step-tab-${i}`"
            :key="s.title"
            type="button"
            role="tab"
            :aria-selected="i === active"
            aria-controls="step-panel"
            :aria-label="`Step ${i + 1}: ${s.title}`"
            class="relative grid size-9 place-items-center rounded-full font-ui text-sm font-semibold transition-all duration-300"
            :class="i === active ? 'scale-110 bg-teal-900 text-white shadow-lg shadow-teal-900/25' : i < active ? 'bg-brand-600 text-white' : 'border border-line bg-white text-teal-900'"
            @click="pick(i)"
          >{{ i + 1 }}</button>
        </div>

        <div id="step-panel" role="tabpanel" :aria-labelledby="`step-tab-${active}`" class="relative mt-5 min-h-32 overflow-hidden rounded-3xl border border-line bg-white p-5">
          <AnimatePresence mode="wait" :initial="false">
            <motion.div
              :key="active"
              :initial="{ opacity: 0, x: 24 }"
              :animate="{ opacity: 1, x: 0 }"
              :exit="{ opacity: 0, x: -24 }"
              :transition="{ duration: 0.35, ease: easeOut }"
            >
              <p class="font-ui text-xs font-semibold tracking-wide text-brand-600 uppercase">Step {{ active + 1 }} of {{ steps.length }}</p>
              <h3 class="mt-1.5 text-xl font-semibold text-teal-900">{{ steps[active].title }}</h3>
              <p class="mt-1 text-[15px] leading-relaxed text-muted">{{ steps[active].text }}</p>
            </motion.div>
          </AnimatePresence>
          <motion.span
            v-if="auto && inView && !reduce"
            :key="`bar-${active}`"
            aria-hidden="true"
            class="absolute bottom-0 left-0 h-0.5 bg-brand-600"
            :initial="{ width: '0%' }"
            :animate="{ width: '100%' }"
            :transition="{ duration: STEP_MS / 1000, ease: 'linear' }"
          />
        </div>
      </div>

      <!-- Desktop: full timeline -->
      <ol ref="list" class="relative hidden lg:col-span-7 lg:block">
        <span aria-hidden="true" class="absolute top-2 bottom-2 left-5.5 w-px bg-line" />
        <motion.span
          aria-hidden="true"
          :style="{ scaleY: progress }"
          class="absolute top-2 bottom-2 left-5.5 w-px origin-top bg-gradient-to-b from-brand-400 to-brand-600"
        />

        <li v-for="(s, i) in steps" :key="s.title" class="relative pb-4 pl-16 last:pb-0">
          <span
            aria-hidden="true"
            class="absolute top-3 left-0 grid size-11 place-items-center rounded-full border-4 border-teal-50 bg-teal-900 font-ui text-sm font-semibold text-white"
          >{{ i + 1 }}</span>
          <Reveal :delay="0.05">
            <div class="rounded-3xl border border-line bg-white px-6 py-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-1 hover:shadow-lg hover:shadow-teal-900/5">
              <h3 class="text-lg font-semibold text-teal-900"><span class="sr-only">{{ i + 1 }}. </span>{{ s.title }}</h3>
              <p class="mt-1 text-[15px] leading-7 text-muted">{{ s.text }}</p>
            </div>
          </Reveal>
        </li>
      </ol>
    </div>
  </section>
</template>
