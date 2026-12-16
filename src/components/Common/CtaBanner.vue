<script setup>
import RoundedLink from './RoundedLink.vue'

defineProps({
  title: { type: String, default: 'Let’s Build Something Together' },
  description: {
    type: String,
    default: 'Whether it’s an idea or a full project — I’d love to hear from you.',
  },
  buttonLabel: { type: String, default: 'Get a Free Quote' },
  to: { type: [String, Object], default: '/quote' },
})
</script>

<template>
  <section
    class="w-full max-w-4xl bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 px-6 py-8 text-white shadow-xl md:py-6"
    :aria-label="title"
  >
    <div class="mx-auto flex flex-col items-center gap-6 md:flex-row md:justify-between">
      <div class="min-w-0 text-center md:text-left">
        <h2 class="text-2xl font-bold md:text-3xl">{{ title }}</h2>
        <p class="mt-2 text-sm leading-relaxed text-white/90">{{ description }}</p>
      </div>
      <RoundedLink
        :to="to"
        variant="inverse"
        class="inline-flex min-h-11 shrink-0 items-center justify-center px-6 py-2 font-semibold shadow-md"
      >
        {{ buttonLabel }}
      </RoundedLink>
    </div>
  </section>
</template>
