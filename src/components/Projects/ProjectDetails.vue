<script setup>
defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <dl
    v-if="project.industry || project.location || project.projectType"
    class="grid gap-4 rounded-xl bg-[#181818] p-5 sm:grid-cols-3"
  >
    <div v-if="project.industry">
      <dt class="text-sm text-gray-400">Industry</dt>
      <dd class="mt-1 text-sm text-white">{{ project.industry }}</dd>
    </div>
    <div v-if="project.location">
      <dt class="text-sm text-gray-400">Location</dt>
      <dd class="mt-1 text-sm text-white">{{ project.location }}</dd>
    </div>
    <div v-if="project.projectType">
      <dt class="text-sm text-gray-400">Project type</dt>
      <dd class="mt-1 text-sm text-white">{{ project.projectType }}</dd>
    </div>
  </dl>
</template>
