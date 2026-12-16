<template>
  <section
    class="flex w-screen flex-col items-center justify-center bg-[#181818] px-6 py-16 text-white md:px-12 lg:w-224"
  >
    <SectionHeading class="mb-16 text-center">What it's like to work with me</SectionHeading>

    <div class="hidden gap-4 pr-6 md:grid md:grid-cols-[0.5fr_0.15fr_1fr]">
      <div v-for="(item, index) in values" :key="index" class="contents">
        <!-- Left: Core Value -->
        <div class="flex items-start justify-end">
          <h3 class="text-right text-lg font-semibold text-gray-300">
            {{ item.title }}
          </h3>
        </div>

        <!-- Center: Timeline Dot and Line -->
        <div class="relative flex justify-center pt-2">
          <span class="z-10 h-4 w-4 rounded-full bg-orange-500"></span>
          <!-- Vertical line, except for last item -->
          <div
            v-if="index !== values.length - 1"
            class="absolute top-6 right-1/2 left-1/2 h-full w-px bg-white"
          ></div>
        </div>

        <!-- Right: Description -->
        <div class="text-gray-300">
          <p>{{ item.description }}</p>
        </div>
      </div>
    </div>

    <!-- Mobile stacked layout -->
    <div class="mt-12 space-y-12 md:hidden">
      <div
        v-for="(item, index) in values"
        :key="'mobile-' + index"
        class="flex flex-col items-center space-y-2 text-center"
      >
        <div class="h-4 w-4 rounded-full bg-orange-500"></div>
        <h3 class="text-lg font-semibold text-white">{{ item.title }}</h3>
        <p class="px-4 text-justify text-gray-300">{{ item.description }}</p>
      </div>
    </div>
  </section>
</template>

<script>
import SectionHeading from '@/components/Common/SectionHeading.vue'

export default {
  components: { SectionHeading },
  data() {
    return {
      values: [
        {
          title: 'Your Business Comes First',
          description:
            'I take time to understand your business, customers and goals before recommending a solution. Together, we focus on the improvements that will be most useful to you.',
        },
        {
          title: 'A Clear and Collaborative Process',
          description:
            'You know what to expect at each stage, with clear next steps and regular opportunities to review progress. Your feedback helps shape the website before it goes live.',
        },
        {
          title: 'Honest and Clear Communication',
          description:
            'I explain recommendations in plain language, discuss costs and tradeoffs openly, and keep you informed. You can ask questions and make decisions with a clear understanding of your options.',
        },
        {
          title: 'Solutions That Adapt to Your Needs',
          description:
            'I adapt to your priorities, budget and existing tools, whether we work directly or alongside your team. If your needs change, we discuss the options and agree on the next steps together.',
        },
        {
          title: 'Practical, Reliable Solutions',
          description:
            'I focus on websites that are easy for customers to use, perform well and support your everyday needs. The goal is a dependable solution that helps your business without unnecessary complexity.',
        },
      ],
    }
  },
}
</script>
