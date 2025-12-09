<script setup>
const props = defineProps({
  countdown: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <section
    class="w-full rounded-3xl bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 text-white p-6 lg:p-8 flex flex-col lg:flex-row gap-6 items-center justify-between shadow-md"
  >
    <div class="space-y-2">
      <p
        class="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide bg-white/15 rounded-full px-3 py-1"
      >
        <span>🔥</span> Promo Spesial
      </p>
      <h1 class="text-2xl lg:text-3xl font-semibold">
        Diskon besar-besaran untuk produk teknologi pilihan
      </h1>
      <p class="text-sm text-blue-100 max-w-xl">
        Dapatkan hingga <span class="font-semibold">50% off</span> untuk produk terbaik minggu ini.
        Promo terbatas, jangan sampai kehabisan!
      </p>
    </div>

    <div class="flex flex-col items-center gap-3">
      <div class="flex flex-col items-center">
        <span class="text-[10px] uppercase text-blue-100 mb-1">Berakhir dalam</span>
        <div
          class="flex items-center gap-1 text-sm font-semibold bg-white/10 backdrop-blur rounded-full px-3 py-1"
        >
          ⏰ {{ props.countdown }}
        </div>
      </div>
      <p class="text-[11px] text-blue-100">
        Stok sangat terbatas. Berlaku untuk produk bertanda
        <span class="font-semibold">Flash Sale</span>.
      </p>
    </div>
  </section>
</template>