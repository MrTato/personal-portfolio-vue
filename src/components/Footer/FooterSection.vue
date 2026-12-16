<template>
  <div class="grid w-full max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.25fr]">
    <!-- Bio -->
    <div class="md:col-span-1">
      <h2 class="text-2xl font-bold text-orange-500">Bayardo López</h2>
      <p class="mt-2 text-sm italic">Independent Software Developer</p>
      <p class="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">
        Helping businesses build an effective online presence through web development and practical
        digital solutions.
      </p>
    </div>

    <!-- Navigation -->
    <nav aria-label="Footer navigation" class="md:col-span-1">
      <h3 class="mb-2 text-lg font-semibold text-white">Navigation</h3>
      <ul class="space-y-1">
        <li><RouterLink to="/blog" class="transition hover:text-orange-400">Blog</RouterLink></li>
        <li>
          <RouterLink to="/projects" class="transition hover:text-orange-400">Projects</RouterLink>
        </li>
        <li>
          <RouterLink to="/experience" class="transition hover:text-orange-400"
            >Experience</RouterLink
          >
        </li>
        <li>
          <RouterLink to="/quote" class="transition hover:text-orange-400">Get a Quote</RouterLink>
        </li>
        <li><RouterLink to="/about" class="transition hover:text-orange-400">About</RouterLink></li>
        <!-- <li>
          <RouterLink to="/services" class="transition hover:text-orange-400">Services</RouterLink>
        </li> -->
      </ul>
    </nav>

    <!-- Social Links -->
    <div class="md:col-span-1">
      <h3 class="mb-2 text-lg font-semibold text-white">Find Me</h3>
      <div class="flex space-x-5 text-3xl" aria-label="Social media links">
        <a
          href="https://github.com/MrTato"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          class="transition-transform duration-300 hover:scale-120 hover:text-[#333]"
        >
          <font-awesome-icon :icon="['fab', 'github']" />
        </a>
        <a
          href="https://www.linkedin.com/in/bayardo-lopez"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          class="transition-transform duration-300 hover:scale-120 hover:text-[#0077B5]"
        >
          <font-awesome-icon :icon="['fab', 'linkedin']" />
        </a>
        <a
          href="mailto:developer@bayardolopez.com"
          aria-label="Email"
          class="transition-transform duration-300 hover:scale-120 hover:text-red-500"
        >
          <font-awesome-icon :icon="['fas', 'envelope']" />
        </a>
      </div>
    </div>

    <!-- Contact CTA -->
    <div class="md:col-span-1">
      <h3 class="mb-2 text-xl font-bold text-white">Let’s work together</h3>
      <RoundedLink to="/quote" class="mt-2 inline-block px-4 py-2" variant="outline">
        Get in Touch
      </RoundedLink>
    </div>

    <div class="col-span-full border-t border-gray-700 pt-6 text-center">
      <p class="text-sm text-gray-500">
        © {{ getCurrentYear }} Bayardo López. All rights reserved.
      </p>
    </div>
  </div>
</template>

<script>
import RoundedLink from '@/components/Common/RoundedLink.vue'

export default {
  components: { RoundedLink },
  name: 'FooterSection',
  computed: {
    getCurrentYear() {
      return new Date().getFullYear()
    },
  },
}
</script>
