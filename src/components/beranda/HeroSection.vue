<script setup>
import { useRouter } from "vue-router";

// gambar kategori
import laptopImg from "@/assets/dellxps15.jpg";
import smartphoneImg from "@/assets/samsungs24ultra.jpg";
import gamingImg from "@/assets/playstation5.jpg";
import cameraImg from "@/assets/canoneosr6markii.jpg";

const router = useRouter();

const heroCards = [
  {
    name: "Laptop",
    image: laptopImg,
    color: "from-[#2F80FF] to-[#2563EB]",
  },
  {
    name: "Smartphone",
    image: smartphoneImg,
    color: "from-[#F2994A] to-[#F59E0B]",
  },
  {
    name: "Gaming",
    image: gamingImg,
    color: "from-[#F2C94C] to-[#F59E0B]",
    textColor: "text-slate-900",
  },
  {
    name: "Kamera",
    image: cameraImg,
    color: "from-[#2F80FF] to-[#2563EB]",
  },
];

const goToProduk = () => router.push("/produk");
const goToPromo = () => router.push("/promo");
</script>

<template>
  <section class="pt-16 grid gap-12 xl:grid-cols-[1.2fr_1fr] items-center">
    <!-- LEFT CONTENT -->
    <div class="space-y-6">
      <div
        class="inline-flex items-center gap-2 bg-slate-100 text-xs text-slate-700 rounded-full px-4 py-1"
      >
        <span class="w-2 h-2 bg-blue-600 rounded-full"></span>
        <span>Selamat Datang di GADGETORIA</span>
      </div>

      <h1 class="text-[42px] leading-tight font-semibold text-slate-900">
        Destinasi Utama untuk
        <span class="text-blue-600">Inovasi Teknologi</span>
      </h1>

      <p class="text-slate-600 text-[15px] leading-relaxed max-w-[540px]">
        Selamat datang di Gadgetoria, destinasi utama Anda untuk segala inovasi
        teknologi modern. Jelajahi koleksi gadget terbaik mulai dari laptop,
        smartphone, hingga perlengkapan gaming.
      </p>

      <div class="flex flex-wrap gap-4">
        <button
          type="button"
          class="px-6 py-2.5 rounded-full bg-blue-600 text-white text-sm font-medium shadow hover:bg-blue-700"
          @click="goToProduk"
        >
          Jelajahi Produk
        </button>
        <button
          type="button"
          class="px-6 py-2.5 rounded-full border border-slate-300 text-sm text-blue-600 hover:bg-slate-50"
          @click="goToPromo"
        >
          Lihat Promo
        </button>
      </div>
    </div>

    <!-- RIGHT CATEGORY CARDS -->
    <div class="grid grid-cols-2 gap-4">
      <div
        v-for="card in heroCards"
        :key="card.name"
        class="rounded-2xl bg-gradient-to-br h-[150px] lg:h-[180px] flex items-center justify-center shadow"
        :class="card.color"
      >
        <div class="flex flex-col items-center">
          <div
            class="w-20 h-16 mb-3 rounded-xl bg-white/10 overflow-hidden flex items-center justify-center"
          >
            <img
              :src="card.image"
              :alt="card.name"
              class="w-full h-full object-cover"
            />
          </div>
          <div
            class="text-sm font-medium"
            :class="card.textColor ?? 'text-white'"
          >
            {{ card.name }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
