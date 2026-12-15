<script setup>
defineProps({
  icon: { type: [Object, Array, String], required: true },
  iconColor: { type: String, default: 'text-orange-400' },
  title: { type: String, required: true },
  description: { type: String, required: true },
})
</script>

<template>
  <div
    class="flex flex-col items-center space-y-4 rounded-lg bg-[#181818] p-6 text-center shadow-md"
  >
    <font-awesome-icon :icon="icon" class="text-4xl" :class="iconColor" aria-hidden="true" />
    <h3 class="text-xl font-semibold text-white">{{ title }}</h3>
    <p class="text-sm leading-relaxed text-gray-400">{{ description }}</p>
  </div>
</template>
