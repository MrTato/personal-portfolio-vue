<script setup>
import AboutHero from '@/components/About/AboutHero.vue'
import MyJourney from '@/components/About/MyJourney.vue'
import MyPhilosophy from '@/components/About/MyPhilosophy.vue'
import HowIWork from '@/components/About/HowIWork.vue'
import QuickPersonalBits from '@/components/About/QuickPersonalBits.vue'
import CtaBanner from '@/components/Common/CtaBanner.vue'
</script>

<template>
  <div class="flex flex-col items-center">
    <AboutHero />

    <MyJourney />

    <MyPhilosophy />

    <HowIWork />

    <QuickPersonalBits />

    <CtaBanner button-label="Get a Free Quote" />
  </div>
</template>
