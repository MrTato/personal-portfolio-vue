<script setup>
import FeaturedWorkCard from './FeaturedWorkCard.vue'
import { projects } from '@/data/projects'

const featuredProjects = projects
  .filter((project) => project.featured)
  .toSorted((a, b) => Number(b.featured === 'primary') - Number(a.featured === 'primary'))
</script>

<template>
  <section class="w-full max-w-4xl px-6 pb-20 text-white" aria-labelledby="featured-work-heading">
    <h2
      id="featured-work-heading"
      class="mb-12 text-center text-3xl font-extrabold text-orange-400 uppercase sm:text-4xl"
    >
      Featured work
    </h2>
    <div class="grid gap-6 md:auto-rows-fr">
      <FeaturedWorkCard
        v-for="project in featuredProjects"
        :key="project.slug"
        :project="project"
      />
    </div>
  </section>
</template>
