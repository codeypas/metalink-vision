<script setup>
import { computed, ref } from 'vue'
import { motion, useScroll, useTransform } from 'motion-v'
import { ArrowRight } from 'lucide-vue-next'
import { easeOut, fadeUp } from '../../composables/motion'
import Magnetic from '../Magnetic.vue'
import Reveal from '../Reveal.vue'

const props = defineProps({ hero: { type: Object, required: true } })

// Title rises in word by word.
const words = computed(() => props.hero.title.split(' '))

// Product screenshot tilts flat as the hero scrolls away (same as the home page).
const section = ref(null)
const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
const rotateX = useTransform(scrollYProgress, [0, 0.5], [16, 0])
const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1])
</script>

<template>
  <section ref="section" class="relative overflow-hidden pt-24 sm:pt-28" :class="hero.image ? 'pb-10 lg:pb-12' : 'pb-12 sm:pb-16'">
    <div aria-hidden="true" class="bg-grid absolute inset-0 -z-10" />
    <div aria-hidden="true" class="absolute top-[-10rem] left-1/2 -z-10 h-[34rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(0_194_209/0.12),transparent)]" />

    <div class="container-x text-center">
      <motion.p v-bind="fadeUp(0)" class="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-teal-600 shadow-xs backdrop-blur">
        <span class="relative flex size-2">
          <span class="absolute inset-0 animate-ping rounded-full bg-brand-400/60" />
          <span class="relative size-2 rounded-full bg-brand-400" />
        </span>
        {{ hero.eyebrow }}
      </motion.p>

      <h1 class="mx-auto mt-5 max-w-4xl text-[2rem] leading-[1.12] font-semibold tracking-tight text-teal-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
        <span class="sr-only">{{ hero.title }}</span>
        <span aria-hidden="true">
          <template v-for="(w, i) in words" :key="i">
            <span class="inline-block overflow-hidden pb-[0.1em] align-bottom">
              <motion.span
                class="inline-block"
                :initial="{ y: '105%' }"
                :animate="{ y: 0 }"
                :transition="{ duration: 0.8, delay: 0.1 + i * 0.045, ease: easeOut }"
              >{{ w }}</motion.span>
            </span>{{ ' ' }}
          </template>
        </span>
      </h1>

      <motion.p v-bind="fadeUp(0.35)" class="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        {{ hero.text }}
      </motion.p>

      <motion.div v-bind="fadeUp(0.45)" class="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <Magnetic>
          <a href="#contact" class="btn-primary group w-full px-6 py-3.5 text-[15px] sm:w-auto">
            Book a free demo <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </Magnetic>
        <a href="#contact" class="btn-secondary px-6 py-3.5 text-[15px]">Talk to sales</a>
      </motion.div>
    </div>

    <!-- Product window -->
    <div v-if="hero.image" class="container-x mt-10 sm:mt-12" style="perspective: 1400px">
      <motion.div
        class="relative mx-auto max-w-6xl"
        :style="{ rotateX, scale, transformOrigin: 'center top' }"
        :initial="{ opacity: 0, y: 60 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 1, delay: 0.5, ease: easeOut }"
      >
        <div class="overflow-hidden rounded-xl border border-line bg-white shadow-[0_40px_120px_-30px_rgb(0_56_63/0.45)] sm:rounded-3xl">
          <div class="flex items-center gap-2 border-b border-line bg-teal-50 px-4 py-2.5">
            <span class="size-2.5 rounded-full bg-[#ff5f57]" />
            <span class="size-2.5 rounded-full bg-[#febc2e]" />
            <span class="size-2.5 rounded-full bg-[#28c840]" />
            <span class="ml-3 hidden truncate rounded-md border border-line bg-white px-3 py-0.5 text-xs text-muted sm:block">{{ hero.frame }}</span>
          </div>
          <img :src="hero.image" :alt="hero.imageAlt" class="block w-full" width="1907" height="826" fetchpriority="high" />
        </div>
      </motion.div>
    </div>

    <Reveal v-if="hero.after" class="container-x mt-10 sm:mt-12">
      <p class="mx-auto max-w-3xl text-center text-base leading-7 text-ink/80 sm:text-lg sm:leading-8">{{ hero.after }}</p>
    </Reveal>
  </section>
</template>
