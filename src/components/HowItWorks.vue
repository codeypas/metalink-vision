<script setup>
import { ref } from 'vue'
import { motion, useScroll, useSpring } from 'motion-v'
import { ArrowRight } from 'lucide-vue-next'
import { steps } from '../data/content'
import Reveal from './Reveal.vue'

// The timeline line fills as the steps scroll past.
const list = ref(null)
const { scrollYProgress } = useScroll({ target: list, offset: ['start 70%', 'end 60%'] })
const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
</script>

<template>
  <section id="how-it-works" class="bg-teal-50/60 section-y">
    <div class="container-x grid gap-7 lg:grid-cols-12 lg:gap-12">
      <div class="lg:col-span-5">
        <Reveal class="lg:sticky lg:top-32">
          <p class="eyebrow">How it works</p>
          <h2 class="mt-3 text-[2rem] leading-[1.1] font-semibold text-teal-900 sm:text-[2.6rem] lg:text-[3rem]">
            How METALINK VISION Works
          </h2>
          <a href="#contact" class="btn-primary group mt-5">
            Book a free demo <ArrowRight class="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      <ol ref="list" class="relative lg:col-span-7">
        <!-- Track + animated fill -->
        <span aria-hidden="true" class="absolute top-2 bottom-2 left-5.5 w-px bg-line" />
        <motion.span
          aria-hidden="true"
          :style="{ scaleY: progress }"
          class="absolute top-2 bottom-2 left-5.5 w-px origin-top bg-gradient-to-b from-brand-400 to-brand-600"
        />

        <li v-for="(s, i) in steps" :key="s.title" class="relative pb-4 pl-16 last:pb-0 sm:pb-5">
          <span
            aria-hidden="true"
            class="absolute top-4 left-0 grid size-11 place-items-center rounded-full border-4 border-teal-50 bg-teal-900 font-ui text-sm font-semibold text-white"
          >{{ i + 1 }}</span>
          <Reveal :delay="0.05">
            <div class="rounded-3xl border border-line bg-white p-5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-1 hover:shadow-lg hover:shadow-teal-900/5 sm:p-6">
              <h3 class="text-lg font-semibold text-teal-900"><span class="sr-only">{{ i + 1 }}. </span>{{ s.title }}</h3>
              <p class="mt-1.5 text-[15px] leading-7 text-muted">{{ s.text }}</p>
            </div>
          </Reveal>
        </li>
      </ol>
    </div>
  </section>
</template>
