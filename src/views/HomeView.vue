<script setup>
import HeroSection from '@/components/Home/HeroSection.vue'
import WhatIDoSection from '@/components/Home/WhatIDoSection.vue'
import WhyWorkWithMeSection from '@/components/Home/WhyWorkWithMeSection.vue'
import FeaturedWorkSection from '@/components/Home/FeaturedWorkSection.vue'
import HowWeWorkSection from '@/components/Home/HowWeWorkSection.vue'
import CtaBanner from '@/components/Common/CtaBanner.vue'
</script>

<template>
  <section class="flex flex-col items-center">
    <HeroSection class="w-screen lg:w-6xl" />

    <WhatIDoSection class="max-w-4xl" />

    <FeaturedWorkSection />

    <WhyWorkWithMeSection />

    <HowWeWorkSection />

    <CtaBanner button-label="Get a Free Quote" />
  </section>
</template>
