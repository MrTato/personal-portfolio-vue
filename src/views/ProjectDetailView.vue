<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { getProjectBySlug } from '@/data/projects'
import NotFoundView from '@/views/NotFoundView.vue'
import RoundedAnchor from '@/components/Common/RoundedAnchor.vue'
import TechnologyBadge from '@/components/Common/TechnologyBadge.vue'
import CtaBanner from '@/components/Common/CtaBanner.vue'
import SectionHeading from '@/components/Common/SectionHeading.vue'

const props = defineProps({ slug: { type: String, required: true } })
const project = computed(() => getProjectBySlug(props.slug))
const study = computed(() => project.value?.caseStudy)
</script>

<template>
  <div v-if="project && study" class="mx-auto w-full max-w-4xl text-gray-300">
    <article class="px-6 pt-10 pb-16 sm:pt-14">
      <header class="mb-12">
        <RouterLink
          to="/projects"
          class="text-sm text-orange-400 underline-offset-4 hover:underline"
        >
          Back to projects
        </RouterLink>
        <p class="mt-8 text-sm font-semibold tracking-wide text-orange-400 uppercase">
          {{
            project.independent ? 'Independent project · Case study' : 'Client project · Case study'
          }}
        </p>
        <h1 class="mt-3 text-4xl leading-tight font-extrabold text-white sm:text-5xl">
          {{ project.name }}
        </h1>
        <p v-if="project.headline" class="mt-4 text-xl leading-relaxed text-white">
          {{ project.headline }}
        </p>
        <RoundedAnchor
          :href="project.url"
          variant="outline"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Visit ${project.name} live website (opens in a new tab)`"
          class="mt-6 inline-flex min-h-11 items-center px-5 py-2 text-sm font-semibold"
          >Visit Live Website</RoundedAnchor
        >
      </header>

      <div class="space-y-12">
        <section aria-labelledby="project-overview">
          <SectionHeading variant="content" class="mb-4" id="project-overview">
            {{ project.independent ? 'Project overview' : 'Client overview' }}
          </SectionHeading>
          <p class="leading-[1.8]">{{ study.overview }}</p>
          <dl
            v-if="project.industry || project.location || project.projectType"
            class="mt-5 grid gap-4 rounded-xl bg-[#181818] p-5 sm:grid-cols-3"
          >
            <div v-if="project.industry">
              <dt class="text-sm text-gray-400">Industry</dt>
              <dd class="mt-1 text-sm text-white">{{ project.industry }}</dd>
            </div>
            <div v-if="project.location">
              <dt class="text-sm text-gray-400">Location</dt>
              <dd class="mt-1 text-sm text-white">{{ project.location }}</dd>
            </div>
            <div v-if="project.projectType">
              <dt class="text-sm text-gray-400">Project type</dt>
              <dd class="mt-1 text-sm text-white">{{ project.projectType }}</dd>
            </div>
          </dl>
        </section>
        <section aria-labelledby="project-challenge">
          <SectionHeading variant="content" class="mb-4" id="project-challenge"
            >The challenge</SectionHeading
          >
          <p class="leading-[1.8]">{{ study.challenge }}</p>
        </section>
        <section aria-labelledby="project-solution">
          <SectionHeading variant="content" class="mb-4" id="project-solution"
            >The solution</SectionHeading
          >
          <p class="leading-[1.8]">{{ study.solution }}</p>
        </section>
        <section aria-labelledby="project-features">
          <SectionHeading variant="content" class="mb-4" id="project-features"
            >Key features</SectionHeading
          >
          <ul class="list-disc space-y-2 pl-5 leading-relaxed marker:text-orange-400">
            <li v-for="feature in project.keyFeatures" :key="feature">{{ feature }}</li>
          </ul>
        </section>
        <section aria-labelledby="project-screenshots">
          <SectionHeading variant="content" class="mb-4" id="project-screenshots"
            >Screenshots</SectionHeading
          >
          <div class="space-y-8">
            <figure v-for="screenshot in study.screenshots" :key="screenshot.src">
              <a
                :href="screenshot.src"
                target="_blank"
                rel="noopener noreferrer"
                class="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
                :aria-label="`Open ${project.name} screenshot at full size (opens in a new tab)`"
              >
                <img
                  :src="screenshot.src"
                  :alt="screenshot.alt"
                  loading="lazy"
                  decoding="async"
                  class="h-auto w-full rounded-xl border border-white/10"
                />
              </a>
              <figcaption class="mt-3 text-sm leading-relaxed text-gray-400">
                {{ screenshot.caption }}
              </figcaption>
            </figure>
          </div>
        </section>
        <section aria-labelledby="project-responsibilities">
          <SectionHeading variant="content" class="mb-4" id="project-responsibilities"
            >My responsibilities</SectionHeading
          >
          <ul class="list-disc space-y-2 pl-5 leading-relaxed marker:text-orange-400">
            <li v-for="responsibility in study.responsibilities" :key="responsibility">
              {{ responsibility }}
            </li>
          </ul>
        </section>
        <section aria-labelledby="project-outcome">
          <SectionHeading variant="content" class="mb-4" id="project-outcome"
            >Outcome</SectionHeading
          >
          <p class="leading-[1.8]">{{ study.outcome }}</p>
        </section>
        <section aria-labelledby="project-technologies">
          <SectionHeading variant="content" class="mb-4" id="project-technologies"
            >Technologies</SectionHeading
          >
          <ul class="flex flex-wrap gap-2">
            <li v-for="technology in project.technologies" :key="technology">
              <TechnologyBadge>{{ technology }}</TechnologyBadge>
            </li>
          </ul>
        </section>
      </div>
    </article>
    <CtaBanner
      :title="study.ctaTitle"
      :description="study.ctaDescription"
      button-label="Get a Free Quote"
    />
  </div>
  <NotFoundView v-else />
</template>
