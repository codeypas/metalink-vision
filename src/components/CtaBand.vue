<script setup>
// Closing banner (coral red, to stand out from the dark teal sections).
// Defaults are the home page's; each Features page passes its own copy.
import { computed } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import Reveal from './Reveal.vue'
import Magnetic from './Magnetic.vue'
import AppLink from './AppLink.vue'

const props = defineProps({
  label: { type: String, default: '' },
  title: { type: String, default: 'Ready to see it with your own data?' },
  text: { type: [String, Array], default: '' },
  tagline: { type: String, default: '' },
  buttons: { type: Array, default: () => ['Get Started Free', 'Talk to Sales'] },
})

const texts = computed(() => [].concat(props.text || []))
const btns = computed(() =>
  props.buttons.map((b) => (typeof b === 'string' ? { label: b, to: '#contact' } : { to: '#contact', ...b })),
)
</script>

<template>
  <section class="section-y">
    <div class="container-x">
      <Reveal class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#c2412c] to-[#9c2f1c] px-6 py-10 text-center text-white sm:px-12 sm:py-12">
        <div aria-hidden="true" class="absolute -top-24 -left-24 size-72 rounded-full bg-white/10 blur-3xl" />
        <p v-if="label" class="relative font-display text-lg font-medium text-white/85 sm:text-xl">{{ label }}</p>
        <h2 class="relative mx-auto max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl" :class="label ? 'mt-2' : ''">{{ title }}</h2>
        <p v-for="(t, i) in texts" :key="i" class="relative mx-auto mt-4 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">{{ t }}</p>
        <p v-if="tagline" class="relative mt-5 font-display text-sm font-semibold tracking-wide text-white/90 sm:text-base">{{ tagline }}</p>
        <div class="relative mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <template v-for="(b, i) in btns" :key="b.label">
            <Magnetic v-if="i === 0">
              <AppLink :to="b.to" class="btn group w-full bg-white px-6 py-3.5 text-[#9c2f1c] hover:bg-[#fbe4df] sm:w-auto">
                {{ b.label }} <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </AppLink>
            </Magnetic>
            <AppLink v-else :to="b.to" class="btn-ghost-dark px-6 py-3.5">{{ b.label }}</AppLink>
          </template>
        </div>
      </Reveal>
    </div>
  </section>
</template>
