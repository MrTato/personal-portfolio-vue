<script setup>
import ExperienceCard from './ExperienceCard.vue'

defineProps({ jobs: { type: Array, required: true } })
</script>

<template>
  <ol class="max-[760px]:ml-[7px]" aria-label="Professional experience">
    <li
      v-for="job in jobs"
      :key="job.company"
      class="relative grid grid-cols-[104px_minmax(0,1fr)] gap-4 pb-5 pl-6 before:absolute before:top-7 before:-bottom-7 before:left-0 before:w-0.5 before:bg-[#ff8000] before:content-[''] last:pb-0 last:before:hidden max-[1050px]:grid-cols-1 max-[1050px]:gap-3 max-[760px]:pl-[26px]"
    >
      <span
        class="absolute top-5 -left-[7px] size-4 rounded-full border-4 border-[#ff8000] bg-[#0b0b0b]"
        aria-hidden="true"
      ></span>
      <p
        class="flex w-fit flex-col pt-4 text-sm leading-relaxed font-semibold max-[1050px]:min-h-9 max-[1050px]:empty:hidden"
      >
        <span class="block whitespace-nowrap">{{ job.period.split(' – ')[0] }}</span>
        <span class="self-center">–</span>
        <span class="block whitespace-nowrap">{{ job.period.split(' – ')[1] }}</span>
      </p>
      <ExperienceCard :job="job" />
    </li>
  </ol>
</template>
