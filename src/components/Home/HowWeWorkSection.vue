<script setup>
import SectionHeading from '@/components/Common/SectionHeading.vue'
import {
  faComments,
  faFileLines,
  faScrewdriverWrench,
  faRocket,
  faLifeRing,
} from '@fortawesome/free-solid-svg-icons'

const steps = [
  {
    title: 'Discover',
    icon: faComments,
    iconColor: 'text-blue-400',
    description: 'We discuss your business, challenges and goals.',
  },
  {
    title: 'Plan',
    icon: faFileLines,
    iconColor: 'text-purple-400',
    description: 'I recommend a solution and provide a clear proposal.',
  },
  {
    title: 'Build',
    icon: faScrewdriverWrench,
    iconColor: 'text-gray-400',
    description: 'I design and develop your website while keeping you informed.',
  },
  {
    title: 'Launch',
    icon: faRocket,
    iconColor: 'text-orange-400',
    description: 'We review, refine and publish the final product.',
  },
  {
    title: 'Support',
    icon: faLifeRing,
    iconColor: 'text-green-400',
    description: 'I remain available to help your website evolve.',
  },
]
</script>

<template>
  <section class="w-full max-w-4xl px-6 pb-20 text-white" aria-labelledby="how-we-work-heading">
    <SectionHeading id="how-we-work-heading" class="mb-12 text-center">
      How we will work together
    </SectionHeading>

    <ol class="grid gap-8 md:grid-cols-5 md:gap-5">
      <li
        v-for="(step, index) in steps"
        :key="step.title"
        class="group relative grid grid-cols-[4rem_1fr] gap-5 pb-2 md:flex md:flex-col md:items-center md:gap-4 md:pb-0 md:text-center"
      >
        <span
          v-if="index < steps.length - 1"
          class="pointer-events-none absolute top-16 -bottom-6 left-8 w-px bg-white/15 md:top-8 md:right-[calc(-50%-0.625rem)] md:bottom-auto md:left-1/2 md:h-px md:w-auto"
          aria-hidden="true"
        ></span>
        <span
          class="relative flex size-16 shrink-0 items-center justify-center bg-[#0d0d0d] text-4xl transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          :class="step.iconColor"
          aria-hidden="true"
        >
          <font-awesome-icon :icon="step.icon" />
        </span>
        <div class="pt-1 md:pt-0">
          <h3 class="text-xl font-semibold">{{ step.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-gray-400">
            {{ step.description }}
          </p>
        </div>
      </li>
    </ol>
  </section>
</template>
