<script setup>
import { roundedLinkBase, roundedLinkVariants } from '@/components/Common/roundedLinkStyles'

defineProps({ categories: { type: Array, required: true } })
const selectedCategory = defineModel({ type: String, default: 'all' })
</script>

<template>
  <div class="flex flex-wrap gap-3" role="group" aria-label="Filter articles by category">
    <button
      v-for="category in [{ id: 'all', label: 'All articles' }, ...categories]"
      :key="category.id"
      type="button"
      :aria-pressed="selectedCategory === category.id"
      aria-controls="blog-post-list"
      :class="[
        roundedLinkBase,
        selectedCategory === category.id
          ? roundedLinkVariants.primary
          : roundedLinkVariants.outline,
      ]"
      class="min-h-11 cursor-pointer px-4 py-2 text-sm font-semibold"
      @click="selectedCategory = category.id"
    >
      {{ category.label }}
    </button>
  </div>
</template>
