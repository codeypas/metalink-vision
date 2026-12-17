<script setup>
// One link component for the whole site: in-app pages use the router (no reload),
// everything else (#anchors, mailto:) is a normal link.
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'

const props = defineProps({ to: { type: String, required: true } })
const router = useRouter()
const route = useRoute()

// The coming-soon / not-found page has no sections, so "#contact" there would do nothing:
// send it to the same section on the home page instead.
const href = computed(() => (props.to.startsWith('#') && route.name === 'not-found' ? `/${props.to}` : props.to))
const external = computed(() => /^https?:\/\//.test(href.value))
const internal = computed(() => href.value.startsWith('/') && router.resolve(href.value).matched.length > 0)
</script>

<template>
  <RouterLink v-if="internal" :to="href"><slot /></RouterLink>
  <a v-else :href="href" :target="external ? '_blank' : undefined" :rel="external ? 'noopener' : undefined"><slot /></a>
</template>
