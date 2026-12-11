<script setup>
import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import { MotionConfig } from 'motion-v'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import CookieBanner from './components/CookieBanner.vue'
import { scrollToTarget } from './composables/motion'

const route = useRoute()
const router = useRouter()

// Smooth inertial scrolling for the whole site (skipped for reduced motion).
let lenis
onMounted(async () => {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    lenis = new Lenis({ lerp: 0.09, anchors: { offset: -76 }, autoRaf: true })
    window.__lenis = lenis
  }
  // Opening a link like /#contact directly: jump there once the page has rendered.
  await router.isReady()
  if (route.hash) setTimeout(() => scrollToTarget(route.hash, { immediate: true }), 120)
})
onBeforeUnmount(() => {
  lenis?.destroy()
  delete window.__lenis
})

// Page change: the old page fades out, we jump to the top, the new page fades in,
// then glide to a #section if the link asked for one.
const onAfterLeave = () => scrollToTarget(0, { immediate: true })
const onAfterEnter = () => {
  if (route.hash) nextTick(() => scrollToTarget(route.hash))
}

// Same page, new #hash (e.g. "Industries" clicked while already on Home).
watch(
  () => route.fullPath,
  (to, from) => {
    const samePage = to.split('#')[0] === from?.split('#')[0]
    if (samePage && route.hash) scrollToTarget(route.hash)
  },
)
</script>

<template>
  <!-- Respects the visitor's OS "reduce motion" setting for every animation. -->
  <MotionConfig reducedMotion="user">
    <Navbar />
    <main id="main-content">
      <RouterView v-slot="{ Component, route: r }">
        <Transition name="page" mode="out-in" @after-leave="onAfterLeave" @after-enter="onAfterEnter">
          <component :is="Component" :key="r.path" />
        </Transition>
      </RouterView>
    </main>
    <Footer />
    <CookieBanner />
  </MotionConfig>
</template>
