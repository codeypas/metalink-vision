<script setup>
// One link component for the whole site: in-app pages use the router (no reload),
// everything else (#anchors, mailto:, pages not built yet) is a normal link.
import { computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

const props = defineProps({ to: { type: String, required: true } })
const router = useRouter()

const internal = computed(() => {
  if (!props.to.startsWith('/')) return false
  const r = router.resolve(props.to)
  return r.matched.length > 0 && r.matched[0].name !== 'not-found'
})
</script>

<template>
  <RouterLink v-if="internal" :to="to"><slot /></RouterLink>
  <a v-else :href="to"><slot /></a>
</template>
