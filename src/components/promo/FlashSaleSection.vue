<script setup>
const props = defineProps({
  items: {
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
        <h2 class="text-lg font-semibold text-slate-900">Flash Sale</h2>
        <p class="text-xs text-slate-500">Potongan harga kilat untuk waktu terbatas.</p>
      </div>
      <button class="text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
        Lihat semua
        <span>›</span>
      </button>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <article
        v-for="item in props.items"
        :key="item.id"
        class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col"
      >
        <div class="flex items-center justify-between px-4 pt-3 pb-2 text-[11px]">
          <span
            class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-50 text-red-600 font-semibold uppercase tracking-wide"
          >
            ⚡ Flash
          </span>
          <span
            class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-600"
          >
            Diskon {{ item.discount }}%
          </span>
        </div>

        <div class="px-4">
          <div class="w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100">
            <img :src="item.image" :alt="item.name" class="w-full h-full object-cover" />
          </div>
        </div>

        <div class="p-4 flex-1 flex flex-col gap-3">
          <div>
            <h3 class="text-sm font-semibold text-slate-900">
              {{ item.name }}
            </h3>
            <p class="text-[11px] text-slate-500">
              {{ item.variant }}
            </p>
          </div>

          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <p class="text-base font-semibold text-red-500">
                Rp {{ formatPrice(item.priceAfter) }}
              </p>
              <p class="text-[11px] text-slate-400 line-through">
                Rp {{ formatPrice(item.priceBefore) }}
              </p>
            </div>
            <p class="text-[11px] text-emerald-600 font-medium">
              Hemat Rp {{ formatPrice(item.priceBefore - item.priceAfter) }}
            </p>
          </div>

          <div class="space-y-1">
            <div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                class="h-full rounded-full bg-red-400"
                :style="{ width: item.stockPercent + '%' }"
              />
            </div>
            <p class="text-[11px] text-slate-500 flex justify-between">
              <span>Sisa {{ item.stockLeft }} unit</span>
              <span>{{ item.sold }} terjual</span>
            </p>
          </div>

          <button
            class="mt-1 w-full rounded-xl bg-red-500 hover:bg-red-600 text-white text-xs font-semibold py-2 flex items-center justify-center gap-1"
          >
            Beli Sekarang
          </button>
        </div>
      </article>
    </div>
  </section>
</template>
