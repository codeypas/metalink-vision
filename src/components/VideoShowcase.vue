<script setup>
import { ref } from 'vue'
import { motion } from 'motion-v'
import { Play } from 'lucide-vue-next'
import { DEMO_VIDEO_URL } from '../data/content'
import SectionHeading from './SectionHeading.vue'

const video = ref(null)
const playing = ref(false)

function start() {
  playing.value = true
  video.value?.play()
}
</script>

<template>
  <section id="demo-video" class="relative overflow-hidden bg-teal-900 section-y">
    <div aria-hidden="true" class="absolute inset-0 bg-[radial-gradient(60rem_30rem_at_50%_0%,rgb(43_181_196/0.12),transparent)]" />
    <div class="container-x relative">
      <SectionHeading
        dark
        title="See METALINK VISION in action"
        text="A short walkthrough of leads, pipeline, conversations and reports in METALINK VISION."
      />

      <motion.div
        class="relative mx-auto mt-7 max-w-6xl"
        :initial="{ opacity: 0, y: 40, scale: 0.97 }"
        :whileInView="{ opacity: 1, y: 0, scale: 1 }"
        :inViewOptions="{ once: true, margin: '-80px' }"
        :transition="{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }"
      >
        <div class="relative aspect-video overflow-hidden rounded-2xl border border-white/15 bg-teal-950 shadow-2xl shadow-black/40">
          <video
            ref="video"
            :src="DEMO_VIDEO_URL"
            poster="/images/crm-dashboard.png"
            class="size-full object-cover"
            :controls="playing"
            playsinline
            preload="none"
            @ended="playing = false"
          />
          <button
            v-if="!playing"
            type="button"
            class="group absolute inset-0 grid place-items-center bg-teal-950/45 transition hover:bg-teal-950/35"
            aria-label="Play product demo video"
            @click="start"
          >
            <span class="relative grid size-20 place-items-center rounded-full bg-brand-600 text-white shadow-xl shadow-brand-600/40 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 sm:size-24">
              <Play class="relative ml-1 size-8 fill-current sm:size-9" />
            </span>
            <span class="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur">
              Watch the demo
            </span>
          </button>
        </div>
      </motion.div>
    </div>
  </section>
</template>
