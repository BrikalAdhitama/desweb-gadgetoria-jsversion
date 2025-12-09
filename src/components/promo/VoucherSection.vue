<script setup>
const props = defineProps({
  vouchers: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['copy'])

const formatPrice = (val) => val.toLocaleString('id-ID')

const handleCopy = (code) => {
  emit('copy', code)
}
</script>

<template>
  <section class="space-y-4">
    <div class="flex items-center justify-between gap-3">
      <div>
        <h2 class="text-lg font-semibold text-slate-900">Voucher Tersedia</h2>
        <p class="text-xs text-slate-500">
          Gunakan kode voucher berikut untuk menikmati potongan tambahan.
        </p>
      </div>
    </div>

    <div class="grid md:grid-cols-3 gap-4">
      <article
        v-for="voucher in props.vouchers"
        :key="voucher.code"
        class="rounded-2xl border border-amber-200 bg-[#fff9e6] p-4 flex flex-col justify-between"
      >
        <div class="flex items-start gap-3">
          <div
            class="w-8 h-8 rounded-full border border-amber-300 flex items-center justify-center text-lg"
          >
            🏷
          </div>
          <div class="space-y-1">
            <p class="text-sm font-semibold text-slate-900">Diskon {{ voucher.discount }}</p>
            <p class="text-[11px] text-slate-600 leading-snug">
              Min. pembelian Rp {{ formatPrice(voucher.minPurchase) }}
            </p>
            <p class="text-[11px] text-amber-700">Berlaku hingga {{ voucher.validUntil }}</p>
          </div>
        </div>

        <div class="mt-3 flex items-center gap-2">
          <div
            class="flex-1 rounded-xl border border-dashed border-amber-400 bg-white/60 px-3 py-1.5 text-xs font-mono tracking-wide text-amber-800"
          >
            {{ voucher.code }}
          </div>
          <button
            class="text-[11px] font-semibold text-amber-700 hover:text-amber-800"
            @click="handleCopy(voucher.code)"
          >
            Salin
          </button>
        </div>
      </article>
    </div>
  </section>
</template>
