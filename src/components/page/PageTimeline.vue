<script setup>
// Numbered vertical journey; the line fills in as you scroll past.
import { ref } from 'vue'
import { motion, useScroll, useSpring } from 'motion-v'
import { easeOut } from '../../composables/motion'

defineProps({ items: { type: Array, required: true } })

const tl = ref(null)
const { scrollYProgress } = useScroll({ target: tl, offset: ['start 75%', 'end 60%'] })
const tlProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
const pad = (i) => String(i + 1).padStart(2, '0')
</script>

<template>
  <ol ref="tl" class="relative">
    <span aria-hidden="true" class="absolute top-3 bottom-3 left-4 w-px bg-line" />
    <motion.span aria-hidden="true" :style="{ scaleY: tlProgress }" class="absolute top-3 bottom-3 left-4 w-px origin-top bg-gradient-to-b from-brand-400 to-brand-600" />
    <motion.li
      v-for="(s, i) in items"
      :key="s.title"
      class="relative pb-3 pl-12 last:pb-0"
      :initial="{ opacity: 0, x: 16 }"
      :whileInView="{ opacity: 1, x: 0 }"
      :inViewOptions="{ once: true, margin: '-40px' }"
      :transition="{ duration: 0.6, ease: easeOut }"
    >
      <span
        aria-hidden="true"
        class="absolute top-3 left-0 grid size-8 place-items-center rounded-full border-4 border-teal-50 font-display text-[11px] font-semibold"
        :class="i === items.length - 1 ? 'bg-brand-600 text-white' : 'bg-teal-900 text-white'"
      >{{ pad(i) }}</span>
      <div class="rounded-xl border border-line bg-white px-4 py-3 transition-[border-color,box-shadow] duration-300 hover:border-teal-400/60 hover:shadow-md hover:shadow-teal-900/5">
        <h4 class="font-display text-xs font-semibold tracking-[0.14em] text-brand-600 uppercase">{{ s.title }}</h4>
        <p class="mt-0.5 text-[15px] text-ink">{{ s.text }}</p>
      </div>
    </motion.li>
  </ol>
</template>
