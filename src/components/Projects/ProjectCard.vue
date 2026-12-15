<script setup>
import { RouterLink } from 'vue-router'
import RoundedLink from '@/components/Common/RoundedLink.vue'
import RoundedAnchor from '@/components/Common/RoundedAnchor.vue'
import ProjectPreview from './ProjectPreview.vue'

defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <article
    class="flex flex-col overflow-hidden rounded-xl border border-[#343434] bg-[linear-gradient(125deg,#181818,#101010)] transition-[border-color,transform] duration-200 hover:-translate-y-[3px] hover:border-[#98602f] motion-reduce:transition-none"
  >
    <ProjectPreview :project="project" />
    <div class="flex flex-1 flex-col items-start gap-4 p-5">
      <h2 class="text-2xl font-bold text-white">
        <RouterLink
          :to="
            project.invitation
              ? '/contact'
              : { name: 'project-detail', params: { slug: project.slug } }
          "
          class="transition-colors hover:text-orange-400"
        >
          {{ project.name }}
        </RouterLink>
      </h2>
      <p
        v-if="project.independent"
        class="text-xs font-semibold tracking-wide text-orange-400 uppercase"
      >
        Independent project
      </p>
      <p class="text-sm leading-relaxed text-gray-300">{{ project.description }}</p>
      <div class="mt-auto flex flex-wrap gap-3 pt-2">
        <RoundedLink
          :to="
            project.invitation
              ? '/contact'
              : { name: 'project-detail', params: { slug: project.slug } }
          "
          class="inline-flex min-h-11 items-center justify-center px-5 py-2 text-sm font-semibold"
        >
          {{ project.invitation ? 'Get a Free Quote' : 'View Case Study' }}
        </RoundedLink>
        <RoundedAnchor
          v-if="!project.invitation"
          :href="project.url"
          variant="outline"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Visit ${project.name} live website (opens in a new tab)`"
          class="inline-flex min-h-11 items-center justify-center px-5 py-2 text-sm font-semibold"
        >
          Visit Live Website
        </RoundedAnchor>
      </div>
    </div>
  </article>
</template>
