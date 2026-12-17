<script setup>
// Pricing: three plans, price on request (same plans and wording as metalink.vision/pricing).
import { motion } from 'motion-v'
import { ArrowRight, Check, Minus } from 'lucide-vue-next'
import { pricing } from '../data/content'
import { fadeUp, stagger, staggerItem } from '../composables/motion'
import AppLink from '../components/AppLink.vue'
import Contact from '../components/Contact.vue'
</script>

<template>
  <div>
    <!-- Intro -->
    <section class="relative overflow-hidden bg-gradient-to-b from-teal-50 via-white to-white pt-28 pb-8 sm:pt-32 sm:pb-10">
      <div aria-hidden="true" class="bg-grid absolute inset-0" />
      <div aria-hidden="true" class="absolute top-[-12rem] left-1/2 h-[34rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(0_194_209/0.14),transparent)]" />
      <div class="relative container-x text-center">
        <motion.p v-bind="fadeUp(0)" class="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-brand-600 shadow-xs sm:text-sm">
          Pricing
        </motion.p>
        <motion.h1 v-bind="fadeUp(0.08)" class="mx-auto mt-5 max-w-3xl text-[2.25rem] leading-[1.08] font-bold text-teal-900 sm:text-5xl lg:text-6xl">
          {{ pricing.titleStart }}
          <span class="bg-gradient-to-r from-brand-600 to-[#0096a3] bg-clip-text pr-1 text-transparent italic">{{ pricing.titleHighlight }}</span>
        </motion.h1>
        <motion.p v-bind="fadeUp(0.16)" class="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{{ pricing.text }}</motion.p>
        <motion.div v-bind="fadeUp(0.24)" class="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <AppLink to="#contact" class="btn-primary group px-6 py-3.5 text-[15px]">
            Book a free demo <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </AppLink>
          <AppLink to="#contact" class="btn-secondary px-6 py-3.5 text-[15px]">Talk to sales</AppLink>
        </motion.div>
      </div>
    </section>

    <!-- Plans -->
    <section class="pt-6 pb-12 sm:pb-14 lg:pb-16">
      <div class="container-x">
        <motion.ul
          :variants="stagger"
          initial="hidden"
          whileInView="show"
          :inViewOptions="{ once: true, margin: '-40px' }"
          class="mx-auto grid max-w-6xl gap-5 md:grid-cols-3 md:items-stretch"
        >
          <motion.li
            v-for="plan in pricing.plans"
            :key="plan.name"
            :variants="staggerItem"
            class="relative flex flex-col rounded-3xl border p-6 transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 sm:p-7"
            :class="plan.featured
              ? 'border-teal-900 bg-teal-900 text-white shadow-2xl shadow-teal-900/25'
              : 'border-line bg-white hover:shadow-xl hover:shadow-teal-900/5'"
          >
            <p v-if="plan.featured" class="mb-3 self-start rounded-full bg-teal-400/15 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-teal-400 uppercase">
              {{ plan.featured }}
            </p>
            <h2 class="text-2xl font-semibold" :class="plan.featured ? 'text-white' : 'text-teal-900'">{{ plan.name }}</h2>
            <p class="mt-3 font-display text-3xl leading-tight font-bold" :class="plan.featured ? 'text-teal-400' : 'text-brand-600'">Price on request</p>
            <p class="mt-3 text-sm leading-6" :class="plan.featured ? 'text-white/75' : 'text-muted'">{{ plan.text }}</p>

            <ul class="mt-6 space-y-3 border-t pt-6 text-sm" :class="plan.featured ? 'border-white/15' : 'border-line'">
              <li
                v-for="(f, i) in pricing.features"
                :key="f"
                class="flex items-start gap-2.5"
                :class="plan.includes.includes(i) ? '' : 'opacity-45'"
              >
                <span
                  class="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full"
                  :class="plan.includes.includes(i)
                    ? (plan.featured ? 'bg-teal-400 text-teal-900' : 'bg-brand-600 text-white')
                    : (plan.featured ? 'bg-white/15 text-white' : 'bg-teal-50 text-muted')"
                >
                  <Check v-if="plan.includes.includes(i)" class="size-3" :stroke-width="3" aria-hidden="true" />
                  <Minus v-else class="size-3" :stroke-width="3" aria-hidden="true" />
                </span>
                <span :class="plan.featured ? 'text-white/90' : 'text-ink'">
                  {{ f }}<span class="sr-only">{{ plan.includes.includes(i) ? ' (included)' : ' (not included)' }}</span>
                </span>
              </li>
            </ul>

            <AppLink
              to="#contact"
              class="group mt-8 w-full"
              :class="plan.featured ? 'btn bg-white text-teal-900 hover:bg-teal-50' : 'btn-primary'"
            >
              Talk to sales <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </AppLink>
          </motion.li>
        </motion.ul>
        <p class="mx-auto mt-6 max-w-xl text-center text-sm text-muted">Every plan includes guided onboarding. Not sure which fits? Tell us how your team works and we will recommend one.</p>
      </div>
    </section>

    <Contact default-interest="Full platform overview" />
  </div>
</template>
