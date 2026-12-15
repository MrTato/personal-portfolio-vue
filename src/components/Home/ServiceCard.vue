<script setup>
defineProps({ service: { type: Object, required: true } })
</script>

<template>
  <div class="flex flex-col items-center space-y-4 rounded-lg bg-[#181818] p-6 shadow-md">
    <font-awesome-icon
      :icon="service.icon"
      class="text-4xl"
      :class="service.iconColor"
      aria-hidden="true"
    />
    <h3 class="text-xl font-semibold">{{ service.title }}</h3>
    <p class="text-sm leading-relaxed text-gray-400">{{ service.description }}</p>
  </div>
</template>
