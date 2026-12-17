<script setup>
// Latest CRM articles from the MetaLink blog, in the blog's card style. Links open the blog in a new tab.
import { motion } from 'motion-v'
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { insights } from '../data/content'
import SectionHeading from './SectionHeading.vue'
import AppLink from './AppLink.vue'
import Reveal from './Reveal.vue'
import SwipeRow from './SwipeRow.vue'

const wipe = {
  hidden: { scale: 1.18, clipPath: 'inset(100% 0% 0% 0%)' },
  show: { scale: 1, clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } },
}
</script>

<template>
  <section id="insights" class="bg-teal-50/60 section-y">
    <div class="container-x">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading title="Ideas to grow your pipeline" />
        <Reveal :delay="0.1" class="shrink-0">
          <AppLink :to="insights.blog" class="btn-secondary group">
            Read the blog <ArrowUpRight class="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </AppLink>
        </Reveal>
      </div>

      <SwipeRow effect="focus" :items="insights.items" from="md" label="Blog articles" grid="mt-6 md:gap-5 md:grid-cols-3" v-slot="{ item: a }">
        <AppLink
          :to="a.href"
          class="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/10"
        >
          <!-- The image wipes up when its card's list says "show" (SwipeRow). It must not watch itself:
               a fully clipped image never counts as in view, so it would never animate or lazy-load. -->
          <div class="aspect-[16/9] overflow-hidden bg-teal-50">
            <motion.img
              :variants="wipe"
              :src="a.image"
              alt=""
              loading="lazy"
              class="size-full object-cover"
            />
          </div>
          <div class="flex flex-1 flex-col p-5 sm:p-6">
            <span class="self-start rounded-full bg-coral-50 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-coral-600 uppercase">{{ a.tag }}</span>
            <h3 class="mt-3 mb-4 text-lg leading-snug font-semibold text-teal-900 sm:text-xl">{{ a.title }}</h3>
            <span class="mt-auto flex items-center justify-between border-t border-line pt-4 text-sm">
              <span class="text-muted">MetaLink blog</span>
              <span class="inline-flex items-center gap-1 font-semibold text-coral-600">
                {{ a.read }} <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </span>
          </div>
        </AppLink>
      </SwipeRow>
    </div>
  </section>
</template>
