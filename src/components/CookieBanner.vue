<script setup>
// Compact corner card instead of the full-width bar that covered the hero.
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { AnimatePresence, motion } from 'motion-v'

const KEY = 'mlv-cookie-consent'
const optional = [
  { id: 'functional', label: 'Functional', text: 'Optional preferences. None are used on this site today.' },
  { id: 'analytics', label: 'Analytics', text: 'Helps us see which pages are used. No analytics tag is loaded unless you allow this.' },
  { id: 'marketing', label: 'Marketing', text: 'Conversion and advertising tags, including the MetaLink lead-capture script. Also covers sale or sharing opt-out.' },
]

const show = ref(false)
const settings = ref(false)
const prefs = reactive({ functional: false, analytics: false, marketing: false })
// Storage can be blocked (private browsing, strict settings): never let that break the page.
const store = {
  get: (k) => {
    try { return localStorage.getItem(k) } catch { return null }
  },
  set: (k, v) => {
    try { localStorage.setItem(k, v) } catch { /* not saved; banner shows again next visit */ }
  },
}
const gpc = typeof navigator !== 'undefined' && navigator.globalPrivacyControl === true
let timer

// Footer "Cookie settings" reopens the banner with the saved choices.
function openSettings() {
  clearTimeout(timer) // don't let the first-visit timer pop it open again after this is saved
  try {
    const saved = JSON.parse(store.get(KEY) || '{}')
    Object.assign(prefs, { functional: !!saved.functional, analytics: !!saved.analytics, marketing: !!saved.marketing })
  } catch {
    /* ignore bad stored value */
  }
  settings.value = true
  show.value = true
}

onMounted(() => {
  if (!store.get(KEY)) timer = setTimeout(() => (show.value = true), 1200)
  window.addEventListener('mlv:cookie-settings', openSettings)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  window.removeEventListener('mlv:cookie-settings', openSettings)
})

const all = (v) => ({ functional: v, analytics: v, marketing: v })
function save(value) {
  // Global Privacy Control is a legal opt-out: it overrides "Accept all" for analytics and marketing.
  const choice = gpc ? { ...value, analytics: false, marketing: false } : value
  store.set(KEY, JSON.stringify({ ...choice, version: '2026-11-17', at: Date.now() }))
  show.value = false
}
</script>

<template>
  <AnimatePresence>
    <motion.div
      v-if="show"
      role="dialog"
      aria-label="Cookies on this site"
      class="fixed inset-x-3 bottom-3 z-[60] max-h-[80dvh] overflow-y-auto rounded-2xl border border-line bg-white p-5 shadow-2xl shadow-teal-900/15 sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-sm"
      :initial="{ opacity: 0, y: 24 }"
      :animate="{ opacity: 1, y: 0 }"
      :exit="{ opacity: 0, y: 24 }"
    >
      <p class="font-display text-base font-semibold text-teal-900">Cookies on this site</p>
      <p class="mt-1.5 text-sm leading-relaxed text-muted">
        Strictly necessary cookies keep the site secure. Analytics and marketing stay off unless you allow them.
        <a href="/cookies" class="font-medium text-teal-900 underline">Cookie Policy</a>
      </p>
      <p v-if="gpc" class="mt-2 rounded-lg bg-teal-50 p-2.5 text-xs text-muted">
        Your browser is sending Global Privacy Control. We treat that as a rejection of analytics and marketing cookies.
      </p>

      <ul v-if="settings" class="mt-4 space-y-3 border-t border-line pt-4">
        <li class="flex items-start justify-between gap-4 text-sm">
          <span><span class="font-medium text-teal-900">Strictly necessary</span><span class="block text-xs text-muted">Session, security, and storing this choice. Always on.</span></span>
          <input type="checkbox" checked disabled class="mt-1 size-4 accent-teal-900" aria-label="Strictly necessary" />
        </li>
        <li v-for="o in optional" :key="o.id" class="flex items-start justify-between gap-4 text-sm">
          <label :for="`ck-${o.id}`"><span class="font-medium text-teal-900">{{ o.label }}</span><span class="block text-xs text-muted">{{ o.text }}</span></label>
          <input
            :id="`ck-${o.id}`"
            v-model="prefs[o.id]"
            type="checkbox"
            :disabled="gpc && o.id !== 'functional'"
            class="mt-1 size-4 accent-teal-900 disabled:opacity-50"
          />
        </li>
      </ul>

      <div class="mt-4 grid grid-cols-2 gap-2">
        <button type="button" class="btn-secondary py-2.5" @click="save(all(false))">Reject all</button>
        <button type="button" class="btn-primary py-2.5" @click="save(all(true))">Accept all</button>
        <button type="button" class="col-span-2 text-sm font-medium text-teal-900 underline underline-offset-2" @click="settings ? save({ ...prefs }) : (settings = true)">
          {{ settings ? 'Save preferences' : 'Cookie settings' }}
        </button>
      </div>
    </motion.div>
  </AnimatePresence>
</template>
