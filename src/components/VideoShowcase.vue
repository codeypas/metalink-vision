<script setup>
// Product walkthrough. Plays by itself (muted, as browsers require) when it scrolls into view
// and pauses when it scrolls away above or below. "Tap for sound" unmutes.
// No autoplay for visitors with reduced motion or data saver on: they get a play button.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { motion, useScroll, useSpring, useTransform } from 'motion-v'
import { Play, Volume2, VolumeX } from 'lucide-vue-next'
import { DEMO_VIDEO_URL, DEMO_VIDEO_POSTER, DEMO_VIDEO_LENGTH } from '../data/content'
import SectionHeading from './SectionHeading.vue'

const video = ref(null)
const frame = ref(null)
const started = ref(false) // has played at least once (controls shown from then on)
const muted = ref(true)

const canAutoplay =
  typeof window !== 'undefined' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
  !navigator.connection?.saveData

// Scroll-linked zoom: the player grows to full size as it scrolls up into view.
const zoomWrap = ref(null)
const { scrollYProgress: zoomP } = useScroll({ target: zoomWrap, offset: ['start end', 'center center'] })
const zoom = useSpring(useTransform(zoomP, [0, 1], [0.85, 1]), { stiffness: 140, damping: 30 })

let pausedByUs = false // a pause we caused (scrolling away), not the visitor's own
let userPaused = false // visitor pressed pause: don't restart it until they scroll away and back

async function play({ withSound = false } = {}) {
  const v = video.value
  if (!v) return
  if (withSound) {
    v.muted = false
    muted.value = false
  }
  try {
    await v.play()
    started.value = true
  } catch {
    // Autoplay refused (e.g. low-power mode): leave the play button for the visitor.
  }
}
function pause() {
  const v = video.value
  if (v && !v.paused) {
    pausedByUs = true
    v.pause()
  }
}
function onPause() {
  if (!pausedByUs) userPaused = true
  pausedByUs = false
}
function onPlay() {
  userPaused = false
}
function toggleSound() {
  const v = video.value
  if (!v) return
  v.muted = !v.muted
  muted.value = v.muted
  if (!v.muted && v.paused) play()
}

let io
const onVisibility = () => document.hidden && pause()
onMounted(() => {
  io = new IntersectionObserver(
    ([e]) => {
      if (e.intersectionRatio >= 0.6) {
        if (canAutoplay && !userPaused) play()
      } else if (e.intersectionRatio < 0.3) {
        pause()
        userPaused = false // scrolled away: next visit can autoplay again
      }
    },
    { threshold: [0, 0.3, 0.6] },
  )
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
        ref="zoomWrap"
        class="relative mx-auto mt-6 max-w-6xl sm:mt-8"
        :style="{ scale: zoom }"
      >
        <div ref="frame" class="relative aspect-video overflow-hidden rounded-2xl border border-white/15 bg-teal-950 shadow-2xl shadow-black/40 sm:rounded-3xl">
          <video
            ref="video"
            :src="DEMO_VIDEO_URL"
            :poster="DEMO_VIDEO_POSTER"
            class="size-full object-cover"
            :controls="started"
            muted
            playsinline
            preload="none"
            aria-label="METALINK VISION product walkthrough"
            @play="onPlay"
            @pause="onPause"
            @volumechange="muted = video.muted"
          />

          <!-- Before the first play: big play control (bottom-left keeps the video's title card readable) -->
          <button
            v-if="!started"
            type="button"
            class="group absolute inset-0 bg-gradient-to-t from-teal-950/70 via-transparent to-transparent"
            aria-label="Play product demo video with sound"
            @click="play({ withSound: true })"
          >
            <span class="absolute bottom-3 left-3 flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-4 pl-1.5 text-left shadow-2xl shadow-black/30 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 sm:bottom-6 sm:left-6 sm:gap-3 sm:py-2 sm:pr-5 sm:pl-2">
              <span class="relative grid size-9 place-items-center rounded-full bg-teal-900 text-white sm:size-12">
                <span aria-hidden="true" class="absolute inset-0 animate-ping rounded-full bg-brand-400/40" />
                <Play class="relative ml-0.5 size-5 fill-current" aria-hidden="true" />
              </span>
              <span>
                <span class="block text-sm font-semibold text-teal-900">Watch the demo · {{ DEMO_VIDEO_LENGTH }}</span>
                <span class="hidden text-xs text-muted sm:block">Leads, pipeline, AI insights</span>
              </span>
            </span>
          </button>

          <!-- While playing muted: one clear way to turn sound on -->
          <button
            v-else
            type="button"
            class="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-teal-900 shadow-lg transition hover:bg-white sm:top-4 sm:right-4 sm:text-sm"
            :aria-label="muted ? 'Turn sound on' : 'Mute video'"
            @click="toggleSound"
          >
            <VolumeX v-if="muted" class="size-4" aria-hidden="true" />
            <Volume2 v-else class="size-4" aria-hidden="true" />
            {{ muted ? 'Tap for sound' : 'Sound on' }}
          </button>
        </div>
      </motion.div>
    </div>
  </section>
</template>
