<script setup>
// A content section: heading (+ optional label, intro, "explore" link) and its blocks.
// layout "split" = heading sticks on the left, blocks on the right (desktop).
// tone: white | tint | dark.
import { computed } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import Reveal from '../Reveal.vue'
import AppLink from '../AppLink.vue'
import PageBlock from './PageBlock.vue'

const props = defineProps({ section: { type: Object, required: true } })

const dark = computed(() => props.section.tone === 'dark')
const split = computed(() => props.section.layout === 'split')
const texts = computed(() => [].concat(props.section.text ?? []))
const long = computed(() => props.section.title.length > 90)
const tone = { white: 'bg-white', tint: 'bg-teal-50/60', dark: 'bg-teal-900 text-white' }
</script>

<template>
  <section :id="section.id" class="relative overflow-clip section-y" :class="tone[section.tone]">
    <div v-if="dark" aria-hidden="true" class="absolute -top-40 -right-40 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_194_209/0.16),transparent)]" />

    <div class="relative container-x" :class="split ? 'grid gap-8 lg:grid-cols-12 lg:gap-12' : ''">
      <header :class="split ? 'lg:col-span-5' : 'max-w-3xl'">
        <div :class="split ? 'lg:sticky lg:top-40' : ''">
          <Reveal v-if="section.label">
            <p class="flex items-center gap-2.5 text-sm font-semibold" :class="dark ? 'text-teal-400' : 'text-brand-600'">
              <span aria-hidden="true" class="h-px w-6 bg-current" />{{ section.label }}
            </p>
          </Reveal>
          <Reveal :delay="0.04" :class="section.label ? 'mt-3' : ''">
            <h2
              class="leading-tight font-semibold tracking-tight"
              :class="[
                dark ? 'text-white' : 'text-teal-900',
                long ? 'text-2xl sm:text-[1.9rem]' : 'text-[1.75rem] sm:text-4xl lg:text-[2.4rem]',
              ]"
            >
              {{ section.title }}
            </h2>
          </Reveal>
          <Reveal v-for="(t, i) in texts" :key="i" :delay="0.08 + i * 0.04" class="mt-3">
            <p class="text-base leading-7 sm:text-[17px] sm:leading-8" :class="dark ? 'text-white/75' : 'text-muted'">{{ t }}</p>
          </Reveal>
          <Reveal v-if="section.more" :delay="0.14" class="mt-5">
            <AppLink
              :to="section.more.to"
              class="group inline-flex items-center gap-1.5 text-sm font-semibold"
              :class="dark ? 'text-teal-400 hover:text-white' : 'text-brand-600 hover:text-teal-900'"
            >
              {{ section.more.label }}
              <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </AppLink>
          </Reveal>
        </div>
      </header>

      <div class="grid gap-5 lg:grid-cols-2" :class="split ? 'lg:col-span-7' : 'mt-8'">
        <PageBlock
          v-for="(b, i) in section.blocks"
          :key="i"
          :block="b"
          :dark="dark"
          :wide="!split"
          :class="b.half && !split ? '' : 'lg:col-span-2'"
        />
      </div>
    </div>
  </section>
</template>
