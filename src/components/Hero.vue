<script setup>
import { ref } from 'vue'
import { motion, useScroll, useTransform } from 'motion-v'
import { ArrowRight, Check, MessageCircle, BrainCircuit, Send } from 'lucide-vue-next'
import { hero, channels, contact } from '../data/content'
import { easeOut, fadeUp } from '../composables/motion'
import Magnetic from './Magnetic.vue'

// Decorative product notifications floating over the dashboard screenshot.
const floaters = [
  { icon: MessageCircle, title: 'New lead captured', sub: 'via WhatsApp', pos: 'left-[-2%] top-[18%]', tone: 'bg-emerald-50 text-emerald-600', delay: 1.1 },
  { icon: BrainCircuit, title: 'AI qualified', sub: 'High intent · prioritised', pos: 'right-[-3%] top-[38%]', tone: 'bg-teal-100 text-teal-600', delay: 1.3 },
  { icon: Send, title: 'Follow-up sent', sub: 'Automated · Email + SMS', pos: 'left-[6%] bottom-[-6%]', tone: 'bg-brand-100 text-brand-600', delay: 1.5 },
]

const section = ref(null)
const picked = ref(null)

// Dashboard tilts flat as the hero scrolls away.
const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
const rotateX = useTransform(scrollYProgress, [0, 0.45], [18, 0])
const scale = useTransform(scrollYProgress, [0, 0.45], [0.94, 1])

// Tells the contact form which product was picked.
function choose(p) {
  picked.value = p
  window.dispatchEvent(new CustomEvent('mlv:interest', { detail: p }))
}
</script>

<template>
  <section id="top" ref="section" class="relative overflow-hidden pt-24 pb-8 sm:pt-28 lg:pb-10">
    <!-- Background -->
    <div aria-hidden="true" class="bg-grid absolute inset-0 -z-10" />
    <div aria-hidden="true" class="absolute top-[-10rem] left-1/2 -z-10 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(43_181_196/0.10),transparent)]" />

    <div class="container-x text-center">
      <motion.p v-bind="fadeUp(0)" class="eyebrow">{{ hero.eyebrow }}</motion.p>

      <motion.h1
        v-bind="fadeUp(0.1)"
        class="mx-auto mt-4 max-w-5xl text-[2.1rem] leading-[1.12] font-semibold tracking-tight text-teal-900 sm:text-5xl lg:text-[3.6rem] lg:leading-[1.08]"
      >
        {{ hero.titleStart }}
        <span class="relative inline-block whitespace-nowrap text-brand-600">
          {{ hero.titleHighlight }}
          <svg aria-hidden="true" viewBox="0 0 300 12" preserveAspectRatio="none" class="absolute -bottom-1 left-0 h-2.5 w-full text-brand-400/60 sm:-bottom-2 sm:h-3">
            <motion.path
              d="M2 9 C 60 3, 150 2, 298 7"
              fill="none"
              stroke="currentColor"
              stroke-width="5"
              stroke-linecap="round"
              :initial="{ pathLength: 0 }"
              :animate="{ pathLength: 1 }"
              :transition="{ duration: 0.9, delay: 0.8, ease: easeOut }"
            />
          </svg>
        </span>
      </motion.h1>

      <motion.p v-bind="fadeUp(0.2)" class="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        {{ hero.description }}
      </motion.p>

      <!-- Quick picker: preselects the form's product field -->
      <motion.div v-bind="fadeUp(0.28)" class="mt-6">
        <p class="text-sm font-medium text-teal-900">What would you like to explore?</p>
        <ul class="mt-3 flex flex-wrap justify-center gap-2">
          <li v-for="p in contact.products" :key="p">
            <motion.button
              type="button"
              :whileHover="{ y: -2 }"
              :whilePress="{ scale: 0.96 }"
              :aria-pressed="picked === p"
              class="flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors duration-300"
              :class="picked === p ? 'border-teal-900 bg-teal-900 text-white' : 'border-line bg-white text-teal-900 hover:border-teal-600'"
              @click="choose(p)"
            >
              <span
                class="grid size-4 place-items-center rounded-full border transition-colors duration-300"
                :class="picked === p ? 'border-teal-400 bg-teal-400' : 'border-line'"
              >
                <Check v-if="picked === p" class="size-3 text-teal-900" :stroke-width="3" aria-hidden="true" />
              </span>
              {{ p }}
            </motion.button>
          </li>
        </ul>
      </motion.div>

      <motion.div v-bind="fadeUp(0.36)" class="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <Magnetic>
          <a href="#contact" class="btn-primary group w-full px-6 py-3.5 text-[15px] sm:w-auto">
            Book a free demo <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </Magnetic>
        <a href="#contact" class="btn-secondary px-6 py-3.5 text-[15px]">Talk to sales</a>
      </motion.div>
    </div>

    <!-- Product window -->
    <div class="container-x mt-10 sm:mt-12" style="perspective: 1400px">
      <motion.div
        class="relative mx-auto max-w-6xl"
        :style="{ rotateX, scale, transformOrigin: 'center top' }"
        :initial="{ opacity: 0, y: 60 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 1, delay: 0.45, ease: easeOut }"
      >
        <div class="overflow-hidden rounded-xl border border-line bg-white shadow-[0_40px_120px_-30px_rgb(0_56_63/0.45)] sm:rounded-2xl">
          <div class="flex items-center gap-2 border-b border-line bg-teal-50 px-4 py-2.5">
            <span class="size-2.5 rounded-full bg-[#ff5f57]" />
            <span class="size-2.5 rounded-full bg-[#febc2e]" />
            <span class="size-2.5 rounded-full bg-[#28c840]" />
            <span class="ml-3 hidden truncate rounded-md border border-line bg-white px-3 py-0.5 text-xs text-muted sm:block">
              METALINK VISION CRM · Dashboard
            </span>
          </div>
          <img
            src="/images/crm-dashboard.png"
            alt="METALINK VISION CRM dashboard showing leads, opportunities, pipeline and AI insights"
            class="block w-full"
            width="1907"
            height="828"
            fetchpriority="high"
          />
        </div>

        <motion.div
          v-for="(f, i) in floaters"
          :key="f.title"
          aria-hidden="true"
          class="absolute hidden md:block"
          :class="f.pos"
          :initial="{ opacity: 0, scale: 0.8, y: 10 }"
          :animate="{ opacity: 1, scale: 1, y: 0 }"
          :transition="{ duration: 0.6, delay: f.delay, ease: easeOut }"
        >
          <div
            class="animate-float flex items-center gap-3 rounded-xl border border-line bg-white/95 py-2.5 pr-5 pl-2.5 text-left shadow-xl shadow-teal-900/10 backdrop-blur"
            :style="{ animationDelay: `${i * 1.2}s` }"
          >
            <span class="grid size-9 place-items-center rounded-lg" :class="f.tone"><component :is="f.icon" class="size-4.5" /></span>
            <span>
              <span class="block text-sm font-semibold text-teal-900">{{ f.title }}</span>
              <span class="block text-xs text-muted">{{ f.sub }}</span>
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>

    <!-- Channel marquee -->
    <div class="mt-10 sm:mt-12">
      <p class="text-center text-sm font-medium text-muted">Capture and engage leads across every channel</p>
      <div class="relative mt-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <ul class="animate-marquee flex w-max gap-3 hover:[animation-play-state:paused]">
          <li
            v-for="(c, i) in [...channels, ...channels]"
            :key="i"
            :aria-hidden="i >= channels.length ? 'true' : undefined"
            class="rounded-full border border-line bg-white px-5 py-2 font-display text-sm font-medium whitespace-nowrap text-teal-900"
          >
            {{ c }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
