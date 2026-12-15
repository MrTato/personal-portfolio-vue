<script setup>
import {
  faBriefcase,
  faComments,
  faBullseye,
  faReceipt,
  faLanguage,
  faLifeRing,
} from '@fortawesome/free-solid-svg-icons'
import SectionHeading from '@/components/Common/SectionHeading.vue'
import IconCard from '@/components/Common/IconCard.vue'

const reasons = [
  {
    title: 'Professional experience',
    description: 'Six years of experience building and maintaining real-world software solutions.',
    icon: faBriefcase,
    iconColor: 'text-blue-400',
  },
  {
    title: 'Direct communication',
    description: 'Work directly with the person designing and developing your website.',
    icon: faComments,
    iconColor: 'text-purple-400',
  },
  {
    title: 'Business-first approach',
    description: 'Solutions based on your actual needs, rather than unnecessary features.',
    icon: faBullseye,
    iconColor: 'text-orange-400',
  },
  {
    title: 'Transparent pricing',
    description: 'Clearly defined project scopes and costs before development begins.',
    icon: faReceipt,
    iconColor: 'text-green-400',
  },
  {
    title: 'Bilingual communication',
    description: 'Professional communication in English and Spanish.',
    icon: faLanguage,
    iconColor: 'text-cyan-400',
  },
  {
    title: 'Long-term support',
    description: 'Assistance with maintaining and improving your website over time.',
    icon: faLifeRing,
    iconColor: 'text-rose-400',
  },
]
</script>

<template>
  <section
    class="w-full max-w-4xl px-6 pb-20 text-white"
    aria-labelledby="why-work-with-me-heading"
  >
    <SectionHeading id="why-work-with-me-heading" class="mb-12 text-center">
      Why work with me?
    </SectionHeading>
    <div class="grid gap-8 md:grid-cols-2">
      <IconCard v-for="reason in reasons" :key="reason.title" v-bind="reason" />
    </div>
  </section>
</template>
