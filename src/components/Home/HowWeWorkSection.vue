<script setup>
import SectionHeading from '@/components/Common/SectionHeading.vue'

const steps = [
  {
    title: 'Discover',
    description: 'We discuss your business, challenges and goals.',
  },
  {
    title: 'Plan',
    description: 'I recommend a solution and provide a clear proposal.',
  },
  {
    title: 'Build',
    description: 'I design and develop your website while keeping you informed.',
  },
  {
    title: 'Launch',
    description: 'We review, refine and publish the final product.',
  },
  {
    title: 'Support',
    description: 'I remain available to help your website evolve.',
  },
]
</script>

<template>
  <section class="w-full max-w-4xl px-6 pb-20 text-white" aria-labelledby="how-we-work-heading">
    <SectionHeading id="how-we-work-heading" class="mb-12 text-center">
      How we will work together
    </SectionHeading>

    <ol class="process-circle mx-auto max-w-3xl">
      <li
        v-for="(step, index) in steps"
        :key="step.title"
        class="process-step relative grid grid-cols-[3rem_1fr] gap-5 pb-8 last:pb-0 sm:gap-8"
      >
        <span
          v-if="index < steps.length - 1"
          class="absolute top-12 bottom-0 left-6 w-px bg-orange-500/25 md:hidden"
          aria-hidden="true"
        ></span>
        <span
          class="relative flex size-12 items-center justify-center rounded-full border border-orange-500/40 bg-[#181818] text-lg font-bold text-orange-400"
          aria-hidden="true"
        >
          {{ index + 1 }}
        </span>
        <div class="pt-2 md:pt-0">
          <h3 class="text-xl font-semibold">{{ step.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-gray-400">
            {{ step.description }}
          </p>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
@media (min-width: 768px) {
  .process-circle {
    position: relative;
    aspect-ratio: 1;
  }

  .process-circle::before {
    content: '';
    position: absolute;
    inset: 18%;
    border: 1px solid rgb(249 115 22 / 30%);
    border-radius: 50%;
  }

  .process-step {
    position: absolute;
    left: var(--step-x);
    top: var(--step-y);
    display: flex;
    width: 12rem;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    background: #0d0d0d;
    text-align: center;
    transform: translate(-50%, -50%);
  }

  .process-step:nth-child(1) {
    --step-x: 50%;
    --step-y: 18%;
  }

  .process-step:nth-child(2) {
    --step-x: 80.4%;
    --step-y: 40.1%;
  }

  .process-step:nth-child(3) {
    --step-x: 68.8%;
    --step-y: 75.9%;
  }

  .process-step:nth-child(4) {
    --step-x: 31.2%;
    --step-y: 75.9%;
  }

  .process-step:nth-child(5) {
    --step-x: 19.6%;
    --step-y: 40.1%;
  }
}
</style>
