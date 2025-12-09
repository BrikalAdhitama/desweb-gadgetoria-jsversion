import addCartIcon from '@/assets/cart-plus.svg'

<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    required: false,
    default: 4.8,
  },
  image: {
    type: String,
    required: false,
    default: null,
  },
})
</script>

<template>
  <article
    class="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col"
  >
    <!-- BAGIAN GAMBAR -->
    <div class="px-4 pt-4">
      <div class="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100">
        <!-- slot image (kalau dikasih) akan dipakai -->
        <slot name="image">
          <!-- fallback: pakai props.image kalau slot nggak ada -->
          <img
            v-if="props.image"
            :src="props.image"
            :alt="props.title"
            class="w-full h-full object-cover"
            loading="lazy"
          />
          <!-- kalau image juga kosong, kasih placeholder polos -->
          <div v-else class="w-full h-full bg-slate-100" />
        </slot>
      </div>
    </div>

    <!-- INFO PRODUK -->
    <div class="p-4 flex-1 flex flex-col gap-2">
      <p class="text-[11px] font-semibold tracking-wide uppercase text-blue-600">
        {{ props.category }}
      </p>

      <h3 class="text-sm font-semibold text-slate-900 line-clamp-2">
        {{ props.title }}
      </h3>

      <div class="flex items-center gap-1 text-[11px] text-slate-500">
        ⭐ <span>{{ props.rating ?? 4.8 }}</span> / <span>5.0</span>
      </div>

      <p class="mt-1 text-base font-semibold text-blue-700">
        Rp {{ props.price }}
      </p>

      <button
      class="mt-3 w-full h-10 rounded-full bg-blue-600 text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-blue-700"
    >
      <img src="@/assets/shopping-cart.svg" alt="Tambah ke keranjang" class="w-4 h-4" />
       Tambah ke Keranjang
      </button>
    </div>
  </article>
</template>
