<script setup>
const props = defineProps({
  products: {
    type: Array,
    required: true,
  },
})

const formatPrice = (val) => val.toLocaleString('id-ID')
</script>

<template>
  <section class="space-y-4">
    <div class="flex items-center justify-between gap-3">
      <div>
        <h2 class="text-lg font-semibold text-slate-900">Produk Promo</h2>
        <p class="text-xs text-slate-500">Pilihan produk dengan harga spesial untuk Anda.</p>
      </div>
      <button class="text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
        Lihat semua produk
        <span>›</span>
      </button>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <article
        v-for="product in props.products"
        :key="product.id"
        class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col"
      >
        <div class="px-4 pt-3 pb-2 flex items-center justify-between text-[11px]">
          <span
            class="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 font-semibold uppercase tracking-wide"
          >
            Promo
          </span>
          <span class="text-slate-400">
            {{ product.badge }}
          </span>
        </div>

        <div class="px-4">
          <div class="w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100">
            <img :src="product.image" :alt="product.name" class="w-full h-full object-cover" />
          </div>
        </div>

        <div class="p-4 flex-1 flex flex-col gap-3">
          <div>
            <h3 class="text-sm font-semibold text-slate-900">
              {{ product.name }}
            </h3>
            <p class="text-[11px] text-slate-500">
              {{ product.variant }}
            </p>
          </div>

          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <p class="text-base font-semibold text-slate-900">
                Rp {{ formatPrice(product.priceAfter) }}
              </p>
              <p class="text-[11px] text-slate-400 line-through">
                Rp {{ formatPrice(product.priceBefore) }}
              </p>
            </div>
            <p class="text-[11px] text-emerald-600 font-medium">
              Hemat Rp {{ formatPrice(product.priceBefore - product.priceAfter) }}
            </p>
          </div>

          <button
            class="mt-auto w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2"
          >
            Tambah ke Keranjang
          </button>
        </div>
      </article>
    </div>
  </section>
</template>
