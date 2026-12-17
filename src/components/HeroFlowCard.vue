<script setup>
// One card of the hero diagram: a Features-menu item (icon, title, one line) linking to its page.
import { ArrowRight } from 'lucide-vue-next'
import AppLink from './AppLink.vue'

defineProps({ node: { type: Object, required: true } })
</script>

<template>
  <AppLink
    :to="node.to"
    class="group flex items-center gap-3 rounded-2xl border border-line/80 bg-white/90 p-3 shadow-[0_12px_32px_-14px_rgb(0_64_77/0.25)] backdrop-blur transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-brand-400/50 hover:shadow-[0_18px_40px_-16px_rgb(0_64_77/0.35)] xl:p-3.5"
  >
    <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white shadow-md shadow-teal-900/15 xl:size-11" :class="node.tone">
      <component :is="node.icon" class="size-5" aria-hidden="true" />
    </span>
    <span class="min-w-0 flex-1 text-left">
      <span class="block text-sm leading-5 font-semibold text-teal-900">{{ node.title }}</span>
      <span class="block text-xs leading-4 text-muted">{{ node.text }}</span>
    </span>
    <ArrowRight
      class="size-4 shrink-0 text-brand-600 opacity-50 transition-[transform,opacity] duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
      aria-hidden="true"
    />
  </AppLink>
</template>
