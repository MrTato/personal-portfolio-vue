<template>
  <section class="fixed inset-0 z-40 h-full w-full bg-transparent">
    <div
      class="fixed top-0 right-0 z-50 flex h-screen w-2/3 flex-col space-y-4 bg-orange-500 pt-8 text-2xl text-white"
    >
      <HeaderLink to="/blog" @click="navigate">Blog</HeaderLink>
      <HeaderLink to="/projects" @click="navigate">Projects</HeaderLink>
      <HeaderLink to="/experience" @click="navigate">Experience</HeaderLink>
      <HeaderLink to="/contact" @click="navigate">Contact</HeaderLink>
      <HeaderLink to="/about" @click="navigate">About</HeaderLink>
      <!-- <HeaderLink to="/services" @click="navigate">Services</HeaderLink> -->
    </div>
  </section>
</template>

<script>
import HeaderLink from '@/components/Header/HeaderLink.vue'

export default {
  components: {
    HeaderLink,
  },
  methods: {
    navigate() {
      this.$emit('navigation')
    },
  },
}
</script>
