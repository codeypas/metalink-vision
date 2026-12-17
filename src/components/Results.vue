<script setup>
import { motion } from 'motion-v'
import { results } from '../data/content'
import { stagger, staggerItem, spotlight } from '../composables/motion'
import SectionHeading from './SectionHeading.vue'
import Reveal from './Reveal.vue'
</script>

<template>
  <section id="results" class="relative overflow-hidden bg-[linear-gradient(135deg,#002a33_0%,#00404d_55%,#005463_100%)] section-y text-white">
    <div aria-hidden="true" class="absolute inset-0 bg-[radial-gradient(50rem_25rem_at_90%_0%,rgb(43_181_196/0.10),transparent)]" />
    <div class="container-x relative">
      <SectionHeading dark eyebrow="Results" :title="results.title" :text="results.intro" />

      <motion.ul
        :variants="stagger"
        initial="hidden"
        whileInView="show"
        :inViewOptions="{ once: true, margin: '-60px' }"
        class="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <motion.li
          v-for="r in results.items"
          :key="r.title"
          :variants="staggerItem"
          class="spotlight spotlight-dark group rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur transition-[background-color,border-color,translate] duration-500 hover:-translate-y-1 hover:border-teal-400/40 hover:bg-white/[0.09] sm:p-7"
          @pointermove="spotlight"
        >
          <span class="grid size-10 place-items-center rounded-lg bg-white/10 text-teal-400 transition group-hover:bg-brand-600 group-hover:text-white">
            <component :is="r.icon" class="size-5" aria-hidden="true" />
          </span>
          <h3 class="mt-5 text-base font-semibold">{{ r.title }}</h3>
          <p class="mt-2 text-sm leading-6 text-white/65">{{ r.text }}</p>
        </motion.li>
      </motion.ul>

      <Reveal class="mt-6 max-w-3xl border-l-2 border-brand-400 pl-5">
        <p class="text-base leading-7 text-white/80 sm:text-[17px] sm:leading-8">{{ results.closing }}</p>
      </Reveal>
    </div>
  </section>
</template>
