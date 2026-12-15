<script setup>
import HeroSection from '@/components/Home/HeroSection.vue'
import WhatIDoSection from '@/components/Home/WhatIDoSection.vue'
import SkillsSection from '@/components/Home/SkillsSection.vue'
import FeaturedWorkSection from '@/components/Home/FeaturedWorkSection.vue'
</script>

<template>
  <section class="flex flex-col items-center pb-12 md:pb-20">
    <HeroSection class="w-screen lg:w-6xl" />

    <WhatIDoSection class="max-w-4xl" />

    <FeaturedWorkSection />

    <SkillsSection class="w-screen max-w-6xl" />
  </section>
</template>
