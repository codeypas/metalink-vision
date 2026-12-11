<script setup>
// One template for every page in the Features menu; content comes from data/pages.js.
import PageHero from '../components/page/PageHero.vue'
import PageToc from '../components/page/PageToc.vue'
import PageSection from '../components/page/PageSection.vue'
import CtaBand from '../components/CtaBand.vue'
import Contact from '../components/Contact.vue'

defineProps({ page: { type: Object, required: true } })
</script>

<template>
  <div>
    <PageHero :hero="page.hero" />
    <PageToc :sections="page.sections" />
    <PageSection v-for="s in page.sections" :key="s.id" :section="s" />
    <CtaBand v-bind="page.cta" />
    <Contact :default-interest="page.interest" />
  </div>
</template>
