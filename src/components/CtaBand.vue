<script setup>
// Closing banner (coral red, to stand out from the dark teal sections).
// Defaults are the home page's; each Features page passes its own copy.
import { computed, ref } from 'vue'
import { motion, useScroll, useSpring, useTransform } from 'motion-v'
import { ArrowRight } from 'lucide-vue-next'
import Reveal from './Reveal.vue'
import Magnetic from './Magnetic.vue'
import AppLink from './AppLink.vue'

const props = defineProps({
  label: { type: String, default: '' },
  title: { type: String, default: 'Ready to see it with your own data?' },
  text: { type: [String, Array], default: '' },
  tagline: { type: String, default: '' },
  buttons: { type: Array, default: () => ['Get Started Free', 'Talk to Sales'] },
})

// Grows from 90% to full size as it scrolls up into view.
const band = ref(null)
const { scrollYProgress } = useScroll({ target: band, offset: ['start end', 'center 65%'] })
const grow = useSpring(useTransform(scrollYProgress, [0, 1], [0.9, 1]), { stiffness: 140, damping: 28 })

const texts = computed(() => [].concat(props.text || []))
// Title only (home page): one compact row on desktop, title left and buttons right.
const row = computed(() => !props.label && !texts.value.length && !props.tagline)
const btns = computed(() =>
  props.buttons.map((b) => (typeof b === 'string' ? { label: b, to: '#contact' } : { to: '#contact', ...b })),
)
</script>

<template>
  <section class="py-6 sm:py-8">
    <div class="container-x">
      <motion.div
        ref="band"
        :style="{ scale: grow }"
        class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-coral-600 to-coral-700 px-6 py-8 text-center text-white sm:px-10"
        :class="row ? 'lg:flex lg:items-center lg:justify-between lg:gap-8 lg:py-9 lg:text-left' : 'sm:py-10'"
      >
        <div aria-hidden="true" class="absolute -top-24 -left-24 size-72 rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden="true" class="animate-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <p v-if="label" class="relative font-display text-lg font-medium text-white/85 sm:text-xl">{{ label }}</p>
        <h2 class="relative mx-auto max-w-3xl text-[1.65rem] leading-tight font-semibold sm:text-3xl lg:text-[2.25rem]" :class="[label ? 'mt-2' : '', row ? 'lg:mx-0' : '']">{{ title }}</h2>
        <p v-for="(t, i) in texts" :key="i" class="relative mx-auto mt-3 max-w-2xl text-base leading-7 text-white/80">{{ t }}</p>
        <p v-if="tagline" class="relative mt-5 font-ui text-sm font-semibold tracking-wide text-white/90 sm:text-base">{{ tagline }}</p>
        <div class="relative mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap" :class="row ? 'lg:mt-0 lg:shrink-0' : ''">
          <template v-for="(b, i) in btns" :key="b.label">
            <Magnetic v-if="i === 0">
              <AppLink :to="b.to" class="btn group w-full bg-white px-6 py-3.5 text-[#9c2f1c] hover:bg-[#fbe4df] sm:w-auto">
                {{ b.label }} <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </AppLink>
            </Magnetic>
            <AppLink v-else :to="b.to" class="btn-ghost-dark px-6 py-3.5">{{ b.label }}</AppLink>
          </template>
        </div>
      </motion.div>
    </div>
  </section>
</template>
