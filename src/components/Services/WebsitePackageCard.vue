<script setup>
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import RoundedLink from '@/components/Common/RoundedLink.vue'

defineProps({ websitePackage: { type: Object, required: true } })

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})
</script>

<template>
  <article
    class="flex h-full min-w-0 flex-col rounded-xl border bg-[#181818] p-6"
    :class="websitePackage.emphasized ? 'border-orange-500' : 'border-white/10'"
    :aria-labelledby="`package-${websitePackage.id}`"
  >
    <h3 :id="`package-${websitePackage.id}`" class="text-xl font-bold text-white">
      {{ websitePackage.name }}
    </h3>
    <p class="mt-4 text-sm text-gray-400">Starting at</p>
    <p class="mt-1 text-3xl font-extrabold tracking-tight text-white">
      {{ currency.format(websitePackage.startingPrice) }}
    </p>
    <p class="mt-5 text-sm leading-relaxed text-gray-200 italic">
      {{ websitePackage.tagline }}
    </p>
    <p class="mt-3 text-sm leading-relaxed text-gray-400">{{ websitePackage.description }}</p>
    <ul class="mt-6 space-y-3 text-sm leading-relaxed text-gray-300">
      <li v-for="feature in websitePackage.features" :key="feature" class="flex items-start gap-3">
        <font-awesome-icon
          :icon="faCheck"
          class="mt-1 size-3 shrink-0 text-orange-400"
          aria-hidden="true"
        />
        <span>{{ feature }}</span>
      </li>
    </ul>
    <div class="mt-auto pt-6">
      <p class="border-t border-white/10 pt-5 text-sm text-gray-400">
        Estimated delivery:
        <span class="mt-1 block font-semibold text-white">{{ websitePackage.delivery }}</span>
      </p>
      <RoundedLink
        to="/quote"
        :variant="websitePackage.emphasized ? 'primary' : 'outline'"
        :aria-label="`Get a quote for the ${websitePackage.name} package`"
        class="mt-5 inline-flex min-h-11 w-full items-center justify-center px-5 py-2 text-sm font-semibold"
      >
        Get a Quote
      </RoundedLink>
    </div>
  </article>
</template>
