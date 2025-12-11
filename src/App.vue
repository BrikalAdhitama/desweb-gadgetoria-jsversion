<script setup>
import { computed } from 'vue'
import { useRoute, RouterView } from 'vue-router'
import Navbar from '@/components/global/Navbar.vue'
import FooterSection from '@/components/global/FooterSection.vue'

const route = useRoute()

const showShell = computed(() => {
  return !(route?.meta && route.meta.layout === 'blank')
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-[#F5FAFF] via-white to-[#FFF9EC] flex flex-col">

    <Navbar v-if="showShell" />


    <main class="flex-1">
      <RouterView v-slot="{ Component }">
        <component :is="Component" />
      </RouterView>
    </main>


    <FooterSection v-if="showShell" />
  </div>
</template>

<style>

</style>
