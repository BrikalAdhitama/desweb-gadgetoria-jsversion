<script setup>
import { RouterLink } from "vue-router";

// Import SVG assets
import laptopIcon from "@/assets/laptop.svg";
import smartphoneIcon from "@/assets/smartphone.svg";
import gamepadIcon from "@/assets/gamepad.svg";
import cameraIcon from "@/assets/camera.svg";
import smartwatchIcon from "@/assets/smartwatch.svg";
import headphoneIcon from "@/assets/headphone.svg";

const categories = [
  { name: "Laptop", icon: laptopIcon },
  { name: "Smartphone", icon: smartphoneIcon },
  { name: "Gaming", icon: gamepadIcon },
  { name: "Kamera", icon: cameraIcon },
  { name: "Smartwatch", icon: smartwatchIcon },
  { name: "Audio", icon: headphoneIcon },
];
</script>

<template>
  <section class="mt-20">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-xl font-semibold text-slate-900">Kategori Populer</h2>
      <RouterLink to="/kategori" class="text-blue-600 text-sm hover:underline">
        Lihat Semua
      </RouterLink>
    </div>

    <div class="grid grid-cols-3 md:grid-cols-6 gap-4">
      <div
        v-for="c in categories"
        :key="c.name"
        class="bg-white border border-slate-200 rounded-2xl p-4 text-center hover:shadow-md transition cursor-pointer"
      >
        <div
          class="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mx-auto mb-3"
        >
          <img :src="c.icon" :alt="c.name" class="w-7 h-7" />
        </div>
        <div class="text-sm font-medium text-slate-900">{{ c.name }}</div>
      </div>
    </div>
  </section>
</template>