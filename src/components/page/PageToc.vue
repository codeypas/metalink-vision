<script setup>
// Sticky "on this page" bar: highlights the section in view, click to glide there.
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { motion } from 'motion-v'
import { scrollToTarget } from '../../composables/motion'

const props = defineProps({ sections: { type: Array, required: true } })

const bar = ref(null)
const strip = ref(null)
const active = ref(props.sections[0]?.id)
let io

onMounted(() => {
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) active.value = e.target.id
    },
    { rootMargin: '-35% 0px -60% 0px' },
  )
  props.sections.forEach((s) => {
    const el = document.getElementById(s.id)
    if (el) io.observe(el)
  })
})
onBeforeUnmount(() => io?.disconnect())

// Keep the active chip visible in the horizontally scrolling strip (phones).
watch(active, async (id) => {
  await nextTick()
  const chip = strip.value?.querySelector(`[data-id="${id}"]`)
  if (!chip) return
  const s = strip.value
  const left = chip.getBoundingClientRect().left - s.getBoundingClientRect().left + s.scrollLeft
  s.scrollTo({ left: left - s.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' })
})

function go(id) {
  const header = document.querySelector('header')?.offsetHeight ?? 64
  scrollToTarget(`#${id}`, { offset: -(header + (bar.value?.offsetHeight ?? 52)) + 1 })
  active.value = id
}
</script>

<template>
  <div ref="bar" class="sticky top-16 z-40 border-y border-line/80 bg-white/85 backdrop-blur-xl lg:top-[72px]">
    <nav aria-label="On this page" class="container-x">
      <!-- The list is centred only when it fits (mx-auto + w-max). Centring with justify-center
           pushed the first chips off the left edge, where they could not be scrolled back. -->
      <div ref="strip" class="no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
      <ul class="mx-auto flex w-max gap-1 py-2">
        <li v-for="s in sections" :key="s.id" :data-id="s.id" class="shrink-0">
          <!-- .stop keeps the smooth-scroll library from also handling this anchor -->
          <a
            :href="`#${s.id}`"
            class="relative isolate block rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors duration-300"
            :class="active === s.id ? 'text-white' : 'text-ink/70 hover:bg-teal-50 hover:text-teal-900'"
            :aria-current="active === s.id ? 'location' : undefined"
            @click.stop.prevent="go(s.id)"
          >
            <motion.span
              v-if="active === s.id"
              layoutId="toc-pill"
              class="absolute inset-0 -z-10 rounded-full bg-teal-900"
              :transition="{ type: 'spring', stiffness: 380, damping: 34 }"
            />
            {{ s.nav }}
          </a>
        </li>
      </ul>
      </div>
    </nav>
  </div>
</template>
