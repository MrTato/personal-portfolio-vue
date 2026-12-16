<script setup>
import RoundedLink from '@/components/Common/RoundedLink.vue'

const trustSignals = [
  '6 years of professional experience',
  'Clear scope and pricing before development',
  'Direct collaboration with your developer',
]
</script>

<template>
  <section
    class="mx-auto w-full max-w-6xl px-6 py-12 text-white sm:py-14"
    aria-labelledby="services-title"
  >
    <p class="mb-3 text-sm font-semibold tracking-wide text-orange-400 uppercase">Services</p>
    <h1
      id="services-title"
      class="max-w-3xl text-4xl leading-tight font-extrabold text-orange-500 sm:text-5xl"
    >
      The right website for your business.
    </h1>
    <p class="mt-5 max-w-3xl text-base leading-relaxed text-gray-300 sm:text-lg">
      Whether you're establishing your first online presence, modernizing an existing website, or
      bringing your products online, I'll help you find a solution tailored to your business, goals,
      and budget.
    </p>
    <div class="mt-6 flex flex-col gap-3 sm:flex-row">
      <RoundedLink
        :to="{ name: 'services', hash: '#packages' }"
        class="inline-flex min-h-12 items-center justify-center px-6 py-3 font-semibold"
      >
        Explore Packages
      </RoundedLink>
      <RoundedLink
        to="/quote"
        variant="outline"
        class="inline-flex min-h-12 items-center justify-center px-6 py-3 font-semibold"
      >
        Get a Free Quote
      </RoundedLink>
    </div>
    <ul class="mt-8 grid gap-4 border-t border-white/10 pt-6 text-sm text-gray-300 md:grid-cols-3">
      <li v-for="signal in trustSignals" :key="signal" class="flex items-start gap-3">
        <span class="mt-1.5 size-2 shrink-0 rounded-full bg-orange-500" aria-hidden="true"></span>
        {{ signal }}
      </li>
    </ul>
  </section>
</template>
