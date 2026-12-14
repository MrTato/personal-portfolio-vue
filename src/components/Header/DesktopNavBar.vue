<template>
  <nav
    class="hidden flex-row items-center justify-center text-base text-orange-500 md:flex md:gap-1"
    aria-label="Main navigation"
    role="navigation"
  >
    <HeaderLink to="/blog">Blog</HeaderLink>
    <span aria-hidden="true" class="text-gray-500">|</span>
    <HeaderLink to="/projects">Projects</HeaderLink>
    <span aria-hidden="true" class="text-gray-500">|</span>
    <HeaderLink to="/experience">Experience</HeaderLink>
    <span aria-hidden="true" class="text-gray-500">|</span>
    <HeaderLink to="/contact">Contact</HeaderLink>
    <span aria-hidden="true" class="text-gray-500">|</span>
    <HeaderLink to="/about">About</HeaderLink>
    <!-- <HeaderLink to="/services">Services</HeaderLink> -->
  </nav>
</template>

<script>
import HeaderLink from '@/components/Header/HeaderLink.vue'

export default {
  components: {
    HeaderLink,
  },
}
</script>
