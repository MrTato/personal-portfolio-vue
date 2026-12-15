<script setup>
import { computed } from 'vue'
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import { getProjectBySlug } from '@/data/projects'
import NotFoundView from '@/views/NotFoundView.vue'

const props = defineProps({ slug: { type: String, required: true } })
const project = computed(() => getProjectBySlug(props.slug))
const content = computed(() => DOMPurify.sanitize(marked.parse(project.value?.caseStudy || '')))
</script>

<template>
  <section
    v-if="project"
    class="mx-auto min-h-[60vh] w-full max-w-4xl px-6 py-12 text-gray-300"
    :aria-label="`${project.name} case study`"
  >
    <article v-if="content" class="bjls-content" v-html="content"></article>
  </section>
  <NotFoundView v-else />
</template>
