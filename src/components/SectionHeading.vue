<script setup>
// Section header: title and optional supporting text, stacked on the left.
import Reveal from './Reveal.vue'

defineProps({
  title: { type: String, required: true },
  text: { type: String, default: '' },
  dark: { type: Boolean, default: false },
})
</script>

<template>
  <div class="max-w-3xl">
    <Reveal>
      <h2
        class="text-[1.85rem] leading-tight font-semibold tracking-tight sm:text-4xl lg:text-[2.6rem]"
        :class="dark ? 'text-white' : 'text-teal-900'"
      >
        {{ title }}
      </h2>
    </Reveal>
    <Reveal v-if="text" :delay="0.08" class="mt-3">
      <p class="text-base leading-7 sm:text-[17px] sm:leading-8" :class="dark ? 'text-white/70' : 'text-muted'">{{ text }}</p>
    </Reveal>
  </div>
</template>
