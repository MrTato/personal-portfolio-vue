<script setup>
import ProjectsIntro from '@/components/Projects/ProjectsIntro.vue'
import ProjectCard from '@/components/Projects/ProjectCard.vue'
import { projects } from '@/data/projects'

const invitation = {
  invitation: true,
  name: 'Your website goes here.',
  image: '/projects/coming-soon.svg',
  description: 'Have something in mind? Let’s build a solution for your business.',
}
</script>

<template>
  <div
    class="w-full bg-[#090909] bg-[radial-gradient(ellipse_240px_230px_at_-3%_12%,#a544004a,transparent),radial-gradient(ellipse_240px_200px_at_103%_8%,#a5440038,transparent),radial-gradient(ellipse_270px_230px_at_103%_97%,#ae470050,transparent)] px-[5%] pt-[50px] pb-[68px] text-[#f5f5f5] max-sm:px-5 max-sm:pt-[30px] max-sm:pb-[45px] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[#ff7900]"
  >
    <div class="mx-auto max-w-[1200px]">
      <ProjectsIntro />

      <section class="grid auto-rows-fr gap-[22px] md:grid-cols-2" aria-label="Projects">
        <ProjectCard v-for="project in projects" :key="project.slug" :project="project" />
        <ProjectCard :project="invitation" />
      </section>
    </div>
  </div>
</template>
