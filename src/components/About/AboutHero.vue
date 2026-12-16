<script setup>
import RoundedLink from '@/components/Common/RoundedLink.vue'
</script>

<template>
  <section
    class="flex flex-col-reverse items-center justify-between gap-10 px-6 py-12 text-white md:flex-row md:gap-16 md:px-16 lg:px-32"
  >
    <!-- Text Section -->
    <div class="flex-1 text-center md:text-left">
      <p class="mb-2 text-sm tracking-wide text-orange-400 uppercase">About Me</p>
      <h1 class="mb-4 text-3xl leading-tight font-bold text-white md:text-5xl">Hi, I'm Bayardo.</h1>
      <div class="mb-6 max-w-xl space-y-4 leading-relaxed text-gray-300">
        <p>
          I'm an independent software developer based in Nicaragua, working with businesses around
          the world.
        </p>
        <p>
          With six years of professional experience in web development and data engineering, I enjoy
          helping businesses bridge the gap between technology and their everyday needs.
        </p>
        <p>
          My goal isn't simply to build a website that looks good. It's to understand your business
          and create something that genuinely works for you.
        </p>
      </div>
      <RoundedLink to="/quote" class="inline-block px-6 py-3 text-sm font-semibold">
        Get a Free Quote
      </RoundedLink>
    </div>

    <!-- Image Section -->
    <div class="flex flex-1 justify-center">
      <img
        src="/agile.webp"
        alt="Developer at work"
        class="w-full max-w-sm rounded-lg object-cover shadow-lg"
      />
    </div>
  </section>
</template>
