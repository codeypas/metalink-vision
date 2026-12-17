<script setup>
// "Grow your business with less manual work": scattered tools (before) vs one platform (after).
import { motion } from 'motion-v'
import { ArrowDown, ArrowRight, Check, Play, X } from 'lucide-vue-next'
import { trusted } from '../data/content'
import { easeOut } from '../composables/motion'
import Reveal from './Reveal.vue'
import AppLink from './AppLink.vue'

// Slight, fixed tilts so the "before" chips look scattered.
const tilt = ['-rotate-3', 'rotate-2', '-rotate-1', 'rotate-3', '-rotate-2']
</script>

<template>
  <section class="relative overflow-hidden section-y">
    <div aria-hidden="true" class="absolute top-1/2 -right-40 size-[30rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(0_194_209/0.10),transparent)]" />

    <div class="relative container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <!-- Copy -->
      <div class="lg:col-span-5">
        <Reveal>
          <p class="eyebrow">{{ trusted.eyebrow }}</p>
          <h2 class="mt-3 text-[1.85rem] leading-tight font-semibold tracking-tight text-teal-900 sm:text-4xl lg:text-[2.5rem]">
            {{ trusted.title }}
          </h2>
          <p class="mt-4 text-base leading-7 text-muted [text-align:left] sm:text-[17px] sm:leading-8">{{ trusted.text }}</p>
        </Reveal>

        <ul class="mt-6 space-y-3">
          <Reveal v-for="(pt, i) in trusted.points" :key="pt" :delay="0.08 + i * 0.06">
            <li class="flex items-start gap-3 text-[15px] font-medium text-teal-900">
              <span class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                <Check class="size-3" :stroke-width="3" aria-hidden="true" />
              </span>
              {{ pt }}
            </li>
          </Reveal>
        </ul>

        <Reveal :delay="0.3" class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <AppLink to="#contact" class="btn-primary group">
            Get started free <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </AppLink>
          <AppLink to="#demo-video" class="btn-secondary group">
            <Play class="size-4 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" /> View demo
          </AppLink>
        </Reveal>
        <Reveal :delay="0.36" class="mt-4">
          <AppLink to="#contact" class="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-teal-900">
            Prefer a conversation? Talk to sales
            <ArrowRight class="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </AppLink>
        </Reveal>
      </div>

      <!-- Before -> after -->
      <div class="grid items-center gap-4 sm:grid-cols-[1fr_auto_1.15fr] lg:col-span-7">
        <!-- Before: scattered tools -->
        <Reveal :delay="0.1" class="h-full">
          <div class="flex h-full flex-col rounded-2xl border border-dashed border-line bg-teal-50/50 p-5">
            <p class="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Today</p>
            <p class="mt-1 font-display text-base font-semibold text-teal-900">Five tools, no full picture</p>
            <ul class="mt-5 flex flex-wrap gap-2">
              <motion.li
                v-for="(t, i) in trusted.before"
                :key="t"
                class="flex items-center gap-1.5 rounded-lg border border-line bg-white px-2.5 py-1.5 text-[13px] text-muted shadow-xs"
                :class="tilt[i % tilt.length]"
                :initial="{ opacity: 0, y: 10 }"
                :whileInView="{ opacity: 1, y: 0 }"
                :inViewOptions="{ once: true }"
                :transition="{ duration: 0.5, delay: 0.2 + i * 0.07, ease: easeOut }"
              >
                <X class="size-3 shrink-0 text-[#c2412c]" :stroke-width="3" aria-hidden="true" />
                <span class="line-through decoration-muted/40">{{ t }}</span>
              </motion.li>
            </ul>
            <p class="mt-auto pt-5 text-[13px] text-muted">Leads and messages slip through the gaps.</p>
          </div>
        </Reveal>

        <!-- Arrow -->
        <Reveal :delay="0.2" class="flex justify-center">
          <span class="grid size-11 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-lg shadow-brand-600/30">
            <ArrowRight class="hidden size-5 sm:block" aria-hidden="true" />
            <ArrowDown class="size-5 sm:hidden" aria-hidden="true" />
          </span>
        </Reveal>

        <!-- After: one platform -->
        <Reveal :delay="0.3" class="h-full">
          <div class="relative flex h-full flex-col overflow-hidden rounded-2xl bg-teal-900 p-5 text-white shadow-2xl shadow-teal-900/25">
            <div aria-hidden="true" class="absolute -top-16 -right-16 size-48 rounded-full bg-teal-400/20 blur-2xl" />
            <div class="relative flex items-center gap-2.5">
              <span class="grid h-9 w-14 place-items-center rounded-lg bg-white"><img src="/images/logo-mark.png" alt="" class="h-6 w-auto" width="280" height="120" /></span>
              <span class="font-display text-sm font-semibold tracking-wide">METALINK <span class="text-teal-400">VISION</span></span>
            </div>
            <p class="relative mt-3 font-display text-base font-semibold">One platform, every step</p>
            <ul class="relative mt-4 grid grid-cols-2 gap-2.5">
              <motion.li
                v-for="(p, i) in trusted.pillars"
                :key="p.title"
                class="rounded-xl border border-white/10 bg-white/[0.06] p-3 transition-colors duration-300 hover:bg-white/[0.12]"
                :initial="{ opacity: 0, scale: 0.92 }"
                :whileInView="{ opacity: 1, scale: 1 }"
                :inViewOptions="{ once: true }"
                :transition="{ duration: 0.5, delay: 0.4 + i * 0.08, ease: easeOut }"
              >
                <component :is="p.icon" class="size-5 text-teal-400" aria-hidden="true" />
                <span class="mt-2 block text-[13px] leading-snug font-semibold">{{ p.title }}</span>
              </motion.li>
            </ul>
            <p class="relative mt-auto flex items-center gap-2 pt-5 text-[13px] text-white/70">
              <span aria-hidden="true" class="size-1.5 rounded-full bg-teal-400 shadow-[0_0_8px_rgb(0_194_209)]" />
              Everything in one place, updated live
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
</template>
