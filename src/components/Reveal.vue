<script setup>
// Fades and lifts its content into view once, when scrolled to.
import { motion } from 'motion-v'
import { easeOut } from '../composables/motion'

defineProps({
  delay: { type: Number, default: 0 },
  y: { type: Number, default: 28 },
})
</script>

<template>
  <motion.div
    :initial="{ opacity: 0, y }"
    :whileInView="{ opacity: 1, y: 0 }"
    :inViewOptions="{ once: true, margin: '-40px' }"
    :transition="{ duration: 0.9, delay, ease: easeOut }"
  >
    <slot />
  </motion.div>
</template>
