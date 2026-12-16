<script setup>
import ExperienceIntro from '@/components/Experience/ExperienceIntro.vue'
import ExperienceTimeline from '@/components/Experience/ExperienceTimeline.vue'
import GitHubActivity from '@/components/Experience/GitHubActivity.vue'
import { experience } from '@/data/experience'
</script>

<template>
  <section
    class="w-full bg-[radial-gradient(ellipse_at_75%_40%,#151515_0%,#0b0b0b_70%)] px-[5%] pt-[50px] pb-[68px] text-[#f5f5f5] max-[760px]:px-5 max-[760px]:pt-[30px] max-[760px]:pb-[45px]"
    aria-labelledby="experience-title"
  >
    <div
      class="mx-auto grid max-w-[1200px] grid-cols-[260px_minmax(0,1fr)] gap-10 max-[1050px]:grid-cols-[230px_minmax(0,1fr)] max-[1050px]:gap-8 max-[760px]:grid-cols-1 max-[760px]:gap-10"
    >
      <ExperienceIntro />
      <ExperienceTimeline :jobs="experience" />
      <GitHubActivity class="min-[761px]:col-start-2" />
    </div>
  </section>
</template>
