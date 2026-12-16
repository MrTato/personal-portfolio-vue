<script setup>
import SectionHeading from '@/components/Common/SectionHeading.vue'

import FeaturedWorkCard from '@/components/Projects/FeaturedWorkCard.vue'
import { projects } from '@/data/projects'

const featuredProjects = projects
  .filter((project) => project.featured)
  .toSorted((a, b) => Number(b.featured === 'primary') - Number(a.featured === 'primary'))
</script>

<template>
  <section class="w-full max-w-4xl px-6 pb-20 text-white" aria-labelledby="featured-work-heading">
    <SectionHeading id="featured-work-heading" class="mb-12 text-center">
      Featured work
    </SectionHeading>
    <div class="grid gap-6 md:auto-rows-fr">
      <FeaturedWorkCard
        v-for="project in featuredProjects"
        :key="project.slug"
        :project="project"
      />
    </div>
  </section>
</template>
