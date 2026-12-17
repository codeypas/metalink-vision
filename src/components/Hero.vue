<script setup>
import { motion } from 'motion-v'
import { ArrowRight, Mail, MessageCircle, Phone, Play, Sparkles } from 'lucide-vue-next'
import { hero, heroFlow } from '../data/content'
import { featureMenu } from '../data/pages'
import { easeOut, fadeUp } from '../composables/motion'
import Magnetic from './Magnetic.vue'
import AppLink from './AppLink.vue'
import HeroFlowCard from './HeroFlowCard.vue'
import HeroEngine from './HeroEngine.vue'
import HeroTicker from './HeroTicker.vue'

// Desktop diagram is drawn in a 1000 x 360 box; the HTML cards and SVG lines share it,
// so the box keeps that aspect ratio and nothing stretches.
const rows = [60, 180, 300] // vertical centre of each card
const pct = (y) => `${(y / 360) * 100}%`
const inPaths = [
  'M282 60 C 350 60, 340 150, 410 150',
  'M282 180 L 410 180',
  'M282 300 C 350 300, 340 210, 410 210',
]
const outPaths = [
  'M590 150 C 660 150, 650 60, 712 60',
  'M590 180 L 712 180',
  'M590 210 C 660 210, 650 300, 712 300',
]
const ports = [150, 180, 210]

// Cards: the Features menu. Products on the left, explore links on the right.
const tones = [
  'from-teal-900 to-teal-600',
  'from-brand-600 to-brand-400',
  'from-teal-600 to-teal-400',
  'from-brand-600 to-brand-400',
  'from-teal-900 to-teal-600',
  'from-[#c2412c] to-[#e0664f]',
]
const cards = featureMenu.items.map((it, i) => ({ ...it, tone: tones[i % tones.length] }))
const inputs = cards.slice(0, 3)
const outputs = cards.slice(3, 6)

const proofIcons = [
  { icon: MessageCircle, tone: 'bg-teal-900' },
  { icon: Mail, tone: 'bg-brand-600' },
  { icon: Phone, tone: 'bg-teal-600' },
]
</script>

<template>
  <section id="top" class="relative overflow-hidden bg-gradient-to-b from-teal-50 via-white to-white pt-28 pb-12 sm:pt-32 lg:pb-16">
    <!-- Background -->
    <div aria-hidden="true" class="bg-grid absolute inset-0" />
    <div aria-hidden="true" class="absolute top-[-12rem] left-1/2 h-[38rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(0_194_209/0.14),transparent)]" />
    <div aria-hidden="true" class="absolute top-1/3 -left-40 size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_194_209/0.10),transparent)]" />
    <div aria-hidden="true" class="absolute top-1/2 -right-40 size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_122_134/0.10),transparent)]" />

    <div class="relative container-x text-center">
      <motion.p v-bind="fadeUp(0)" class="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-brand-600 shadow-xs backdrop-blur sm:text-sm">
        <Sparkles class="size-4" aria-hidden="true" />
        {{ hero.badge }}
      </motion.p>

      <motion.h1
        v-bind="fadeUp(0.1)"
        class="mx-auto mt-5 max-w-4xl text-[2.4rem] leading-[1.08] font-bold tracking-tight text-teal-900 sm:text-6xl lg:text-[4.25rem]"
      >
        <span class="block">{{ hero.titleLine1 }}</span>
        <span class="block">
          {{ hero.titleStart }}
          <span class="bg-gradient-to-r from-brand-600 to-[#0096a3] bg-clip-text pr-1 text-transparent italic">{{ hero.titleHighlight }}</span>
        </span>
      </motion.h1>

      <motion.p v-bind="fadeUp(0.2)" class="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted [text-align:center] sm:text-lg">
        {{ hero.description }}
      </motion.p>

      <motion.div v-bind="fadeUp(0.3)" class="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <Magnetic>
          <AppLink to="#contact" class="btn-primary group w-full px-6 py-3.5 text-[15px] sm:w-auto">
            Book a free demo <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </AppLink>
        </Magnetic>
        <AppLink to="#demo-video" class="btn-secondary group px-6 py-3.5 text-[15px]">
          <Play class="size-4 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" /> See how it works
        </AppLink>
      </motion.div>

      <motion.div v-bind="fadeUp(0.38)" class="mt-6 hidden items-center justify-center gap-3 sm:flex">
        <span class="flex -space-x-2" aria-hidden="true">
          <span v-for="p in proofIcons" :key="p.tone" class="grid size-8 place-items-center rounded-full border-2 border-white text-white shadow-sm" :class="p.tone">
            <component :is="p.icon" class="size-3.5" />
          </span>
        </span>
        <span class="text-sm font-medium text-ink/80">{{ hero.proof }}</span>
      </motion.div>

      <!-- Diagram: desktop -->
      <div class="relative mx-auto mt-12 hidden aspect-[1000/360] max-w-6xl xl:block">
        <!-- Input cards -->
        <motion.div
          v-for="(n, i) in inputs"
          :key="n.title"
          class="absolute left-0 w-[26%] -translate-y-1/2"
          :style="{ top: pct(rows[i]) }"
          :initial="{ opacity: 0, x: -24 }"
          :animate="{ opacity: 1, x: 0 }"
          :transition="{ duration: 0.7, delay: 0.55 + i * 0.1, ease: easeOut }"
        >
          <HeroFlowCard :node="n" />
        </motion.div>

        <!-- Hub + labels -->
        <span class="absolute top-0 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-line bg-white/90 px-3.5 py-1 text-xs font-semibold text-teal-900 shadow-xs">
          <span aria-hidden="true" class="size-1.5 rounded-full bg-brand-400 shadow-[0_0_8px_rgb(0_194_209)]" />{{ featureMenu.title }}
        </span>
        <div class="absolute top-1/2 left-1/2 aspect-square w-[19%] -translate-x-1/2 -translate-y-1/2">
          <HeroEngine />
        </div>
        <HeroTicker :tasks="heroFlow.tasks" class="absolute bottom-0 left-1/2 -translate-x-1/2" />

        <!-- Connectors (above the hub so the ports sit on its ring) -->
        <svg aria-hidden="true" viewBox="0 0 1000 360" class="pointer-events-none absolute inset-0 z-10 size-full overflow-visible" fill="none">
          <defs>
            <linearGradient id="hero-in" gradientUnits="userSpaceOnUse" x1="282" y1="0" x2="410" y2="0">
              <stop offset="0" stop-color="#00404d" />
              <stop offset="1" stop-color="#007a86" />
            </linearGradient>
            <linearGradient id="hero-out" gradientUnits="userSpaceOnUse" x1="590" y1="0" x2="712" y2="0">
              <stop offset="0" stop-color="#007a86" />
              <stop offset="1" stop-color="#00c2d1" />
            </linearGradient>
          </defs>

          <g v-for="(d, i) in inPaths" :key="`in-${i}`">
            <motion.path
              :d="d"
              stroke="url(#hero-in)"
              stroke-width="2.5"
              stroke-linecap="round"
              :initial="{ pathLength: 0 }"
              :animate="{ pathLength: 1 }"
              :transition="{ duration: 0.8, delay: 0.8 + i * 0.1, ease: easeOut }"
            />
            <path :d="d" stroke="#bff6fa" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 37" class="animate-flow" />
            <circle :cx="282" :cy="rows[i]" r="5" fill="white" stroke="#00404d" stroke-width="2.5" />
          </g>

          <g v-for="(d, i) in outPaths" :key="`out-${i}`">
            <motion.path
              :d="d"
              stroke="url(#hero-out)"
              stroke-width="2.5"
              stroke-linecap="round"
              :initial="{ pathLength: 0 }"
              :animate="{ pathLength: 1 }"
              :transition="{ duration: 0.8, delay: 1.2 + i * 0.1, ease: easeOut }"
            />
            <path :d="d" stroke="#bff6fa" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 37" class="animate-flow" />
            <motion.path
              :d="`M703 ${rows[i] - 7} L712 ${rows[i]} L703 ${rows[i] + 7}`"
              stroke="#00c2d1"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              :initial="{ opacity: 0 }"
              :animate="{ opacity: 1 }"
              :transition="{ duration: 0.3, delay: 1.9 + i * 0.1 }"
            />
          </g>

          <template v-for="y in ports" :key="y">
            <circle cx="410" :cy="y" r="5" fill="white" stroke="#007a86" stroke-width="2.5" />
            <circle cx="590" :cy="y" r="5" fill="white" stroke="#007a86" stroke-width="2.5" />
          </template>
        </svg>

        <!-- Output cards -->
        <motion.div
          v-for="(n, i) in outputs"
          :key="n.title"
          class="absolute right-0 w-[26%] -translate-y-1/2"
          :style="{ top: pct(rows[i]) }"
          :initial="{ opacity: 0, x: 24 }"
          :animate="{ opacity: 1, x: 0 }"
          :transition="{ duration: 0.7, delay: 1.3 + i * 0.1, ease: easeOut }"
        >
          <HeroFlowCard :node="n" />
        </motion.div>
      </div>

      <!-- Diagram: phones (below 640px). Hub first, then the six features as compact icon tiles. -->
      <motion.div v-bind="fadeUp(0.45)" class="mt-8 sm:hidden">
        <div class="flex flex-col items-center">
          <span class="inline-flex items-center gap-2 rounded-full border border-line bg-white/90 px-3.5 py-1 text-xs font-semibold text-teal-900 shadow-xs">
            <span aria-hidden="true" class="size-1.5 rounded-full bg-brand-400 shadow-[0_0_8px_rgb(0_194_209)]" />{{ featureMenu.title }}
          </span>
          <div class="my-4 size-32"><HeroEngine /></div>
          <HeroTicker :tasks="heroFlow.tasks" />
        </div>
        <ul class="mt-5 grid grid-cols-3 gap-2.5">
          <motion.li
            v-for="(n, i) in cards"
            :key="n.title"
            :initial="{ opacity: 0, scale: 0.9 }"
            :animate="{ opacity: 1, scale: 1 }"
            :transition="{ duration: 0.5, delay: 0.6 + i * 0.06, ease: easeOut }"
          >
            <AppLink
              :to="n.to"
              class="flex h-full flex-col items-center gap-2 rounded-2xl border border-line bg-white/90 px-1.5 py-3 text-center shadow-xs transition active:scale-95"
            >
              <span class="grid size-10 place-items-center rounded-xl bg-gradient-to-br text-white" :class="n.tone">
                <component :is="n.icon" class="size-5" aria-hidden="true" />
              </span>
              <span class="text-[12px] leading-tight font-semibold text-teal-900">{{ n.title }}</span>
            </AppLink>
          </motion.li>
        </ul>
      </motion.div>

      <!-- Diagram: tablets and small laptops (640-1279px), stacked top to bottom -->
      <motion.div v-bind="fadeUp(0.45)" class="mx-auto mt-12 hidden max-w-4xl sm:block xl:hidden">
        <ul class="grid gap-3 sm:grid-cols-3">
          <li v-for="n in inputs" :key="n.title"><HeroFlowCard :node="n" class="h-full" /></li>
        </ul>
        <div class="flex flex-col items-center">
          <span aria-hidden="true" class="h-8 w-0.5 bg-gradient-to-b from-teal-900 to-brand-600" />
          <span class=" inline-flex items-center gap-2 rounded-full border border-line bg-white/90 px-3.5 py-1 text-xs font-semibold text-teal-900 shadow-xs">
          <span aria-hidden="true" class="size-1.5 rounded-full bg-brand-400 shadow-[0_0_8px_rgb(0_194_209)]" />{{ featureMenu.title }}
        </span>
          <div class="my-6 size-40"><HeroEngine /></div>
          <HeroTicker :tasks="heroFlow.tasks" />
          <span aria-hidden="true" class="h-8 w-0.5 bg-gradient-to-b from-brand-600 to-brand-400" />
        </div>
        <ul class="grid gap-3 sm:grid-cols-3">
          <li v-for="n in outputs" :key="n.title"><HeroFlowCard :node="n" class="h-full" /></li>
        </ul>
      </motion.div>

      <!-- Platform summary + overview link (same as the Features menu) -->
      <motion.p v-bind="fadeUp(0.5)" class="mx-auto mt-6 max-w-xl text-sm sm:mt-8 leading-6 text-muted [hyphens:none] [text-align:center] xl:mt-10">
        {{ featureMenu.text }}
        <AppLink :to="featureMenu.overview.to" class="group ml-1 inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-teal-900">
          {{ featureMenu.overview.label }}
          <ArrowRight class="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </AppLink>
      </motion.p>
    </div>
  </section>
</template>
