<script setup>
// Pill under the hero hub that cycles through what the AI is doing.
// Its own component so each tick re-renders only this pill, not the whole hero animation.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { AnimatePresence, motion } from 'motion-v'
import { easeOut } from '../composables/motion'

const props = defineProps({ tasks: { type: Array, required: true } })
const i = ref(0)
let timer
onMounted(() => {
  timer = setInterval(() => (i.value = (i.value + 1) % props.tasks.length), 2600)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <span class="inline-flex items-center gap-2 rounded-full border border-line bg-white/90 py-1 pr-3.5 pl-3 text-xs font-medium text-ink/80 shadow-xs">
    <span aria-hidden="true" class="relative flex size-2"><span class="absolute inset-0 animate-ping rounded-full bg-brand-400/60" /><span class="relative size-2 rounded-full bg-brand-400" /></span>
    <span class="relative h-5 w-56 overflow-hidden text-left">
      <AnimatePresence mode="wait" :initial="false">
        <motion.span
          :key="i"
          class="absolute inset-0 truncate leading-5"
          :initial="{ y: 8, opacity: 0 }"
          :animate="{ y: 0, opacity: 1 }"
          :exit="{ y: -8, opacity: 0 }"
          :transition="{ duration: 0.35, ease: easeOut }"
        >{{ tasks[i] }}…</motion.span>
      </AnimatePresence>
    </span>
  </span>
</template>
