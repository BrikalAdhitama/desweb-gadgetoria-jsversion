<script setup>
import ProductCard from '@/components/global/ProductCard.vue'

const props = defineProps({
  category: {
    type: Object,
    required: true,
  },
  products: {
    type: Array,
    required: true,
  },
})

const formatPrice = (val) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(val)
</script>

<template>
  <section
    class="bg-white rounded-2xl border border-slate-200 px-4 md:px-6 py-4 shadow-sm"
  >
    <!-- HEADER KATEGORI -->
    <div class="flex items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <!-- ICON KATEGORI (IMG) -->
        <div
          class="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center"
        >
          <img
            :src="category.icon"
            alt="icon kategori"
            class="w-6 h-6 object-contain"
          />
        </div>

        <div>
          <div class="flex items-center gap-2">
            <h2 class="text-sm md:text-base font-semibold text-slate-900">
              {{ category.name }}
            </h2>
            <span class="text-[11px] md:text-xs text-slate-400">
              {{ category.productCount }}
            </span>
          </div>
          <p class="text-xs md:text-sm text-slate-500 mt-0.5">
            {{ category.description }}
          </p>
        </div>
      </div>

      <!-- BUTTON LIHAT SEMUA -->
      <button
        type="button"
        class="hidden sm:inline-flex items-center gap-1 px-4 py-1.5 rounded-full border border-slate-200 text-xs md:text-sm text-slate-700 hover:bg-blue-50 hover:border-blue-400 hover:text-blue-700 transition"
      >
        Lihat Semua
        <span class="-mr-1 text-xs">→</span>
      </button>
    </div>

    <!-- GRID PRODUK PREVIEW -->
    <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
      <ProductCard
        v-for="p in products"
        :key="p.id"
        :title="p.name"
        :price="formatPrice(p.price)"
        :rating="p.rating"
        :image="p.image"
        :category="category.name"
      />
    </div>
  </section>
</template>