<script setup>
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
      <div>
        <p class="mb-2 text-sm font-normal tracking-wide text-orange-400 uppercase">Experience</p>
        <h1
          id="experience-title"
          class="text-5xl leading-tight font-bold tracking-tight max-[760px]:text-3xl"
        >
          Experience<br />in <span class="text-[#ff8000]">Practice</span>
        </h1>
        <div class="my-6 h-[3px] w-16 bg-[#ff8000]" aria-hidden="true"></div>
        <p class="max-w-[380px] text-base leading-relaxed text-gray-300 max-[760px]:max-w-[500px]">
          6 years of experience building data and web solutions that turn real needs into reliable,
          scalable software.
        </p>
      </div>

      <ol class="max-[760px]:ml-[7px]" aria-label="Professional experience">
        <li
          v-for="job in experience"
          :key="job.company"
          class="relative grid grid-cols-[104px_minmax(0,1fr)] gap-4 pb-5 pl-6 before:absolute before:top-7 before:-bottom-7 before:left-0 before:w-0.5 before:bg-[#ff8000] before:content-[''] last:pb-0 last:before:hidden max-[1050px]:grid-cols-1 max-[1050px]:gap-3 max-[760px]:pl-[26px]"
        >
          <span
            class="absolute top-5 -left-[7px] size-4 rounded-full border-4 border-[#ff8000] bg-[#0b0b0b]"
            aria-hidden="true"
          ></span>
          <p
            class="pt-4 text-base font-semibold whitespace-nowrap max-[1050px]:min-h-9 max-[1050px]:empty:hidden"
          >
            {{ job.period }}
          </p>
          <article
            class="grid grid-cols-1 items-center gap-4 rounded-xl border border-[#343434] bg-[linear-gradient(125deg,#181818,#101010)] p-5 shadow-[inset_0_1px_0_#ffffff05]"
          >
            <div>
              <h2 class="mb-2.5 text-[22px] leading-[1.2] font-bold tracking-tight">
                {{ job.company }} — {{ job.role }}
              </h2>
              <h3 class="text-base font-bold text-[#ff8000]">Selected contributions:</h3>
              <ul
                class="list-disc pl-5 text-base leading-relaxed text-gray-300 marker:text-[#ff8000]"
              >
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
        </li>
      </ol>
    </div>
  </section>
</template>
