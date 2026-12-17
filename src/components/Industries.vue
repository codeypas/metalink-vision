<script setup>
import { ArrowRight } from 'lucide-vue-next'
import { industries } from '../data/content'
import { spotlight } from '../composables/motion'
import SectionHeading from './SectionHeading.vue'
import SwipeRow from './SwipeRow.vue'
import AppLink from './AppLink.vue'

// The last tile is a "Talk to sales" card that keeps the desktop grid even.
const tiles = [...industries, { title: 'Talk to Sales', cta: true }]
</script>

<template>
  <section id="industries" class="section-y">
    <div class="container-x">
      <SectionHeading title="Industries We Serve" />

      <SwipeRow effect="pop" :items="tiles" label="Industries" grid="mt-7 sm:gap-4 sm:grid-cols-2 xl:grid-cols-4" v-slot="{ item: it }">
        <AppLink v-if="it.cta" to="#contact" class="group flex h-full min-h-40 flex-col justify-between rounded-3xl bg-brand-600 p-6 text-white transition hover:bg-brand-700">
          <span class="font-ui text-base font-semibold">Talk to Sales</span>
          <span class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/90">
            Book a free demo <ArrowRight class="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </AppLink>
        <div
          v-else
          class="spotlight spotlight-dark group h-full rounded-3xl border border-line bg-white p-6 transition-[translate,box-shadow,border-color,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-teal-900 hover:bg-teal-900"
          @pointermove="spotlight"
        >
          <component :is="it.icon" class="size-7 text-brand-600 transition group-hover:text-teal-400" aria-hidden="true" />
          <h3 class="mt-4 text-base font-semibold text-teal-900 transition group-hover:text-white">{{ it.title }}</h3>
          <p class="mt-1.5 text-sm leading-6 text-muted transition group-hover:text-white/75">{{ it.text }}</p>
        </div>
      </SwipeRow>
    </div>
  </section>
</template>
