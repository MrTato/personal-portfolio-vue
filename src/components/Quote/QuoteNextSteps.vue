<script setup>
import SectionHeading from '@/components/Common/SectionHeading.vue'
import { nextSteps } from '@/data/quoteForm'
</script>

<template>
  <aside aria-labelledby="quote-next-steps" class="lg:sticky lg:top-8 lg:self-start">
    <SectionHeading id="quote-next-steps" variant="content" class="mb-7"
      >What happens next?</SectionHeading
    >
    <ol class="space-y-8">
      <li v-for="(step, index) in nextSteps" :key="step.title" class="flex gap-4">
        <span
          aria-hidden="true"
          class="flex size-9 shrink-0 items-center justify-center rounded-full border border-orange-500/30 bg-orange-500/10 text-sm font-semibold text-orange-400"
          >{{ index + 1 }}</span
        >
        <div>
          <h3 class="leading-relaxed font-semibold text-white">{{ step.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-gray-400">{{ step.description }}</p>
        </div>
      </li>
    </ol>
  </aside>
</template>
