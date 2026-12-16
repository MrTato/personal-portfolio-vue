<script setup>
import SectionHeading from '@/components/Common/SectionHeading.vue'
import WebsitePackageCard from './WebsitePackageCard.vue'
import { websitePackages } from '@/data/websitePackages'
</script>

<template>
  <section
    id="packages"
    class="mx-auto w-full max-w-6xl scroll-mt-8 px-6 pb-16 text-white sm:pb-20"
    aria-labelledby="packages-heading"
  >
    <SectionHeading id="packages-heading" class="mb-4 text-center">
      Find the right fit for your business
    </SectionHeading>
    <p class="mx-auto mb-10 max-w-3xl text-center text-base leading-relaxed text-gray-300 italic">
      From a simple online presence to a fully functional online store, choose a starting point that
      fits your needs.
    </p>
    <div class="grid gap-6 md:auto-rows-fr md:grid-cols-2 xl:grid-cols-4">
      <WebsitePackageCard v-for="plan in websitePackages" :key="plan.id" :website-package="plan" />
    </div>
    <div class="mx-auto mt-8 max-w-4xl space-y-2 text-center text-sm leading-relaxed text-gray-300">
      <p>
        <strong class="font-semibold text-white">Every package includes:</strong>
        Responsive design, SEO setup, website analytics, social media links, and Google Maps
        integration.
      </p>
    </div>
    <p class="mx-auto mt-8 max-w-4xl text-center text-sm leading-relaxed text-gray-400">
      Prices start at the amounts shown in USD. Your proposal will confirm the final scope, price,
      and delivery timeline. Clients must provide their own images, videos, logos, and other media,
      with permission to use them. Delivery estimates begin once the required content and access
      have been provided. Domain registration, hosting, third-party subscriptions, and additional
      functionality are quoted separately.
    </p>
  </section>
</template>
