<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  to: { type: [String, Object], required: true },
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'outline'].includes(value),
  },
})

const variants = {
  primary: 'bg-orange-500 text-black hover:bg-orange-400',
  outline: 'border border-orange-500 text-orange-400 hover:bg-orange-500/10',
}
</script>

<template>
  <RouterLink
    :to="to"
    class="rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
    :class="variants[variant]"
  >
    <slot />
  </RouterLink>
</template>
