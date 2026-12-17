<script setup>
// Section header: optional small label, serif title and optional supporting text, stacked on the left.
// The title resolves word by word out of a blur as it scrolls in (the site's "AI" signature move).
import { computed } from 'vue'
import { motion } from 'motion-v'
import { easeOut } from '../composables/motion'
import Reveal from './Reveal.vue'

const props = defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  text: { type: String, default: '' },
  dark: { type: Boolean, default: false },
})

const words = computed(() => props.title.split(' '))
const parent = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } }
const word = {
  hidden: { opacity: 0, y: '0.5em', filter: 'blur(8px)' },
  show: { opacity: 1, y: '0em', filter: 'blur(0px)', transition: { duration: 0.7, ease: easeOut } },
}
</script>

<template>
  <div class="max-w-3xl">
    <Reveal v-if="eyebrow">
      <p :class="dark ? 'eyebrow-dark' : 'eyebrow'">{{ eyebrow }}</p>
    </Reveal>
    <motion.h2
      :variants="parent"
      initial="hidden"
      whileInView="show"
      :inViewOptions="{ once: true, margin: '-40px' }"
      class="text-[1.75rem] leading-[1.12] font-semibold sm:text-4xl lg:text-[2.6rem]"
      :class="[dark ? 'text-white' : 'text-teal-900', eyebrow ? 'mt-3' : '']"
    >
      <span class="sr-only">{{ title }}</span>
      <span aria-hidden="true">
        <template v-for="(w, i) in words" :key="i">
          <motion.span :variants="word" class="inline-block">{{ w }}</motion.span>{{ i < words.length - 1 ? ' ' : '' }}
        </template>
      </span>
    </motion.h2>
    <Reveal v-if="text" :delay="0.15" class="mt-4">
      <p class="text-base leading-7 sm:text-[17px] sm:leading-8" :class="dark ? 'text-white/70' : 'text-muted'">{{ text }}</p>
    </Reveal>
  </div>
</template>
