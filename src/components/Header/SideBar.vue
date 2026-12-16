<script setup>
import HeaderLink from './HeaderLink.vue'
import RoundedLink from '@/components/Common/RoundedLink.vue'
import { navigationLinks } from '@/data/navigation'

const emit = defineEmits(['navigation'])
function navigate() {
  emit('navigation')
}
</script>

<template>
  <section class="fixed inset-0 z-40 h-full w-full bg-black/40" @keydown.esc="navigate">
    <div
      id="mobile-navigation"
      class="fixed top-0 right-0 z-50 flex h-dvh w-4/5 max-w-sm flex-col gap-4 overflow-y-auto border-l border-white/10 bg-[#181818] px-4 pt-5 pb-8 text-2xl text-orange-500"
    >
      <button
        type="button"
        class="mb-2 min-h-11 self-end rounded-lg px-3 text-sm text-gray-300 hover:text-white focus-visible:outline-2 focus-visible:outline-orange-400"
        @click="navigate"
      >
        Close menu
      </button>
      <HeaderLink v-for="link in navigationLinks" :key="link.to" :to="link.to" @click="navigate">
        {{ link.label }}
      </HeaderLink>
      <RoundedLink
        to="/quote"
        class="mt-4 inline-flex min-h-12 items-center justify-center px-5 py-3 text-base font-semibold"
        @click="navigate"
      >
        Get a Quote
      </RoundedLink>
    </div>
  </section>
</template>
