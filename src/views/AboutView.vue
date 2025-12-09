<script setup>
import AboutHeroSection from '@/components/about/AboutHeroSection.vue'
import AboutMissionVisionSection from '@/components/about/AboutMissionVisionSection.vue'
import AboutStorySection from '@/components/about/AboutStorySection.vue'
import AboutTeamSection from '@/components/about/AboutTeamSection.vue'
import AboutValuesSection from '@/components/about/AboutValuesSection.vue'
import AboutContactSection from '@/components/about/AboutContactSection.vue'
</script>

<template>
  <main class="bg-[#f5f7fb] min-h-screen">
    <section class="max-w-6xl mx-auto px-4 lg:px-6 py-10 space-y-10">
      <AboutHeroSection />
      <AboutMissionVisionSection />
      <AboutStorySection />
      <AboutTeamSection />
      <AboutValuesSection />
      <!-- MAP & ALAMAT ADA DI SINI -->
      <AboutContactSection />
    </section>
  </main>
</template>
