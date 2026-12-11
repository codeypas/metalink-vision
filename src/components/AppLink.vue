<script setup>
// One link component for the whole site: in-app pages use the router (no reload),
// everything else (#anchors, mailto:) is a normal link.
import { computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

const props = defineProps({ to: { type: String, required: true } })
const router = useRouter()

const internal = computed(() => props.to.startsWith('/') && router.resolve(props.to).matched.length > 0)
</script>

<template>
  <RouterLink v-if="internal" :to="to"><slot /></RouterLink>
  <a v-else :href="to"><slot /></a>
</template>
