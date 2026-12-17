<script setup>
// The hub of the hero diagram: the MetaLink eye mark in a glass orb with orbiting nodes,
// echoing the connected nodes of the logo. Fills its parent (keep the parent square).
import { motion } from 'motion-v'
import { easeOut } from '../composables/motion'
</script>

<template>
  <div class="relative size-full">
    <!-- Soft cyan glow -->
    <div aria-hidden="true" class="absolute -inset-[35%] rounded-full bg-[radial-gradient(closest-side,rgb(0_194_209/0.22),transparent)]" />
    <!-- Outer ring with three orbiting nodes -->
    <div aria-hidden="true" class="absolute inset-0 rounded-full bg-gradient-to-br from-brand-400 via-brand-600 to-teal-900 p-[3px] shadow-[0_24px_60px_-18px_rgb(0_122_134/0.7)]">
      <div class="size-full rounded-full bg-gradient-to-b from-teal-50 to-brand-100/60" />
    </div>
    <div aria-hidden="true" class="animate-spin-slow absolute inset-[7%] rounded-full border border-dashed border-brand-400/50">
      <span class="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-brand-400 shadow-[0_0_12px_rgb(0_194_209)]" />
      <span class="absolute bottom-[12%] left-[4%] size-2.5 rounded-full bg-teal-900" />
      <span class="absolute right-[4%] bottom-[12%] size-2.5 rounded-full bg-brand-600" />
    </div>
    <!-- Core: the logo mark -->
    <motion.div
      class="absolute inset-[17%] grid place-items-center rounded-full bg-white shadow-[0_10px_30px_-8px_rgb(0_64_77/0.35),inset_0_0_0_1px_rgb(0_194_209/0.25)]"
      :initial="{ opacity: 0, scale: 0.6 }"
      :animate="{ opacity: 1, scale: 1 }"
      :transition="{ duration: 0.9, delay: 0.5, ease: easeOut }"
    >
      <img src="/images/logo-mark.png" alt="" class="w-[80%]" width="280" height="120" />
    </motion.div>
  </div>
</template>
