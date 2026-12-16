<script setup>
import { getBlogCategoryLabel } from '@/data/blogPosts'

defineProps({ category: { type: String, required: true } })
</script>

<template>
  <span class="text-xs font-semibold tracking-wide text-orange-400 uppercase">
    {{ getBlogCategoryLabel(category) }}
  </span>
</template>
