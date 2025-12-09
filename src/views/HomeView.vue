<script setup>
import HeroSection from '@/components/beranda/HeroSection.vue'
import CategorySection from '@/components/beranda/CategorySection.vue'
import ProductSection from '@/components/beranda/ProductSection.vue'
import FeatureSection from '@/components/beranda/FeatureSection.vue'
</script>

<template>
  <main class="bg-gradient-to-b from-[#F5FAFF] via-white to-[#FFF9EC] min-h-screen pb-16">
    <!-- ⬇ Semua konten dibungkus container -->
    <div class="max-w-screen-xl mx-auto px-4 lg:px-6">
      <HeroSection />

      <!-- biar jaraknya enak, mt sudah di dalam masing-masing section -->
      <CategorySection />
      <ProductSection />
      <FeatureSection />
    </div>
  </main>
</template>
