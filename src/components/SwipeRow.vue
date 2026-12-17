<script setup>
// Phones: a horizontal swipe row (cards snap into place, the next one peeks in, dots below).
// From `from` up (sm or md): a normal grid, using the `grid` classes passed in.
// Each section passes its own `effect` so the entrances differ as you scroll.
// Usage: <SwipeRow :items="list" grid="sm:grid-cols-2 xl:grid-cols-3" v-slot="{ item, index }">…</SwipeRow>
import { ref } from 'vue'
import { motion } from 'motion-v'
import { effects, stagger } from '../composables/motion'

const props = defineProps({
  items: { type: Array, required: true },
  grid: { type: String, default: '' },
  from: { type: String, default: 'sm' }, // breakpoint where the grid takes over
  itemClass: { type: Function, default: () => '' },
  label: { type: String, default: 'Items' },
  dark: { type: Boolean, default: false },
  effect: { type: String, default: 'rise' }, // rise | tilt | pop | focus | flip (see composables/motion.js)
})

// Tailwind needs literal class names, so each breakpoint is spelled out.
const modes = {
  sm: {
    list: 'sm:mx-0 sm:grid sm:snap-none sm:overflow-visible sm:px-0 sm:pb-0',
    item: 'sm:w-auto',
    dots: 'sm:hidden',
  },
  md: {
    list: 'md:mx-0 md:grid md:snap-none md:overflow-visible md:px-0 md:pb-0',
    item: 'md:w-auto',
    dots: 'md:hidden',
  },
}
const m = modes[props.from] || modes.sm

const list = ref(null)
const active = ref(0)

function onScroll() {
  const el = list.value
  const first = el?.firstElementChild
  if (!first) return
  const step = first.getBoundingClientRect().width + 12 // card + gap-3
  active.value = Math.min(props.items.length - 1, Math.round(el.scrollLeft / step))
}
function go(i) {
  const card = list.value?.children[i]
  if (card) list.value.scrollTo({ left: card.offsetLeft - list.value.firstElementChild.offsetLeft, behavior: 'smooth' })
}
</script>

<template>
  <div>
    <motion.ul
      ref="list"
      :variants="stagger"
      initial="hidden"
      whileInView="show"
      :inViewOptions="{ once: true, margin: '-40px' }"
      :aria-label="label"
      class="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1"
      :class="[m.list, grid]"
      @scroll.passive="onScroll"
    >
      <motion.li
        v-for="(item, index) in items"
        :key="item.title || item.href || index"
        :variants="effects[effect] || effects.rise"
        class="w-[82%] shrink-0 snap-start"
        :class="[m.item, itemClass(index)]"
      >
        <slot :item="item" :index="index" />
      </motion.li>
    </motion.ul>

    <!-- Position dots (phones only). Buttons so they also work by keyboard. -->
    <div class="mt-4 flex justify-center gap-1.5" :class="m.dots">
      <button
        v-for="(_, i) in items"
        :key="i"
        type="button"
        class="h-1.5 rounded-full transition-all duration-300"
        :class="[i === active ? 'w-6' : 'w-1.5', i === active ? (dark ? 'bg-teal-400' : 'bg-teal-900') : (dark ? 'bg-white/25' : 'bg-teal-900/20')]"
        :aria-label="`Show item ${i + 1} of ${items.length}`"
        :aria-current="i === active ? 'true' : undefined"
        @click="go(i)"
      />
    </div>
  </div>
</template>
