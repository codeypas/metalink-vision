<script setup>
import { motion } from 'motion-v'
import { ArrowRight } from 'lucide-vue-next'
import { industries } from '../data/content'
import { stagger, staggerItem, spotlight } from '../composables/motion'
import SectionHeading from './SectionHeading.vue'
import AppLink from './AppLink.vue'
</script>

<template>
  <section id="industries" class="section-y">
    <div class="container-x">
      <SectionHeading eyebrow="Industries" title="Industries We Serve" />

      <motion.ul
        :variants="stagger"
        initial="hidden"
        whileInView="show"
        :inViewOptions="{ once: true, margin: '-60px' }"
        class="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <motion.li
          v-for="it in industries"
          :key="it.title"
          :variants="staggerItem"
          class="spotlight spotlight-dark group rounded-3xl border border-line bg-white p-6 transition-[translate,box-shadow,border-color,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-teal-900 hover:bg-teal-900"
          @pointermove="spotlight"
        >
          <component :is="it.icon" class="size-7 text-brand-600 transition group-hover:text-teal-400" aria-hidden="true" />
          <h3 class="mt-5 text-base font-semibold text-teal-900 transition group-hover:text-white">{{ it.title }}</h3>
          <p class="mt-2 text-sm leading-6 text-muted transition group-hover:text-white/75">{{ it.text }}</p>
        </motion.li>

        <!-- 8th tile keeps the grid even and adds a CTA -->
        <motion.li :variants="staggerItem">
          <AppLink to="#contact" class="group flex h-full flex-col justify-between rounded-3xl bg-brand-600 p-6 text-white transition hover:bg-brand-700">
            <span class="font-ui text-base font-semibold">Talk to Sales</span>
            <span class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/90">
              Book a free demo <ArrowRight class="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </AppLink>
        </motion.li>
      </motion.ul>
    </div>
  </section>
</template>
