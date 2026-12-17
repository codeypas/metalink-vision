<script setup>
// Latest CRM articles from the MetaLink blog, in the blog's card style. Links open the blog in a new tab.
import { motion } from 'motion-v'
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { insights } from '../data/content'
import { stagger, staggerItem } from '../composables/motion'
import SectionHeading from './SectionHeading.vue'
import AppLink from './AppLink.vue'
import Reveal from './Reveal.vue'
</script>

<template>
  <section id="insights" class="bg-teal-50/60 section-y">
    <div class="container-x">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading eyebrow="Insights" title="Ideas to grow your pipeline" text="Practical reads on CRM, lead generation and conversion from the MetaLink blog." />
        <Reveal :delay="0.1" class="shrink-0">
          <AppLink :to="insights.blog" class="btn-secondary group">
            Read the blog <ArrowUpRight class="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </AppLink>
        </Reveal>
      </div>

      <motion.ul
        :variants="stagger"
        initial="hidden"
        whileInView="show"
        :inViewOptions="{ once: true, margin: '-60px' }"
        class="mt-10 grid gap-5 md:grid-cols-3"
      >
        <motion.li v-for="a in insights.items" :key="a.href" :variants="staggerItem">
          <AppLink
            :to="a.href"
            class="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/10"
          >
            <div class="aspect-[16/10] overflow-hidden bg-teal-50">
              <img
                :src="a.image"
                alt=""
                loading="lazy"
                class="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>
            <div class="flex flex-1 flex-col p-6">
              <span class="self-start rounded-full bg-coral-50 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-coral-600 uppercase">{{ a.tag }}</span>
              <h3 class="mt-4 text-xl leading-snug font-semibold text-teal-900">{{ a.title }}</h3>
              <p class="mt-2 mb-5 text-sm leading-6 text-muted">{{ a.text }}</p>
              <span class="mt-auto flex items-center justify-between border-t border-line pt-4 text-sm">
                <span class="text-muted">MetaLink blog</span>
                <span class="inline-flex items-center gap-1 font-semibold text-coral-600">
                  {{ a.read }} <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </span>
            </div>
          </AppLink>
        </motion.li>
      </motion.ul>
    </div>
  </section>
</template>
