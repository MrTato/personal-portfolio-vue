<script setup>
import { RouterLink } from 'vue-router'
import { roundedLinkBase, roundedLinkVariants, roundedLinkVariantProp } from './roundedLinkStyles'

defineProps({
  to: { type: [String, Object], required: true },
  variant: roundedLinkVariantProp,
})
</script>

<template>
  <RouterLink :to="to" :class="[roundedLinkBase, roundedLinkVariants[variant]]">
    <slot />
  </RouterLink>
</template>
