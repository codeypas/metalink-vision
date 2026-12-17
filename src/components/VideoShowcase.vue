<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { motion } from 'motion-v'
import { Play } from 'lucide-vue-next'
import { DEMO_VIDEO_URL, DEMO_VIDEO_POSTER, DEMO_VIDEO_LENGTH } from '../data/content'
import SectionHeading from './SectionHeading.vue'

const video = ref(null)
const playing = ref(false)

const frame = ref(null)

function start() {
  playing.value = true
  video.value?.play()
}

// Pause when the video scrolls mostly out of view, or the visitor switches tabs.
// Controls stay visible, so they can resume where they left off.
const pause = () => video.value?.pause()
const onVisibility = () => document.hidden && pause()
let io
onMounted(() => {
  io = new IntersectionObserver(([e]) => e.intersectionRatio < 0.25 && pause(), { threshold: [0, 0.25] })
  if (frame.value) io.observe(frame.value)
  document.addEventListener('visibilitychange', onVisibility)
})
onBeforeUnmount(() => {
  io?.disconnect()
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<template>
  <section id="demo-video" class="relative overflow-hidden bg-teal-900 section-y">
    <div aria-hidden="true" class="absolute inset-0 bg-[radial-gradient(60rem_30rem_at_50%_0%,rgb(43_181_196/0.12),transparent)]" />
    <div class="container-x relative">
      <SectionHeading dark title="METALINK VISION IN ACTION" />

      <motion.div
        class="relative mx-auto mt-7 max-w-6xl"
        :initial="{ opacity: 0, y: 40, scale: 0.97 }"
        :whileInView="{ opacity: 1, y: 0, scale: 1 }"
        :inViewOptions="{ once: true, margin: '-80px' }"
        :transition="{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }"
      >
        <div ref="frame" class="relative aspect-video overflow-hidden rounded-3xl border border-white/15 bg-teal-950 shadow-2xl shadow-black/40">
          <video
            ref="video"
            :src="DEMO_VIDEO_URL"
            :poster="DEMO_VIDEO_POSTER"
            class="size-full object-cover"
            :controls="playing"
            playsinline
            preload="none"
            @ended="playing = false"
          />
          <button
            v-if="!playing"
            type="button"
            class="group absolute inset-0 bg-gradient-to-t from-teal-950/70 via-transparent to-transparent transition"
            aria-label="Play product demo video"
            @click="start"
          >
            <!-- Play control sits bottom-left so the video's own title card stays readable -->
            <span class="absolute bottom-3 left-3 flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-4 pl-1.5 sm:gap-3 sm:py-2 sm:pr-5 sm:pl-2 text-left shadow-2xl shadow-black/30 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 sm:bottom-6 sm:left-6">
              <span class="relative grid size-9 place-items-center rounded-full bg-teal-900 text-white sm:size-12">
                <span aria-hidden="true" class="absolute inset-0 animate-ping rounded-full bg-brand-400/40" />
                <Play class="relative ml-0.5 size-5 fill-current" aria-hidden="true" />
              </span>
              <span>
                <span class="block text-sm font-semibold text-teal-900"><span class="sm:hidden">Watch demo · {{ DEMO_VIDEO_LENGTH }}</span><span class="hidden sm:inline">Watch the product demo</span></span>
                <span class="hidden text-xs text-muted sm:block">{{ DEMO_VIDEO_LENGTH }} · leads, pipeline, AI insights</span>
              </span>
            </span>
          </button>
        </div>
      </motion.div>
    </div>
  </section>
</template>
