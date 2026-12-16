<script setup>
import { RouterView } from 'vue-router'
import DesktopNavBar from '@/components/Header/DesktopNavBar.vue'
import MobileNavSideBar from '@/components/Header/MobileNavSideBar.vue'
import SiteLogo from '@/components/Header/SiteLogo.vue'
import FooterSection from './components/Footer/FooterSection.vue'
</script>

<template>
  <header class="w-full md:bg-[#181818]">
    <div
      class="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 md:min-h-15 md:gap-8 md:px-8 md:py-2.5"
    >
      <SiteLogo />
      <!-- The mobile nav side bar controls opening and closing the menu -->
      <MobileNavSideBar />
      <!-- The desktop nav bar is only visible starting on tablet devices -->
      <DesktopNavBar />
    </div>
  </header>
  <main class="flex justify-center">
    <RouterView />
  </main>
  <footer class="flex justify-center bg-[#181818] px-6 py-10 text-gray-300">
    <FooterSection />
  </footer>
</template>
