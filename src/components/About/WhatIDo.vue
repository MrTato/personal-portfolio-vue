<script setup>
import IconCard from '@/components/Common/IconCard.vue'

const services = [
  {
    title: 'Frontend & Backend Development',
    description:
      'I build responsive interfaces with Vue and Tailwind, and powerful backend APIs with Django REST Framework and PostgreSQL.',
    icon: ['fas', 'laptop-code'],
  },
  {
    title: 'Data Pipelines & Automation',
    description:
      'I design and implement efficient ETL workflows that help automate reporting, analytics, and backend processing.',
    icon: ['fas', 'database'],
  },
  {
    title: 'Client-Focused Solutions',
    description:
      'My focus is always on functionality, usability, and long-term maintainability \u2014 not just what looks good, but what works well.',
    icon: ['fas', 'users'],
  },
]
</script>

<template>
  <section class="w-screen bg-[#121212] px-6 py-16 text-white md:px-12 lg:max-w-4xl lg:px-24">
    <h2 class="mb-4 text-center text-3xl font-bold md:text-4xl">What I Do</h2>
    <p class="mx-auto mb-12 max-w-2xl text-center text-gray-400">
      I help individuals and companies turn ideas into functional, scalable tools. From polished
      interfaces to automated workflows, here’s how I typically add value to a project.
    </p>

    <div class="grid gap-8 md:grid-cols-3">
      <IconCard v-for="service in services" :key="service.title" v-bind="service" />
    </div>
  </section>
</template>
