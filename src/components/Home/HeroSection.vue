<template>
  <section class="hero relative isolate overflow-hidden rounded-b-2xl bg-[#0D0D0D] text-white">
    <div
      class="relative mx-auto grid max-w-6xl items-center lg:min-h-[680px] lg:grid-cols-[1.15fr_1fr]"
    >
      <div
        class="relative z-10 px-6 pt-14 pb-8 text-center sm:px-10 lg:py-20 lg:pr-0 lg:pl-14 lg:text-left"
      >
        <h1
          class="max-w-3xl text-4xl leading-tight font-extrabold text-orange-500 sm:text-5xl lg:text-6xl"
        >
          {{ headline }}
        </h1>
        <p
          class="mx-auto mt-8 max-w-2xl text-center text-base leading-relaxed text-gray-300 sm:text-lg lg:max-w-xl"
        >
          {{ description }}
        </p>
        <div
          class="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <RouterLink
            to="/contact"
            class="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-orange-500 px-7 py-3 font-semibold text-black transition hover:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 sm:w-auto"
          >
            Get a Free Quote
          </RouterLink>
          <RouterLink
            to="/projects"
            class="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-orange-500 px-7 py-3 font-semibold text-orange-400 transition hover:bg-orange-500/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 sm:w-auto"
          >
            View My Work
          </RouterLink>
        </div>
      </div>
      <div class="hero-portrait relative mx-auto w-full max-w-md self-end lg:max-w-none">
        <img
          :src="profileImage"
          alt="Bayardo López"
          width="768"
          height="1024"
          fetchpriority="high"
          class="block aspect-[3/4] w-full bg-[rgb(13,13,13)] object-cover"
        />
      </div>
    </div>
  </section>
</template>

<script>
import { RouterLink } from 'vue-router'

export default {
  components: { RouterLink },
  props: {
    profileImage: {
      type: String,
      default: '/profile-natural-transparent.webp',
    },
    headline: {
      type: String,
      default: 'Building websites that work for your business.',
    },
    description: {
      type: String,
      default:
        'I’m Bayardo López, an independent software developer with six years of professional experience. I help businesses establish their online presence, connect with customers, and solve real-world challenges through technology.',
    },
  },
}
</script>

<style scoped>
.hero {
  background-image: radial-gradient(
    ellipse 45% 40% at 60% 50%,
    rgb(124 45 18 / 10%),
    transparent 100%
  );
}

.hero-portrait {
  mask-image:
    linear-gradient(to right, transparent, #000 20%, #000 72%, transparent 98%),
    linear-gradient(to bottom, #000 50%, rgb(0 0 0 / 60%) 72%, transparent 96%);
  mask-composite: intersect;
}

@media (min-width: 1024px) {
  .hero-portrait {
    mask-image:
      linear-gradient(to right, transparent, #000 25%, #000 70%, transparent 98%),
      linear-gradient(to bottom, #000 50%, rgb(0 0 0 / 60%) 72%, transparent 96%);
  }
}
</style>
