<script setup>
import HeaderLink from './HeaderLink.vue'
import RoundedLink from '@/components/Common/RoundedLink.vue'
import { navigationLinks } from '@/data/navigation'
</script>

<template>
  <nav
    class="hidden items-center text-base text-orange-500 md:flex lg:gap-1"
    aria-label="Main navigation"
  >
    <template v-for="(link, index) in navigationLinks" :key="link.to">
      <span v-if="index" aria-hidden="true" class="text-gray-500">|</span>
      <HeaderLink :to="link.to">{{ link.label }}</HeaderLink>
    </template>
    <RoundedLink
      to="/quote"
      class="ml-4 inline-flex min-h-10 shrink-0 items-center justify-center px-5 py-2 text-sm font-semibold whitespace-nowrap"
    >
      Get a Quote
    </RoundedLink>
  </nav>
</template>
