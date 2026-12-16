<script setup>
import { computed, ref } from 'vue'
import SectionHeading from '@/components/Common/SectionHeading.vue'
import RoundedAnchor from '@/components/Common/RoundedAnchor.vue'

const props = defineProps({ username: { type: String, default: 'MrTato' } })
const chartUnavailable = ref(false)
const chartUrl = computed(() => `https://ghchart.rshah.org/${encodeURIComponent(props.username)}`)
const profileUrl = computed(() => `https://github.com/${encodeURIComponent(props.username)}`)
</script>

<template>
  <section
    class="min-w-0 rounded-xl border border-white/10 bg-[#181818] p-5 sm:p-6"
    aria-labelledby="github-activity-heading"
  >
    <SectionHeading id="github-activity-heading" variant="content" class="mb-5">
      GitHub contributions
    </SectionHeading>
    <div v-if="!chartUnavailable" class="overflow-x-auto rounded-lg bg-gray-100 p-4">
      <img
        :src="chartUrl"
        :alt="`GitHub contribution chart for ${username}`"
        loading="lazy"
        decoding="async"
        class="w-full min-w-[660px]"
        @error="chartUnavailable = true"
      />
    </div>
    <p v-else class="text-sm leading-relaxed text-gray-400">
      The contribution chart is unavailable right now. You can view my activity on GitHub.
    </p>
    <RoundedAnchor
      :href="profileUrl"
      variant="outline"
      target="_blank"
      rel="noopener noreferrer"
      class="mt-5 inline-flex min-h-11 items-center px-5 py-2 text-sm font-semibold"
    >
      View GitHub Profile
    </RoundedAnchor>
  </section>
</template>
