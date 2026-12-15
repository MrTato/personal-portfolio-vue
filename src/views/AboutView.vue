<script setup>
import AboutHero from '@/components/About/AboutHero.vue'
import MyJourney from '@/components/About/MyJourney.vue'
import WhatIDo from '@/components/About/WhatIDo.vue'
import HowIWork from '@/components/About/HowIWork.vue'
import QuickPersonalBits from '@/components/About/QuickPersonalBits.vue'
import CtaBanner from '@/components/Common/CtaBanner.vue'
</script>

<template>
  <div class="flex flex-col items-center">
    <AboutHero />

    <MyJourney />

    <WhatIDo />

    <HowIWork />

    <QuickPersonalBits />

    <CtaBanner />
  </div>
</template>
