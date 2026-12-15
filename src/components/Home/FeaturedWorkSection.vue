<script setup>
import { RouterLink } from 'vue-router'
import { projects } from '@/data/projects'

const featuredProjects = projects
  .filter((project) => project.featured)
  .toSorted((a, b) => Number(b.featured === 'primary') - Number(a.featured === 'primary'))
</script>

<template>
  <section class="w-full max-w-6xl px-6 pb-20 text-white" aria-labelledby="featured-work-heading">
    <h2
      id="featured-work-heading"
      class="mb-12 text-center text-3xl font-extrabold text-orange-400 uppercase sm:text-4xl"
    >
      Featured work
    </h2>
    <div class="grid gap-8 lg:auto-rows-fr">
      <article
        v-for="project in featuredProjects"
        :key="project.slug"
        class="overflow-hidden rounded-xl border border-white/10 bg-[#181818] lg:grid lg:min-h-96 lg:grid-cols-2"
      >
        <RouterLink
          :to="{ name: 'project-detail', params: { slug: project.slug } }"
          :aria-label="`View ${project.name} case study`"
          class="relative block h-64 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-orange-400 lg:h-auto"
        >
          <img
            :src="project.image"
            :alt="`${project.name} website preview`"
            loading="lazy"
            class="absolute inset-0 h-full w-full object-cover object-top"
          />
        </RouterLink>
        <div class="flex flex-col items-start justify-center p-6 sm:p-8">
          <h3 class="text-3xl font-bold">
            {{ project.name }}
          </h3>
          <p v-if="project.headline" class="mt-4 text-xl leading-relaxed font-semibold">
            {{ project.headline }}
          </p>
          <p class="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
            {{ project.featuredDescription || project.description }}
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <RouterLink
              :to="{ name: 'project-detail', params: { slug: project.slug } }"
              class="inline-flex min-h-11 items-center rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-black transition hover:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
            >
              View Case Study
            </RouterLink>
            <a
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-11 items-center rounded-full border border-orange-500 px-5 py-2 text-sm font-semibold text-orange-400 transition hover:bg-orange-500/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
              :aria-label="`Visit ${project.name} website (opens in a new tab)`"
            >
              Visit Website
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
