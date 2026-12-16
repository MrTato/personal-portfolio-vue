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
      fits your needs. Every package can be customized.
    </p>
    <div class="grid gap-6 md:auto-rows-fr md:grid-cols-2 xl:grid-cols-4">
      <WebsitePackageCard v-for="plan in websitePackages" :key="plan.id" :website-package="plan" />
    </div>
    <p class="mx-auto mt-8 max-w-4xl text-center text-sm leading-relaxed text-gray-400">
      All prices are starting estimates in USD. Final pricing and delivery timelines depend on
      project requirements. Domain registration, hosting, third-party subscriptions and additional
      functionality are quoted separately.
    </p>
  </section>
</template>
