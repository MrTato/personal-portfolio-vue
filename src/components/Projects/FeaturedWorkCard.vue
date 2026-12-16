<script setup>
import RoundedAnchor from '@/components/Common/RoundedAnchor.vue'
import RoundedLink from '@/components/Common/RoundedLink.vue'

import { RouterLink } from 'vue-router'

defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <article
    class="overflow-hidden rounded-xl border border-white/10 bg-[#181818] md:grid md:min-h-80 md:grid-cols-[2fr_3fr]"
  >
    <RouterLink
      :to="{ name: 'project-detail', params: { slug: project.slug } }"
      :aria-label="`View ${project.name} case study`"
      class="relative block h-48 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-orange-400 md:h-auto"
    >
      <img
        :src="project.image"
        :alt="`${project.name} website preview`"
        loading="lazy"
        class="absolute inset-0 h-full w-full object-cover object-top"
      />
    </RouterLink>
    <div class="flex flex-col items-start justify-center p-5 sm:p-6">
      <h3 class="text-2xl font-bold">
        {{ project.name }}
      </h3>
      <p
        v-if="project.independent"
        class="mt-3 text-xs font-semibold tracking-wide text-orange-400 uppercase"
      >
        Independent project
      </p>
      <p v-if="project.headline" class="mt-3 text-base leading-relaxed font-semibold">
        {{ project.headline }}
      </p>
      <p class="mt-3 text-sm leading-relaxed text-gray-300">
        {{ project.featuredDescription || project.description }}
      </p>
      <div class="mt-5 flex flex-wrap gap-3">
        <RoundedLink
          :to="{ name: 'project-detail', params: { slug: project.slug } }"
          class="inline-flex min-h-11 items-center px-5 py-2 text-sm font-semibold"
        >
          View Case Study
        </RoundedLink>
        <RoundedAnchor
          :href="project.url"
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
          class="inline-flex min-h-11 items-center px-5 py-2 text-sm font-semibold"
          :aria-label="`Visit ${project.name} website (opens in a new tab)`"
        >
          Visit Website
        </RoundedAnchor>
      </div>
    </div>
  </article>
</template>
