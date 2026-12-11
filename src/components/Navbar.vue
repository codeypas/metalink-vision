<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion-v'
import { ArrowRight, ChevronDown, Menu, Play, X } from 'lucide-vue-next'
import { nav, industries } from '../data/content'
import { featureMenu } from '../data/pages'
import { easeOut, easeInOut, scrollToTop } from '../composables/motion'
import AppLink from './AppLink.vue'

// Solutions dropdown: industries (on the home page) + the Problems-we-solve page.
const solutionsMenu = { heading: 'Industries We Serve', href: '/#industries', items: industries }

const route = useRoute()

const open = ref(false) // mobile drawer
const menu = ref(null) // desktop dropdown id
const hovered = ref(null)
const mobileSub = ref(null)
const scrolled = ref(false)
let closeTimer

const { scrollYProgress } = useScroll()
const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

const solid = computed(() => scrolled.value || open.value || menu.value)

function onScroll() {
  scrolled.value = window.scrollY > 8
}
function onKey(e) {
  if (e.key === 'Escape') {
    open.value = false
    menu.value = null
  }
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  clearTimeout(closeTimer)
})

// Lock page scroll while the mobile drawer is open.
watch(open, (v) => {
  if (v) window.__lenis?.stop()
  else window.__lenis?.start()
  document.body.style.overflow = v ? 'hidden' : ''
})

// Hover intent: small delay before closing so moving into the panel doesn't flicker.
function openMenu(id) {
  clearTimeout(closeTimer)
  menu.value = id
}
function scheduleClose() {
  clearTimeout(closeTimer)
  closeTimer = setTimeout(() => (menu.value = null), 140)
}
function enterItem(item) {
  hovered.value = item.label
  if (item.menu) openMenu(item.menu)
  else scheduleClose()
}
const isActive = (item) => hovered.value === item.label || menu.value === item.menu
const isCurrent = (item) => item.match?.includes(route.path)
const itemCls = (item) => [
  'relative isolate flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300',
  isActive(item) || isCurrent(item) ? 'text-teal-900' : 'text-ink/75',
]

// Close everything after moving to another page.
watch(
  () => route.path,
  () => {
    menu.value = null
    open.value = false
    mobileSub.value = null
  },
)
const close = () => {
  menu.value = null
  open.value = false
}
// Logo on the home page: glide back to the top.
function onLogo() {
  close()
  if (route.path === '/') scrollToTop()
}
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]"
    :class="solid ? 'border-b border-line/80 bg-white/90 shadow-[0_1px_12px_-6px_rgb(0_56_63/0.15)] backdrop-blur-xl' : 'border-b border-transparent bg-transparent'"
    @pointerleave="scheduleClose"
  >
    <a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:rounded focus:bg-white focus:px-3 focus:py-2">
      Skip to content
    </a>

    <div class="container-x flex h-16 items-center justify-between gap-6 lg:h-[72px]">
      <AppLink to="/" class="shrink-0" aria-label="METALINK VISION home" @click="onLogo">
        <img src="/images/logo.png" alt="METALINK VISION" class="h-8 w-auto mix-blend-multiply sm:h-9" />
      </AppLink>

      <!-- Desktop nav -->
      <nav aria-label="Main" class="hidden xl:block" @pointerleave="hovered = null">
        <ul class="flex items-center">
          <li v-for="item in nav" :key="item.label" @pointerenter="enterItem(item)">
            <button
              v-if="item.menu"
              type="button"
              :class="itemCls(item)"
              :aria-expanded="menu === item.menu"
              aria-haspopup="true"
              @click="menu = menu === item.menu ? null : item.menu"
            >
              <motion.span
                v-if="isActive(item)"
                layoutId="nav-pill"
                class="absolute inset-0 -z-10 rounded-full bg-teal-50"
                :transition="{ type: 'spring', stiffness: 400, damping: 34 }"
              />
              {{ item.label }}
              <span v-if="isCurrent(item)" aria-hidden="true" class="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-brand-600" />
              <ChevronDown
                class="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]"
                :class="{ 'rotate-180': menu === item.menu }"
                aria-hidden="true"
              />
            </button>
            <AppLink v-else :to="item.href" :class="itemCls(item)" :aria-current="isCurrent(item) ? 'page' : undefined">
              <motion.span
                v-if="isActive(item)"
                layoutId="nav-pill"
                class="absolute inset-0 -z-10 rounded-full bg-teal-50"
                :transition="{ type: 'spring', stiffness: 400, damping: 34 }"
              />
              {{ item.label }}
              <span v-if="isCurrent(item)" aria-hidden="true" class="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-brand-600" />
            </AppLink>
          </li>
        </ul>
      </nav>

      <div class="hidden items-center gap-2 xl:flex" @pointerenter="scheduleClose">
        <a href="#contact" class="btn-secondary py-2.5">Book a free demo</a>
        <a href="#contact" class="btn-primary py-2.5">Talk to sales</a>
      </div>

      <!-- Mobile toggle -->
      <button
        type="button"
        class="-mr-2 rounded-md p-2 text-teal-900 xl:hidden"
        :aria-label="open ? 'Close menu' : 'Open menu'"
        :aria-expanded="open"
        @click="open = !open"
      >
        <AnimatePresence mode="wait" :initial="false">
          <motion.span
            :key="open ? 'x' : 'm'"
            class="block"
            :initial="{ rotate: -90, opacity: 0 }"
            :animate="{ rotate: 0, opacity: 1 }"
            :exit="{ rotate: 90, opacity: 0 }"
            :transition="{ duration: 0.2 }"
          >
            <X v-if="open" class="size-6" />
            <Menu v-else class="size-6" />
          </motion.span>
        </AnimatePresence>
      </button>
    </div>

    <!-- Desktop dropdown -->
    <AnimatePresence>
      <motion.div
        v-if="menu"
        key="dropdown"
        class="absolute inset-x-0 top-full hidden origin-top xl:block"
        :initial="{ opacity: 0, y: -10, scale: 0.98 }"
        :animate="{ opacity: 1, y: 0, scale: 1 }"
        :exit="{ opacity: 0, y: -8, scale: 0.98 }"
        :transition="{ duration: 0.35, ease: easeOut }"
        @pointerenter="openMenu(menu)"
      >
        <div class="container-x pt-2">
          <div class="mx-auto overflow-hidden rounded-2xl border border-line bg-white shadow-2xl shadow-teal-900/10" :class="menu === 'features' ? 'max-w-6xl' : 'max-w-5xl'">
            <AnimatePresence mode="wait" :initial="false">
              <motion.div
                :key="menu"
                :initial="{ opacity: 0, x: 12 }"
                :animate="{ opacity: 1, x: 0 }"
                :exit="{ opacity: 0, x: -12 }"
                :transition="{ duration: 0.25, ease: easeInOut }"
              >
                <!-- Features: the MetaLink Vision platform -->
                <div v-if="menu === 'features'" class="grid lg:grid-cols-[17rem_1fr]">
                  <div class="relative flex flex-col overflow-hidden bg-teal-900 p-6 text-white">
                    <div aria-hidden="true" class="absolute -right-16 -bottom-16 size-56 rounded-full bg-teal-400/20 blur-2xl" />
                    <img src="/images/logo-mark.png" alt="" class="relative h-8 w-auto self-start" />
                    <p class="relative mt-4 !text-left font-display text-lg leading-snug font-semibold">{{ featureMenu.title }}</p>
                    <p class="relative mt-2 !text-left text-sm leading-6 text-white/70">{{ featureMenu.text }}</p>
                    <AppLink :to="featureMenu.overview.to" class="group relative mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-400 hover:text-white" @click="close">
                      {{ featureMenu.overview.label }}
                      <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </AppLink>
                    <a href="#contact" class="btn relative mt-6 bg-white text-teal-900 hover:bg-brand-50" @click="close">Book a free demo</a>
                  </div>
                  <div class="p-4">
                    <ul class="grid grid-cols-3 gap-1">
                      <motion.li
                        v-for="(it, i) in featureMenu.items"
                        :key="it.title"
                        :initial="{ opacity: 0, y: 8 }"
                        :animate="{ opacity: 1, y: 0 }"
                        :transition="{ duration: 0.4, delay: 0.03 * i, ease: easeOut }"
                      >
                        <AppLink
                          :to="it.to"
                          class="group flex h-full flex-col rounded-xl p-3.5 transition-colors duration-300 hover:bg-teal-50"
                          :class="route.path === it.to ? 'bg-teal-50/70' : ''"
                          @click="close"
                        >
                          <span class="grid size-9 place-items-center rounded-lg bg-teal-50 text-teal-900 transition-colors duration-300 group-hover:bg-teal-900 group-hover:text-white">
                            <component :is="it.icon" class="size-4.5" aria-hidden="true" />
                          </span>
                          <span class="mt-3 block text-sm font-semibold text-teal-900">{{ it.title }}</span>
                          <span class="mt-0.5 block text-[13px] leading-5 text-muted">{{ it.text }}</span>
                          <span class="mt-auto inline-flex items-center gap-1 pt-2.5 text-[13px] font-semibold text-brand-600">
                            {{ it.cta }} <ArrowRight class="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                          </span>
                        </AppLink>
                      </motion.li>
                    </ul>
                    <div class="mt-2 flex items-center gap-1 border-t border-line pt-3">
                      <AppLink
                        v-for="x in featureMenu.extra"
                        :key="x.title"
                        :to="x.to"
                        class="rounded-lg px-3 py-2 transition-colors duration-300 hover:bg-teal-50"
                        @click="close"
                      >
                        <span class="block text-sm font-semibold text-teal-900">{{ x.title }}</span>
                        <span class="block text-xs text-muted">{{ x.text }}</span>
                      </AppLink>
                      <a href="#contact" class="btn-primary ml-auto py-2.5" @click="close">Talk to sales</a>
                    </div>
                  </div>
                </div>

                <!-- Solutions: industries + problems we solve -->
                <div v-else class="grid gap-6 p-5 lg:grid-cols-[1fr_15rem] lg:p-6">
                  <div>
                    <p class="px-3 text-xs font-semibold tracking-[0.14em] text-muted uppercase">{{ solutionsMenu.heading }}</p>
                    <ul class="mt-3 grid gap-1 sm:grid-cols-2">
                      <motion.li
                        v-for="(it, i) in solutionsMenu.items"
                        :key="it.title"
                        :initial="{ opacity: 0, y: 8 }"
                        :animate="{ opacity: 1, y: 0 }"
                        :transition="{ duration: 0.4, delay: 0.03 * i, ease: easeOut }"
                      >
                        <AppLink :to="solutionsMenu.href" class="group flex gap-3 rounded-xl p-3 transition-colors duration-300 hover:bg-teal-50" @click="close">
                          <span class="grid size-9 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-900 transition-colors duration-300 group-hover:bg-teal-900 group-hover:text-white">
                            <component :is="it.icon" class="size-4.5" aria-hidden="true" />
                          </span>
                          <span>
                            <span class="block text-sm font-semibold text-teal-900">{{ it.title }}</span>
                            <span class="mt-0.5 line-clamp-2 block text-[13px] leading-5 text-muted">{{ it.text }}</span>
                          </span>
                        </AppLink>
                      </motion.li>
                    </ul>
                  </div>
                  <div class="hidden flex-col gap-3 lg:flex">
                    <AppLink to="/solutions" class="group relative overflow-hidden rounded-xl bg-teal-900 p-4 text-white" @click="close">
                      <span class="block font-display text-sm font-semibold">Problems we solve</span>
                      <span class="mt-1 block text-xs leading-5 text-white/70">Sales and marketing problems that turn into lost revenue, and how we fix them.</span>
                      <span class="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal-400">
                        See solutions <ArrowRight class="size-3 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </AppLink>
                    <AppLink to="/#demo-video" class="group relative overflow-hidden rounded-xl border border-line p-3" @click="close">
                      <img src="/images/crm-dashboard.png" alt="" class="aspect-[16/9] w-full rounded-lg object-cover object-left-top transition duration-700 ease-out group-hover:scale-105" />
                      <span class="absolute top-[38%] left-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand-600 text-white shadow-lg">
                        <Play class="ml-0.5 size-4 fill-current" aria-hidden="true" />
                      </span>
                      <span class="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-teal-900">
                        Watch the demo <ArrowRight class="size-3 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </AppLink>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>

    <!-- Mobile drawer -->
    <AnimatePresence>
      <motion.nav
        v-if="open"
        aria-label="Mobile"
        class="overflow-y-auto overscroll-contain bg-white xl:hidden"
        data-lenis-prevent
        :initial="{ opacity: 0, height: 0 }"
        :animate="{ opacity: 1, height: 'calc(100dvh - 4rem)' }"
        :exit="{ opacity: 0, height: 0 }"
        :transition="{ duration: 0.45, ease: easeInOut }"
      >
        <ul class="container-x flex flex-col py-3">
          <motion.li
            v-for="(item, i) in nav"
            :key="item.label"
            class="border-b border-line/70"
            :initial="{ opacity: 0, y: 10 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ delay: 0.1 + 0.04 * i, duration: 0.4, ease: easeOut }"
          >
            <template v-if="item.menu">
              <button
                type="button"
                class="flex w-full items-center justify-between py-4 font-display text-lg font-medium"
                :class="isCurrent(item) ? 'text-brand-600' : 'text-teal-900'"
                :aria-expanded="mobileSub === item.menu"
                @click="mobileSub = mobileSub === item.menu ? null : item.menu"
              >
                {{ item.label }}
                <ChevronDown class="size-5 transition-transform duration-300" :class="{ 'rotate-180': mobileSub === item.menu }" aria-hidden="true" />
              </button>
              <AnimatePresence :initial="false">
                <motion.ul
                  v-if="mobileSub === item.menu"
                  class="overflow-hidden"
                  :initial="{ height: 0, opacity: 0 }"
                  :animate="{ height: 'auto', opacity: 1 }"
                  :exit="{ height: 0, opacity: 0 }"
                  :transition="{ duration: 0.35, ease: easeInOut }"
                >
                  <template v-if="item.menu === 'features'">
                    <li v-for="it in featureMenu.items" :key="it.title">
                      <AppLink :to="it.to" class="flex items-start gap-3 rounded-lg py-2.5 pl-1" @click="close">
                        <component :is="it.icon" class="mt-0.5 size-4 shrink-0 text-teal-600" aria-hidden="true" />
                        <span>
                          <span class="block text-[15px] font-medium text-teal-900">{{ it.title }}</span>
                          <span class="block text-[13px] text-muted">{{ it.text }}</span>
                        </span>
                      </AppLink>
                    </li>
                    <li v-for="x in featureMenu.extra" :key="x.title">
                      <AppLink :to="x.to" class="flex items-center gap-2 py-2 pl-8 text-sm font-medium text-brand-600" @click="close">
                        {{ x.title }} <ArrowRight class="size-3.5" aria-hidden="true" />
                      </AppLink>
                    </li>
                  </template>
                  <template v-else>
                    <li>
                      <AppLink to="/solutions" class="flex items-center gap-2 py-2.5 pl-1 text-[15px] font-semibold text-brand-600" @click="close">
                        Problems we solve <ArrowRight class="size-3.5" aria-hidden="true" />
                      </AppLink>
                    </li>
                    <li v-for="it in solutionsMenu.items" :key="it.title">
                      <AppLink :to="solutionsMenu.href" class="flex items-center gap-3 py-2.5 pl-1 text-[15px] text-ink/80" @click="close">
                        <component :is="it.icon" class="size-4 text-teal-600" aria-hidden="true" /> {{ it.title }}
                      </AppLink>
                    </li>
                  </template>
                  <li class="h-3" />
                </motion.ul>
              </AnimatePresence>
            </template>
            <AppLink
              v-else
              :to="item.href"
              class="flex items-center gap-2 py-4 font-display text-lg font-medium"
              :class="isCurrent(item) ? 'text-brand-600' : 'text-teal-900'"
              @click="open = false"
            >
              {{ item.label }}
              <span v-if="isCurrent(item)" aria-hidden="true" class="size-1.5 rounded-full bg-brand-600" />
            </AppLink>
          </motion.li>
        </ul>
        <div class="container-x grid gap-3 pb-8">
          <a href="#contact" class="btn-secondary w-full" @click="open = false">Book a free demo</a>
          <a href="#contact" class="btn-primary w-full" @click="open = false">Talk to sales</a>
        </div>
      </motion.nav>
    </AnimatePresence>

    <!-- Scroll progress -->
    <motion.span
      aria-hidden="true"
      :style="{ scaleX: progress }"
      class="absolute bottom-[-1px] left-0 h-0.5 w-full origin-left bg-gradient-to-r from-brand-600 to-brand-400"
    />
  </header>
</template>
