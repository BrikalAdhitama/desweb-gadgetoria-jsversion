<script setup>
import { RouterLink } from "vue-router";

import instagramIcon from "@/assets/instagram.svg";
import facebookIcon from "@/assets/facebook.svg";
import twitterIcon from "@/assets/twitter.svg";
import youtubeIcon from "@/assets/youtube.svg";
</script>

<template>
  <footer class="bg-[#020617] text-slate-200 mt-20">
    <div class="max-w-screen-xl mx-auto px-4 lg:px-6 py-12">
      <div class="grid md:grid-cols-4 gap-10">

        <!-- LOGO TEXT -->
        <div class="space-y-3">
          <div class="flex items-center gap-3">
            <div
              class="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-[Audiowide] text-lg"
            >
              G
            </div>
            <h3 class="text-lg font-semibold">GADGETORIA</h3>
          </div>

          <p class="text-sm text-slate-400">
            Destinasi utama untuk segala inovasi teknologi dengan produk original berkualitas.
          </p>
        </div>

        <!-- Link Cepat -->
        <div>
          <h4 class="text-sm font-semibold mb-3">Tautan Cepat</h4>
          <ul class="space-y-2 text-sm">
            <li><RouterLink to="/tentang" class="hover:text-white">Tentang Kami</RouterLink></li>
            <li><RouterLink to="/kategori" class="hover:text-white">Kategori Produk</RouterLink></li>
            <li><RouterLink to="/promo" class="hover:text-white">Promo & Diskon</RouterLink></li>
            <li><RouterLink to="/" class="hover:text-white">Cara Berbelanja</RouterLink></li>
          </ul>
        </div>

        <!-- Layanan -->
        <div>
          <h4 class="text-sm font-semibold mb-3">Layanan Pelanggan</h4>
          <ul class="space-y-2 text-sm">
            <li>Pusat Bantuan</li>
            <li>Lacak Pesanan</li>
            <li>Retur & Pengembalian</li>
            <li>Garansi Produk</li>
          </ul>
        </div>

        <!-- Sosial Media -->
        <div>
          <h4 class="text-sm font-semibold mb-3">Ikuti Kami</h4>
          <div class="flex gap-3 text-slate-200">
            <button class="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700">
              <img :src="instagramIcon" class="w-4 h-4" />
            </button>
            <button class="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700">
              <img :src="facebookIcon" class="w-4 h-4" />
            </button>
            <button class="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700">
              <img :src="twitterIcon" class="w-4 h-4" />
            </button>
            <button class="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700">
              <img :src="youtubeIcon" class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div class="border-t border-slate-700 mt-10 pt-5 text-center text-xs text-slate-500">
        © 2025 Gadgetoria. All rights reserved.
      </div>
    </div>
  </footer>
</template>
