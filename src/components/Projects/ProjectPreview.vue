<script setup>
import { RouterLink } from 'vue-router'
defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <RouterLink
    :to="
      project.invitation ? '/contact' : { name: 'project-detail', params: { slug: project.slug } }
    "
    class="block h-[190px] shrink-0 overflow-hidden border-b border-[#383838] bg-[#181818] max-sm:h-[220px] min-[1400px]:h-[210px]"
    :aria-label="project.invitation ? 'Get a Free Quote' : `View ${project.name} case study`"
  >
    <img
      :src="project.image"
      alt=""
      loading="lazy"
      decoding="async"
      class="h-full w-full object-cover"
    />
  </RouterLink>
</template>
