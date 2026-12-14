<template>
  <nav
    class="hidden flex-row items-center justify-center text-base text-orange-500 md:flex md:gap-1"
    aria-label="Main navigation"
    role="navigation"
  >
    <HeaderLink to="/blog">Blog</HeaderLink>
    <HeaderLink to="/projects">Projects</HeaderLink>
    <HeaderLink to="/experience">Experience</HeaderLink>
    <HeaderLink to="/contact">Contact</HeaderLink>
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
