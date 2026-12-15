<script setup>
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
    <h2 class="mb-12 text-3xl font-extrabold text-orange-400 uppercase sm:text-4xl">
      What I can do for your business
    </h2>

    <div class="grid gap-8 md:grid-cols-2">
      <div
        v-for="service in services"
        :key="service.title"
        class="flex flex-col items-center space-y-4 rounded-lg bg-[#181818] p-6 shadow-md"
      >
        <font-awesome-icon
          :icon="service.icon"
          class="text-4xl"
          :class="service.iconColor"
          aria-hidden="true"
        />
        <h3 class="text-xl font-semibold">{{ service.title }}</h3>
        <p class="text-sm leading-relaxed text-gray-400">{{ service.description }}</p>
      </div>
    </div>
  </section>
</template>
