<script setup>
import SectionHeading from '@/components/Common/SectionHeading.vue'

import IconCard from '@/components/Common/IconCard.vue'
import {
  faGlobe,
  faWandMagicSparkles,
  faCartShopping,
  faGears,
} from '@fortawesome/free-solid-svg-icons'

const services = [
  {
    title: 'Establish your online presence',
    description:
      'Give customers a professional place to discover your business, explore your services and get in touch.',
    icon: faGlobe,
    iconColor: 'text-blue-400',
  },
  {
    title: 'Improve your existing website',
    description:
      'Modernize your website with a better design, stronger performance and a more intuitive customer experience.',
    icon: faWandMagicSparkles,
    iconColor: 'text-purple-400',
  },
  {
    title: 'Sell your products online',
    description:
      'Create a digital catalog or an online store that makes it easier for customers to discover and purchase your products.',
    icon: faCartShopping,
    iconColor: 'text-green-400',
  },
  {
    title: 'Simplify your business operations',
    description:
      'Develop custom tools and automated workflows that reduce repetitive tasks and help your business operate more efficiently.',
    icon: faGears,
    iconColor: 'text-gray-400',
  },
]
</script>

<template>
  <section class="w-full bg-[#0d0d0d] px-6 pt-12 pb-20 text-center text-white">
    <SectionHeading class="mb-12 text-center"> What I can do for your business </SectionHeading>

    <div class="grid gap-8 md:grid-cols-2">
      <IconCard v-for="service in services" :key="service.title" v-bind="service" />
    </div>
  </section>
</template>
