<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { AnimatePresence, motion } from 'motion-v'
import { CircleCheck, Mail, MapPin, Send } from 'lucide-vue-next'
import { contact } from '../data/content'
import Reveal from './Reveal.vue'

const field =
  'mt-1.5 block w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-[15px] text-ink shadow-xs transition placeholder:text-muted/60 focus:border-teal-600 focus:ring-4 focus:ring-teal-400/15 focus:outline-none'
const selectCls = `${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%23063f46%22 stroke-width=%222%22><path d=%22m4 6 4 4 4-4%22/></svg>')] bg-[right_0.75rem_center] bg-no-repeat pr-10`
const label = 'block text-sm font-medium text-teal-900'

// Length limits and a loose phone pattern stop junk or oversized submissions in the browser.
// The server that receives the form must still validate everything again.
const inputs = [
  { id: 'name', label: 'Full Name', autocomplete: 'name', max: 100 },
  { id: 'email', label: 'Business Email', type: 'email', autocomplete: 'email', max: 254 },
  { id: 'company', label: 'Company Name', autocomplete: 'organization', max: 150 },
  { id: 'title', label: 'Job Title', autocomplete: 'organization-title', max: 100 },
  { id: 'phone', label: 'Phone Number', type: 'tel', autocomplete: 'tel', max: 25, pattern: '[0-9+\\(\\)\\-. ]{6,25}', hint: 'Digits, spaces and + ( ) - only' },
]

// Each Features page preselects its own product.
const props = defineProps({ defaultInterest: { type: String, default: '' } })

const sent = ref(false)
const busy = ref(false)
const country = ref('')
const interest = ref(props.defaultInterest)

// Hero quick-picker preselects the product field.
const onInterest = (e) => (interest.value = e.detail)
onMounted(() => window.addEventListener('mlv:interest', onInterest))
onBeforeUnmount(() => window.removeEventListener('mlv:interest', onInterest))

async function onSubmit(e) {
  const data = Object.fromEntries(new FormData(e.currentTarget))
  if (data.website) return // honeypot filled: silently drop bots
  busy.value = true
  // TODO: POST `data` to the existing MetaLink Vision CRM lead endpoint.
  await new Promise((r) => setTimeout(r, 700))
  busy.value = false
  sent.value = true
}
function reset() {
  sent.value = false
  country.value = ''
  interest.value = props.defaultInterest
}
</script>

<template>
  <section id="contact" class="bg-teal-50/60 section-y">
    <div class="container-x grid gap-7 lg:grid-cols-12 lg:gap-12">
      <Reveal class="lg:col-span-5">
        <h2 class="text-3xl font-semibold tracking-tight text-teal-900 sm:text-4xl">{{ contact.title }}</h2>
        <p class="mt-4 max-w-lg text-base leading-7 text-muted sm:text-[17px] sm:leading-8">{{ contact.text }}</p>

        <dl class="mt-6 grid gap-x-6 gap-y-4 rounded-2xl border border-line bg-white p-6 text-sm sm:grid-cols-2">
          <div v-for="d in contact.details" :key="d.label">
            <dt class="text-xs font-medium tracking-wide text-muted uppercase">{{ d.label }}</dt>
            <dd class="mt-0.5 font-medium break-words text-teal-900">
              <a v-if="d.href" :href="d.href" class="underline-offset-2 hover:text-brand-600 hover:underline">{{ d.value }}</a>
              <template v-else>{{ d.value }}</template>
            </dd>
          </div>
        </dl>

        <ul class="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <li class="flex items-center gap-2"><Mail class="size-4 text-teal-600" aria-hidden="true" /> Reply within one business day</li>
          <li class="flex items-center gap-2"><MapPin class="size-4 text-teal-600" aria-hidden="true" /> Norwich, UK</li>
        </ul>
      </Reveal>

      <Reveal :delay="0.1" class="lg:col-span-7">
        <div class="relative overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-xl shadow-teal-900/5 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              v-if="sent"
              key="done"
              role="status"
              class="py-16 text-center"
              :initial="{ opacity: 0, scale: 0.96 }"
              :animate="{ opacity: 1, scale: 1 }"
              :exit="{ opacity: 0 }"
            >
              <CircleCheck class="mx-auto size-14 text-teal-600" aria-hidden="true" />
              <h3 class="mt-5 text-2xl font-semibold text-teal-900">Thank you!</h3>
              <p class="mx-auto mt-2 max-w-sm text-muted">Your request is with our team. We'll be in touch within one business day to confirm a time.</p>
              <button type="button" class="btn-secondary mt-8" @click="reset">Send another request</button>
            </motion.div>

            <motion.form
              v-else
              key="form"
              class="grid gap-5 sm:grid-cols-2"
              :initial="{ opacity: 0 }"
              :animate="{ opacity: 1 }"
              :exit="{ opacity: 0 }"
              @submit.prevent="onSubmit"
            >
              <div v-for="f in inputs" :key="f.id">
                <label :for="f.id" :class="label">{{ f.label }} <span class="text-red-600">*</span></label>
                <input
                  :id="f.id"
                  :name="f.id"
                  :type="f.type || 'text'"
                  required
                  :maxlength="f.max"
                  :pattern="f.pattern"
                  :title="f.hint"
                  :autocomplete="f.autocomplete"
                  :class="field"
                />
              </div>

              <div>
                <label for="country" :class="label">Country <span class="text-red-600">*</span></label>
                <select id="country" v-model="country" name="country" required :class="selectCls">
                  <option value="" disabled>Select…</option>
                  <option v-for="o in contact.countries" :key="o">{{ o }}</option>
                </select>
              </div>

              <div class="sm:col-span-2">
                <label for="interest" :class="label">Interested Product / Service <span class="text-red-600">*</span></label>
                <select id="interest" v-model="interest" name="interest" required :class="selectCls">
                  <option value="" disabled>Select…</option>
                  <option v-for="o in contact.products" :key="o">{{ o }}</option>
                </select>
              </div>

              <div class="sm:col-span-2">
                <label for="requirements" :class="label">Business Requirements</label>
                <textarea id="requirements" name="requirements" rows="4" maxlength="2000" :class="field" />
              </div>

              <!-- Honeypot -->
              <div class="hidden" aria-hidden="true">
                <label for="website">Leave this field empty</label>
                <input id="website" name="website" tabindex="-1" autocomplete="off" />
              </div>

              <label class="flex items-start gap-3 text-sm text-muted sm:col-span-2">
                <input type="checkbox" required name="consent" class="mt-0.5 size-4 shrink-0 accent-teal-900" />
                <span>
                  I agree to be contacted by METALINK VISION about my enquiry, and I have read the
                  <a href="/privacy" target="_blank" rel="noopener" class="font-medium text-teal-900 underline">Privacy Policy</a> and
                  <a href="/terms" target="_blank" rel="noopener" class="font-medium text-teal-900 underline">Terms of Service</a>. <span class="text-red-600">*</span>
                </span>
              </label>

              <button type="submit" :disabled="busy" class="btn-primary w-full py-3.5 text-[15px] disabled:opacity-70 sm:col-span-2">
                <template v-if="busy">Submitting…</template>
                <template v-else>Submit Registration <Send class="size-4" aria-hidden="true" /></template>
              </button>
            </motion.form>
          </AnimatePresence>
        </div>
      </Reveal>
    </div>
  </section>
</template>
