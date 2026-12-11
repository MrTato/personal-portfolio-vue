<script setup>
defineProps({ job: { type: Object, required: true } })
</script>

<template>
  <article
    class="grid grid-cols-1 items-center gap-4 rounded-xl border border-[#343434] bg-[linear-gradient(125deg,#181818,#101010)] p-5 shadow-[inset_0_1px_0_#ffffff05]"
  >
    <div>
      <h2 class="mb-2.5 text-[22px] leading-[1.2] font-bold tracking-tight">
        {{ job.company }} — {{ job.role }}
      </h2>
      <h3 class="text-base font-bold text-[#ff8000]">Selected contributions:</h3>
      <ul class="list-disc pl-5 text-base leading-relaxed text-gray-300 marker:text-[#ff8000]">
        <li v-for="contribution in job.contributions" :key="contribution">
          {{ contribution }}
        </li>
      </ul>
    </div>
    <ul
      class="flex flex-wrap content-center justify-start gap-2 max-[760px]:gap-2.5"
      :aria-label="`${job.company} technologies`"
    >
      <li
        v-for="technology in job.technologies"
        :key="technology"
        class="rounded-full border border-[#b85c00] px-2.5 py-[3px] text-xs leading-[1.25] font-semibold"
      >
        {{ technology }}
      </li>
    </ul>
  </article>
</template>
