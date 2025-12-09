<script setup>
import { RouterView } from 'vue-router'
import Navbar from '@/components/global/Navbar.vue'
import FooterSection from '@/components/global/FooterSection.vue'
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-[#F5FAFF] via-white to-[#FFF9EC] flex flex-col">
    <Navbar />
    <RouterView class="flex-1" />
    <FooterSection />
  </div>
</template>
