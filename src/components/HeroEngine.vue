<script setup>
// The glowing "AI Engine" hub in the middle of the hero diagram. Fills its parent (keep it square).
import { motion } from 'motion-v'
import { Sparkles } from 'lucide-vue-next'
import { easeOut } from '../composables/motion'
</script>

<template>
  <div class="relative size-full">
    <!-- Soft cyan glow -->
    <div aria-hidden="true" class="absolute -inset-[35%] rounded-full bg-[radial-gradient(closest-side,rgb(0_194_209/0.22),transparent)]" />
    <!-- Outer glass ring + slow dashed orbit -->
    <div aria-hidden="true" class="absolute inset-0 rounded-full border border-brand-400/30 bg-white/70 shadow-[0_0_60px_-12px_rgb(0_194_209/0.55)] backdrop-blur" />
    <div aria-hidden="true" class="animate-spin-slow absolute inset-[5%] rounded-full border border-dashed border-brand-400/45" />
    <!-- Core -->
    <motion.div
      class="absolute inset-[13%] grid place-items-center rounded-full bg-gradient-to-br from-brand-400 via-brand-600 to-teal-900 text-white shadow-[0_20px_50px_-12px_rgb(0_122_134/0.75)]"
      :initial="{ opacity: 0, scale: 0.6 }"
      :animate="{ opacity: 1, scale: 1 }"
      :transition="{ duration: 0.9, delay: 0.5, ease: easeOut }"
    >
      <span class="flex flex-col items-center">
        <Sparkles class="size-5 xl:size-6" aria-hidden="true" />
        <span class="mt-1 font-display text-xl leading-tight font-semibold xl:text-2xl">AI Engine</span>
      </span>
    </motion.div>
  </div>
</template>
