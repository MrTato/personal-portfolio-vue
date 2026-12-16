<script setup>
import SectionHeading from '@/components/Common/SectionHeading.vue'
</script>

<template>
  <section
    class="w-full max-w-4xl bg-[#121212] px-6 py-16 text-white md:px-12 lg:px-20"
    aria-labelledby="my-philosophy-heading"
  >
    <SectionHeading id="my-philosophy-heading" variant="content" class="mb-6">
      My philosophy
    </SectionHeading>
    <h3 class="mb-6 max-w-2xl text-2xl leading-snug font-semibold sm:text-3xl">
      Technology should serve your business, not the other way around.
    </h3>
    <div class="space-y-5 text-justify leading-relaxed text-gray-300">
      <p>
        Every business is different. Some need a complete website, others need a simple landing
        page, and sometimes the best solution isn't a website at all.
      </p>
      <p>
        I believe in understanding what you're trying to achieve before recommending a solution. My
        job is to help you make informed decisions, not sell you features you don't need.
      </p>
    </div>
  </section>
</template>
