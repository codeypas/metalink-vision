<script setup>
// Wrapper that gently pulls its content toward the cursor.
import { motion, useMotionValue, useSpring } from 'motion-v'

const props = defineProps({ strength: { type: Number, default: 0.3 } })

const x = useMotionValue(0)
const y = useMotionValue(0)
const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 })
const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 })

function onMove(e) {
  if (e.pointerType !== 'mouse') return
  const r = e.currentTarget.getBoundingClientRect()
  x.set((e.clientX - (r.left + r.width / 2)) * props.strength)
  y.set((e.clientY - (r.top + r.height / 2)) * props.strength)
}
function reset() {
  x.set(0)
  y.set(0)
}
</script>

<template>
  <motion.div :style="{ x: sx, y: sy }" class="inline-flex" @pointermove="onMove" @pointerleave="reset">
    <slot />
  </motion.div>
</template>
