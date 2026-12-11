<script setup>
import { ArrowRight } from 'lucide-vue-next'
import { trusted } from '../data/content'
import Reveal from './Reveal.vue'
</script>

<template>
  <section class="section-y">
    <div class="container-x">
      <Reveal class="max-w-3xl">
        <h2 class="text-[1.85rem] leading-tight font-semibold tracking-tight text-teal-900 sm:text-4xl lg:text-[2.6rem]">
          {{ trusted.title }}
        </h2>
      </Reveal>

      <div class="mt-5 max-w-4xl">
        <Reveal v-for="(p, i) in trusted.paragraphs" :key="i" :delay="0.1 * i">
          <p class="text-base leading-7 text-muted sm:text-[17px] sm:leading-8" :class="{ 'mt-4': i }">{{ p }}</p>
        </Reveal>
        <Reveal :delay="0.25" class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href="#contact" class="btn-primary group">
            Get Started Free <ArrowRight class="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          <a href="#demo-video" class="btn-secondary">View Demo</a>
          <a href="#contact" class="btn-secondary">Talk to Sales</a>
        </Reveal>
      </div>
    </div>
  </section>
</template>
