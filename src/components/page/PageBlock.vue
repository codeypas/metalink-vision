<script setup>
// Renders one content block of a page section (see the list of types in data/pages.js).
import { computed } from 'vue'
import { motion } from 'motion-v'
import {
  ArrowDown, ArrowRight, Check, ChevronRight, CircleCheck, Flame, Minus, Plus, Quote, Snowflake, Sparkles, Thermometer, X,
} from 'lucide-vue-next'
import { easeOut, stagger, staggerItem, spotlight } from '../../composables/motion'
import AppLink from '../AppLink.vue'
import PageTimeline from './PageTimeline.vue'

const props = defineProps({
  block: { type: Object, required: true },
  dark: { type: Boolean, default: false },
  wide: { type: Boolean, default: false }, // full-width (stacked) section
})

const b = computed(() => props.block)
const inView = { once: true, margin: '-60px' }

/* ---- Grids: the last card stretches to fill its row, so rows never leave a gap ---- */
// Class list kept literal so Tailwind generates it:
// sm:col-span-1 sm:col-span-2 md:col-span-1 md:col-span-2 lg:col-span-1 lg:col-span-2 lg:col-span-3
// xl:col-span-1 xl:col-span-2 xl:col-span-3 xl:col-span-4
const gridFor = {
  4: { cls: 'sm:grid-cols-2 xl:grid-cols-4', bps: [['sm', 2], ['xl', 4]] },
  3: { cls: 'sm:grid-cols-2 lg:grid-cols-3', bps: [['sm', 2], ['lg', 3]] },
  2: { cls: 'sm:grid-cols-2', bps: [['sm', 2]] },
  p2: { cls: 'md:grid-cols-2', bps: [['md', 2]] },
  p3: { cls: 'md:grid-cols-2 xl:grid-cols-3', bps: [['md', 2], ['xl', 3]] },
}
const lastSpan = (g, n) =>
  g.bps.map(([bp, c]) => `${bp}:col-span-${n % c === 0 ? 1 : c - (n % c) + 1}`).join(' ')

const cardGrid = computed(() => gridFor[b.value.cols ?? 3])
const problemGrid = computed(() => gridFor[b.value.items?.length % 2 === 0 ? 'p2' : 'p3'])
const spanOf = (g, i) => (i === b.value.items.length - 1 ? lastSpan(g, b.value.items.length) : '')

/* ---- Checklists ---- */
const listCols = computed(() => {
  const c = b.value.half ? Math.min(b.value.cols ?? 2, 2) : (b.value.cols ?? 2)
  return { 1: '', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3' }[c]
})
const panel = computed(() =>
  props.dark
    ? 'border-white/10 bg-white/[0.04]'
    : b.value.tinted
      ? 'border-brand-100 bg-brand-50/70'
      : 'border-line bg-white',
)

/* ---- Statement: sentences appear one after another ---- */
const sentences = computed(() => (b.value.text ?? '').split(/(?<=[.!?])\s+/))

/* ---- Lead temperature ---- */
const temps = {
  HOT: { icon: Flame, tone: 'bg-orange-50 text-orange-600', bar: 'bg-orange-500', w: '92%' },
  WARM: { icon: Thermometer, tone: 'bg-amber-50 text-amber-600', bar: 'bg-amber-400', w: '62%' },
  COLD: { icon: Snowflake, tone: 'bg-sky-50 text-sky-600', bar: 'bg-sky-400', w: '24%' },
}

const btnLabel = (x) => (typeof x === 'string' ? x : x.label)
const btnTo = (x) => (typeof x === 'string' ? '#contact' : (x.to ?? '#contact'))
const pad = (i) => String(i + 1).padStart(2, '0')
</script>

<template>
  <!-- Paragraphs -->
  <div v-if="b.type === 'text'" class="space-y-3">
    <motion.p
      v-for="(t, i) in b.texts"
      :key="i"
      class="text-base leading-7 sm:text-[17px] sm:leading-8"
      :class="dark ? 'text-white/75' : 'text-ink/80'"
      :initial="{ opacity: 0, y: 16 }"
      :whileInView="{ opacity: 1, y: 0 }"
      :inViewOptions="inView"
      :transition="{ duration: 0.8, delay: i * 0.06, ease: easeOut }"
    >{{ t }}</motion.p>
  </div>

  <!-- Big statement line -->
  <p
    v-else-if="b.type === 'statement'"
    class="!text-left font-display leading-snug font-semibold tracking-tight"
    :class="[b.small ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl', dark ? 'text-white' : 'text-teal-900']"
  >
    <template v-for="(s, i) in sentences" :key="i">
      <motion.span
        class="inline-block"
        :class="i === sentences.length - 1 && sentences.length > 1 ? (dark ? 'text-teal-400' : 'text-brand-600') : ''"
        :initial="{ opacity: 0, y: 14, filter: 'blur(4px)' }"
        :whileInView="{ opacity: 1, y: 0, filter: 'blur(0px)' }"
        :inViewOptions="inView"
        :transition="{ duration: 0.7, delay: i * 0.12, ease: easeOut }"
      >{{ s }}</motion.span>{{ ' ' }}
    </template>
  </p>

  <!-- Checklist card -->
  <motion.div
    v-else-if="b.type === 'checklist'"
    class="rounded-2xl border p-5 sm:p-6"
    :class="panel"
    :initial="{ opacity: 0, y: 24 }"
    :whileInView="{ opacity: 1, y: 0 }"
    :inViewOptions="inView"
    :transition="{ duration: 0.8, ease: easeOut }"
  >
    <h3 v-if="b.title" class="text-base font-semibold sm:text-lg" :class="dark ? 'text-white' : 'text-teal-900'">{{ b.title }}</h3>
    <p v-if="b.note" class="mt-1 text-sm" :class="dark ? 'text-white/60' : 'text-muted'">{{ b.note }}</p>
    <motion.ul
      class="grid gap-x-6 gap-y-3"
      :class="[listCols, b.title || b.note ? 'mt-4' : '']"
      :variants="stagger"
      initial="hidden"
      whileInView="show"
      :inViewOptions="inView"
    >
      <motion.li
        v-for="item in b.items"
        :key="item"
        :variants="staggerItem"
        class="flex items-start gap-2.5 text-[15px] leading-6"
        :class="dark ? 'text-white/85' : 'text-ink'"
      >
        <span
          class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full"
          :class="b.cross ? 'bg-orange-500/15 text-orange-400' : dark ? 'bg-teal-400/15 text-teal-400' : 'bg-brand-600/10 text-brand-600'"
        >
          <X v-if="b.cross" class="size-3" :stroke-width="3" aria-hidden="true" />
          <Check v-else class="size-3" :stroke-width="3" aria-hidden="true" />
        </span>
        {{ item }}
      </motion.li>
    </motion.ul>
    <p v-if="b.footer" class="mt-5 border-t pt-4 text-sm leading-6" :class="dark ? 'border-white/10 text-white/70' : 'border-line text-muted'">{{ b.footer }}</p>
  </motion.div>

  <!-- Chips -->
  <div v-else-if="b.type === 'chips'">
    <h3 v-if="b.title" class="text-base font-semibold sm:text-lg" :class="dark ? 'text-white' : 'text-teal-900'">{{ b.title }}</h3>
    <motion.ul
      class="flex flex-wrap gap-2"
      :class="b.title ? 'mt-3' : ''"
      :variants="{ hidden: {}, show: { transition: { staggerChildren: 0.035 } } }"
      initial="hidden"
      whileInView="show"
      :inViewOptions="inView"
    >
      <motion.li
        v-for="c in b.items"
        :key="c"
        :variants="{ hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: easeOut } } }"
        class="cursor-default rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors duration-300"
        :class="dark ? 'border-white/15 bg-white/5 text-white hover:bg-white hover:text-teal-900' : 'border-line bg-white text-teal-900 hover:border-teal-900 hover:bg-teal-900 hover:text-white'"
      >{{ c }}</motion.li>
    </motion.ul>
  </div>

  <!-- Feature cards -->
  <div v-else-if="b.type === 'cards'">
    <h3 v-if="b.title" class="mb-4 text-lg font-semibold" :class="dark ? 'text-white' : 'text-teal-900'">{{ b.title }}</h3>
    <motion.ul class="grid gap-4" :class="cardGrid.cls" :variants="stagger" initial="hidden" whileInView="show" :inViewOptions="inView">
      <motion.li v-for="(c, i) in b.items" :key="c.title" :variants="staggerItem" :class="spanOf(cardGrid, i)" class="h-full">
        <article
          class="spotlight group h-full rounded-2xl border transition-[translate,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
          :class="[
            dark ? 'spotlight-dark border-white/10 bg-white/[0.04] hover:border-teal-400/40' : 'border-line bg-white hover:border-teal-400/50 hover:shadow-xl hover:shadow-teal-900/5',
            b.compact ? 'flex gap-4 p-5' : b.small ? 'p-5' : 'p-5 sm:p-6',
          ]"
          @pointermove="spotlight"
        >
          <span
            class="grid shrink-0 place-items-center rounded-xl transition-colors duration-500"
            :class="[
              b.compact ? 'size-10' : 'size-11',
              dark ? 'bg-teal-400/15 text-teal-400 group-hover:bg-teal-400 group-hover:text-teal-900' : 'bg-teal-50 text-teal-900 group-hover:bg-brand-600 group-hover:text-white',
            ]"
          >
            <component :is="c.icon" class="size-5" aria-hidden="true" />
          </span>
          <div>
            <h4 class="font-semibold" :class="[b.compact ? 'text-[15px]' : 'mt-4 text-base sm:text-[17px]', dark ? 'text-white' : 'text-teal-900']">{{ c.title }}</h4>
            <!-- Short texts aren't justified: in narrow cards that leaves big gaps between words. -->
            <p class="mt-1.5 text-sm leading-6" :class="[dark ? 'text-white/70' : 'text-muted', c.text.length < 90 ? '!text-left' : '']">{{ c.text }}</p>
          </div>
        </article>
      </motion.li>
    </motion.ul>
  </div>

  <!-- Flow: step → step → step -->
  <div v-else-if="b.type === 'flow'">
    <h3 v-if="b.title" class="mb-3 text-base font-semibold sm:text-lg" :class="dark ? 'text-white' : 'text-teal-900'">{{ b.title }}</h3>
    <motion.ol
      class="flex flex-wrap items-center gap-y-3"
      :variants="{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }"
      initial="hidden"
      whileInView="show"
      :inViewOptions="inView"
    >
      <motion.li
        v-for="(f, i) in b.items"
        :key="f"
        class="flex items-center"
        :variants="{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: easeOut } } }"
      >
        <span
          class="flex items-center gap-2 rounded-full border py-1.5 pr-3.5 pl-1.5 text-sm font-medium whitespace-nowrap"
          :class="i === b.items.length - 1
            ? 'border-brand-600 bg-brand-600 text-white shadow-md shadow-brand-600/25'
            : dark ? 'border-white/15 bg-white/5 text-white' : 'border-line bg-white text-teal-900'"
        >
          <span
            class="grid size-6 place-items-center rounded-full text-[11px] font-semibold"
            :class="i === b.items.length - 1 ? 'bg-white/20' : dark ? 'bg-white/10 text-teal-400' : 'bg-teal-50 text-teal-600'"
          >{{ i + 1 }}</span>
          {{ f }}
        </span>
        <ChevronRight v-if="i < b.items.length - 1" class="mx-1 size-4 shrink-0" :class="dark ? 'text-white/40' : 'text-teal-600/50'" aria-hidden="true" />
      </motion.li>
    </motion.ol>
  </div>

  <!-- Lead temperature (HOT / WARM / COLD) -->
  <div v-else-if="b.type === 'temps'" class="rounded-2xl border border-line bg-white p-5 sm:p-6">
    <h3 class="text-base font-semibold text-teal-900 sm:text-lg">{{ b.title }}</h3>
    <ul class="mt-4 space-y-3">
      <li v-for="(t, i) in b.items" :key="t.level" class="rounded-xl border border-line p-4 transition-colors duration-300 hover:bg-teal-50/60">
        <div class="flex items-center gap-3">
          <span class="grid size-9 place-items-center rounded-lg" :class="temps[t.level].tone">
            <component :is="temps[t.level].icon" class="size-4.5" aria-hidden="true" />
          </span>
          <span class="font-display text-sm font-semibold tracking-wide text-teal-900">{{ t.level }}</span>
          <span class="ml-auto text-sm text-muted">{{ t.text }}</span>
        </div>
        <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-teal-50" aria-hidden="true">
          <motion.div
            class="h-full rounded-full"
            :class="temps[t.level].bar"
            :initial="{ width: 0 }"
            :whileInView="{ width: temps[t.level].w }"
            :inViewOptions="{ once: true }"
            :transition="{ duration: 1.2, delay: 0.2 + i * 0.15, ease: easeOut }"
          />
        </div>
      </li>
    </ul>
  </div>

  <!-- Pairs: signal → action -->
  <div v-else-if="b.type === 'pairs'">
    <h3 v-if="b.title" class="mb-4 text-base font-semibold sm:text-lg" :class="dark ? 'text-white' : 'text-teal-900'">{{ b.title }}</h3>
    <motion.ul
      class="grid gap-3"
      :class="b.grid ? 'sm:grid-cols-2 xl:grid-cols-3' : ''"
      :variants="stagger"
      initial="hidden"
      whileInView="show"
      :inViewOptions="inView"
    >
      <motion.li v-for="p in b.items" :key="p.from" :variants="staggerItem">
        <!-- Card version -->
        <div v-if="b.grid" class="group h-full overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-500 hover:shadow-xl hover:shadow-teal-900/5">
          <div class="p-4">
            <span class="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">Signal</span>
            <p class="mt-1 !text-left font-medium text-teal-900">{{ p.from }}</p>
          </div>
          <div class="flex items-start gap-2.5 border-t border-line bg-teal-50/70 p-4 transition-colors duration-500 group-hover:bg-teal-900">
            <ArrowDown class="mt-0.5 size-4 shrink-0 text-brand-600 transition-colors duration-500 group-hover:text-teal-400" aria-hidden="true" />
            <p class="!text-left text-sm font-semibold text-brand-700 transition-colors duration-500 group-hover:text-white">{{ p.to }}</p>
          </div>
        </div>
        <!-- Row version -->
        <div v-else class="flex flex-col gap-1.5 rounded-xl border border-line bg-white p-4 transition-colors duration-300 hover:border-teal-400/60 sm:flex-row sm:items-center sm:gap-4">
          <span class="shrink-0 font-display text-sm font-semibold text-teal-900 sm:w-28">{{ p.from }}</span>
          <ArrowRight class="hidden size-4 shrink-0 text-brand-600 sm:block" aria-hidden="true" />
          <span class="text-sm text-muted">{{ p.to }}</span>
        </div>
      </motion.li>
    </motion.ul>
  </div>

  <!-- Callouts -->
  <motion.div
    v-else-if="b.type === 'callout'"
    :initial="{ opacity: 0, y: 24 }"
    :whileInView="{ opacity: 1, y: 0 }"
    :inViewOptions="inView"
    :transition="{ duration: 0.8, ease: easeOut }"
    class="h-full"
  >
    <!-- AI recommendation -->
    <div v-if="b.ai" class="relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-teal-900 via-teal-800 to-brand-600 p-5 text-white shadow-xl shadow-teal-900/15 sm:p-6">
      <div aria-hidden="true" class="absolute -right-10 -bottom-16 size-48 rounded-full bg-teal-400/20 blur-2xl" />
      <span class="relative inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-teal-400 ring-1 ring-white/15">
        <Sparkles class="size-3.5" aria-hidden="true" />{{ b.label }}
      </span>
      <p class="relative mt-4 !text-left font-display text-lg leading-snug font-medium sm:text-xl">“{{ b.title }}”</p>
      <p v-if="b.text" class="relative mt-3 text-sm leading-6 text-white/75">{{ b.text }}</p>
    </div>
    <!-- Quote -->
    <figure v-else-if="b.quote" class="relative h-full rounded-2xl border border-line bg-white p-6 sm:p-8">
      <Quote class="size-8 text-brand-400" aria-hidden="true" />
      <figcaption class="mt-4 text-sm font-semibold text-brand-600">{{ b.label }}</figcaption>
      <blockquote class="mt-2 font-display text-xl leading-snug font-semibold text-teal-900 sm:text-2xl">{{ b.title }}</blockquote>
    </figure>
    <!-- Plain highlight -->
    <div
      v-else
      class="h-full rounded-r-2xl border-l-4 p-5 sm:p-6"
      :class="dark ? 'border-teal-400 bg-white/5' : 'border-brand-400 bg-white shadow-sm shadow-teal-900/5'"
    >
      <h3 v-if="b.title" class="text-base font-semibold sm:text-lg" :class="dark ? 'text-white' : 'text-teal-900'">{{ b.title }}</h3>
      <p v-if="b.text" class="text-[15px] leading-7" :class="[b.title ? 'mt-1.5' : '', dark ? 'text-white/75' : 'text-ink/80']">{{ b.text }}</p>
    </div>
  </motion.div>

  <!-- Vertical journey -->
  <PageTimeline v-else-if="b.type === 'timeline'" :items="b.items" />

  <!-- Problem → solution cards -->
  <motion.ul v-else-if="b.type === 'problems'" class="grid gap-4 sm:gap-5" :class="problemGrid.cls" :variants="stagger" initial="hidden" whileInView="show" :inViewOptions="inView">
    <motion.li v-for="(p, i) in b.items" :key="p.title" :variants="staggerItem" :class="spanOf(problemGrid, i)">
      <article class="spotlight group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[translate,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-teal-400/50 hover:shadow-xl hover:shadow-teal-900/5" @pointermove="spotlight">
        <div class="flex-1 p-5 sm:p-6">
          <div class="flex items-center justify-between">
            <span class="grid size-10 place-items-center rounded-xl bg-teal-50 text-teal-900 transition-colors duration-500 group-hover:bg-teal-900 group-hover:text-white">
              <component :is="p.icon" class="size-5" aria-hidden="true" />
            </span>
            <span class="font-display text-sm font-semibold text-teal-600/40">{{ pad(i) }}</span>
          </div>
          <h3 class="mt-4 text-base font-semibold text-teal-900 sm:text-lg">{{ p.title }}</h3>
          <p class="mt-1.5 text-sm leading-6 text-muted" :class="p.text.length < 90 ? '!text-left' : ''">{{ p.text }}</p>
        </div>
        <div class="border-t border-line bg-teal-50/70 p-5 transition-colors duration-500 group-hover:bg-teal-900 sm:px-6">
          <span class="flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-brand-600 uppercase transition-colors duration-500 group-hover:text-teal-400">
            <CircleCheck class="size-4" aria-hidden="true" /> We solve it
          </span>
          <p class="mt-1.5 text-sm leading-6 font-medium text-teal-900 transition-colors duration-500 group-hover:text-white">{{ p.solution }}</p>
          <ul v-if="p.tags || p.flow" class="mt-3 flex flex-wrap items-center gap-1.5">
            <template v-for="(t, j) in p.tags || p.flow" :key="t">
              <li class="rounded-full border border-teal-900/15 bg-white px-2.5 py-0.5 text-xs font-medium text-teal-900 transition-colors duration-500 group-hover:border-white/20 group-hover:bg-white/10 group-hover:text-white">{{ t }}</li>
              <li v-if="p.flow && j < p.flow.length - 1" aria-hidden="true" class="text-teal-600/50 transition-colors duration-500 group-hover:text-white/40">
                <ChevronRight class="size-3" />
              </li>
            </template>
          </ul>
        </div>
      </article>
    </motion.li>
  </motion.ul>

  <!-- Less / More comparison -->
  <div v-else-if="b.type === 'compare'" class="grid gap-4 sm:grid-cols-2">
    <motion.div
      v-for="(col, ci) in b.columns"
      :key="col.title"
      class="rounded-2xl p-5 sm:p-6"
      :class="ci === 0 ? 'border border-white/10 bg-white/[0.04]' : 'bg-white text-teal-900 shadow-xl shadow-black/10'"
      :initial="{ opacity: 0, y: 24 }"
      :whileInView="{ opacity: 1, y: 0 }"
      :inViewOptions="inView"
      :transition="{ duration: 0.8, delay: ci * 0.12, ease: easeOut }"
    >
      <h3 class="flex items-center gap-2 text-lg font-semibold" :class="ci === 0 ? 'text-white/70' : 'text-teal-900'">
        <span class="grid size-7 place-items-center rounded-full" :class="ci === 0 ? 'bg-white/10' : 'bg-brand-600 text-white'">
          <Minus v-if="ci === 0" class="size-4" aria-hidden="true" />
          <Plus v-else class="size-4" aria-hidden="true" />
        </span>
        {{ col.title }}
      </h3>
      <ul class="mt-4 space-y-2.5">
        <li v-for="(it, i) in col.items" :key="it" class="relative w-fit text-[15px]" :class="ci === 0 ? 'text-white/60' : 'font-medium'">
          {{ it }}
          <!-- strike-through draws in on the "Less" side -->
          <motion.span
            v-if="ci === 0"
            aria-hidden="true"
            class="absolute top-1/2 left-0 h-px w-full origin-left bg-white/50"
            :initial="{ scaleX: 0 }"
            :whileInView="{ scaleX: 1 }"
            :inViewOptions="{ once: true }"
            :transition="{ duration: 0.6, delay: 0.5 + i * 0.2, ease: easeOut }"
          />
        </li>
      </ul>
    </motion.div>
  </div>

  <!-- Buttons -->
  <motion.div
    v-else-if="b.type === 'buttons'"
    class="flex flex-col gap-3 sm:flex-row sm:flex-wrap"
    :initial="{ opacity: 0, y: 16 }"
    :whileInView="{ opacity: 1, y: 0 }"
    :inViewOptions="inView"
    :transition="{ duration: 0.7, ease: easeOut }"
  >
    <AppLink
      v-for="x in b.items"
      :key="btnLabel(x)"
      :to="btnTo(x)"
      class="group"
      :class="x.primary ? 'btn-primary' : dark ? 'btn-ghost-dark' : 'btn-secondary'"
    >
      {{ btnLabel(x) }}
      <ArrowRight v-if="x.primary" class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </AppLink>
  </motion.div>
</template>
