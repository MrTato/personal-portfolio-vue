<script setup>
defineProps({
  variant: {
    type: String,
    default: 'section',
    validator: (value) => ['section', 'content'].includes(value),
  },
})

const variants = {
  section: 'text-3xl font-extrabold uppercase sm:text-4xl',
  content: 'text-2xl font-bold',
}
</script>

<template>
  <h2 class="text-orange-400" :class="variants[variant]"><slot /></h2>
</template>
