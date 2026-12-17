<script setup>
// Animates its content into view once, when scrolled to.
// from: 'up' (default) | 'left' | 'right' | 'zoom' | 'blur'
import { computed } from 'vue'
import { motion } from 'motion-v'
import { easeOut } from '../composables/motion'

const props = defineProps({
  delay: { type: Number, default: 0 },
  y: { type: Number, default: 28 },
  from: { type: String, default: 'up' },
})

const start = computed(() => {
  switch (props.from) {
    case 'left': return { opacity: 0, x: -48 }
    case 'right': return { opacity: 0, x: 48 }
    case 'zoom': return { opacity: 0, scale: 0.92 }
    case 'blur': return { opacity: 0, y: 16, filter: 'blur(10px)' }
    default: return { opacity: 0, y: props.y }
  }
})
const end = { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }
</script>

<template>
  <motion.div
    :initial="start"
    :whileInView="end"
    :inViewOptions="{ once: true, margin: '-40px' }"
    :transition="{ duration: 0.9, delay, ease: easeOut }"
  >
    <slot />
  </motion.div>
</template>
