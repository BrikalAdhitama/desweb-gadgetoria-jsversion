<script setup>
import { RouterLink } from 'vue-router'

// ICONS
import searchIcon from '@/assets/search.svg'
import userIcon from '@/assets/user.svg'
import cartIcon from '@/assets/shopping-cart.svg'
</script>

<template>
  <header class="w-full border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-40">
    <nav
      class="max-w-screen-xl mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-6"
    >
      <!-- LEFT: LOGO -->
      <RouterLink to="/" class="flex items-center gap-2 shrink-0">
        <div
          class="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-semibold text-lg tracking-wide"
          style="font-family: 'Audiowide', system-ui, sans-serif"
        >
          G
        </div>
        <span class="text-sm font-semibold text-slate-900 leading-none">
          GADGETORIA
        </span>
      </RouterLink>

      <!-- CENTER: NAV LINKS -->
      <div class="hidden md:flex items-center gap-6 text-sm">
        <RouterLink to="/" v-slot="{ isActive }" class="hover:text-blue-600 transition">
          <span :class="isActive ? 'text-blue-600 font-medium' : 'text-slate-600'">
            Beranda
          </span>
        </RouterLink>

        <RouterLink to="/kategori" v-slot="{ isActive }" class="hover:text-blue-600 transition">
          <span :class="isActive ? 'text-blue-600 font-medium' : 'text-slate-600'">
            Kategori
          </span>
        </RouterLink>

        <RouterLink to="/produk" v-slot="{ isActive }" class="hover:text-blue-600 transition">
          <span :class="isActive ? 'text-blue-600 font-medium' : 'text-slate-600'">
            Produk
          </span>
        </RouterLink>

        <RouterLink to="/promo" v-slot="{ isActive }" class="hover:text-blue-600 transition">
          <span :class="isActive ? 'text-blue-600 font-medium' : 'text-slate-600'">
            Promo
          </span>
        </RouterLink>

        <!-- MENU PELACAKAN -->
        <RouterLink to="/pelacakan" v-slot="{ isActive }" class="hover:text-blue-600 transition">
          <span :class="isActive ? 'text-blue-600 font-medium' : 'text-slate-600'">
            Pelacakan
          </span>
        </RouterLink>

        <RouterLink to="/tentang" v-slot="{ isActive }" class="hover:text-blue-600 transition">
          <span :class="isActive ? 'text-blue-600 font-medium' : 'text-slate-600'">
            Tentang
          </span>
        </RouterLink>
      </div>

      <!-- RIGHT: SEARCH + ICONS -->
      <div class="flex items-center gap-3 flex-1 md:flex-none">
        <div
          class="hidden sm:flex items-center bg-slate-50 border border-slate-200 rounded-full px-3 py-1.5 flex-1"
        >
          <img :src="searchIcon" alt="Search" class="w-4 h-4 mr-2 opacity-60" />
          <input
            type="text"
            placeholder="Cari produk..."
            class="bg-transparent outline-none text-xs text-slate-700 w-full"
          />
        </div>

        <!-- ICON USER -> HALAMAN PROFIL -->
        <RouterLink
          to="/profil"
          class="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50"
        >
          <img :src="userIcon" alt="User" class="w-4 h-4" />
        </RouterLink>

        <RouterLink
          to="/keranjang"
          class="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50"
        >
          <img :src="cartIcon" alt="Cart" class="w-4 h-4" />
        </RouterLink>
      </div>
    </nav>
  </header>
</template>
