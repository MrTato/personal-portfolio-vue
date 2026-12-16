<script setup>
import { roundedLinkBase, roundedLinkVariants, roundedLinkVariantProp } from './roundedLinkStyles'

defineProps({
  href: { type: String, required: true },
  variant: roundedLinkVariantProp,
})
</script>

<template>
  <a :href="href" :class="[roundedLinkBase, roundedLinkVariants[variant]]"><slot /></a>
</template>
