<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const rawTotal = computed(() => {
  const num = Number(route.query.total)
  return Number.isFinite(num) && num > 0 ? num : 35_997_000
})

const orderNumber = computed(() =>
  typeof route.query.order === 'string'
    ? route.query.order
    : 'GDG-51317888'
)

const formattedTotal = computed(() =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(rawTotal.value)
)

const goHome = () => router.push('/')
const goTrack = () => router.push('/pelacakan')
</script>

<template>
  <div class="bg-[#f5f7fb] min-h-screen">
    <main class="max-w-4xl mx-auto px-4 lg:px-6 py-12 flex justify-center">
      <section
        class="w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-sm px-6 md:px-10 py-10 text-center"
      >
        <!-- ICON SUCCESS -->
        <div
          class="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4 text-2xl"
        >
          ✓
        </div>

        <h1 class="text-2xl font-semibold text-slate-900 mb-2">
          Pesanan Berhasil!
        </h1>
        <p class="text-sm text-slate-500 mb-6">
          Terima kasih telah berbelanja di Gadgetoria.
        </p>

        <!-- ORDER SUMMARY BOX -->
        <div
          class="mb-6 rounded-2xl border border-slate-100 bg-slate-50/70 px-4 md:px-6 py-4 text-sm text-left"
        >
          <div class="flex justify-between mb-2">
            <span class="text-slate-500">Nomor Pesanan</span>
            <button
              type="button"
              class="text-blue-600 text-xs font-medium hover:underline"
            >
              {{ orderNumber }}
            </button>
          </div>

          <div class="flex justify-between">
            <span class="text-slate-500">Total Pembayaran</span>
            <span class="font-semibold text-slate-900">
              {{ formattedTotal }}
            </span>
          </div>
        </div>

        <p class="text-xs text-slate-500 mb-7">
          Kami akan mengirimkan email konfirmasi dan detail pengiriman ke alamat email Anda.
        </p>

        <!-- BUTTONS -->
        <div class="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            class="px-5 py-2.5 rounded-full border border-slate-200 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50"
            @click="goHome"
          >
            Kembali ke Beranda
          </button>

          <button
            type="button"
            class="px-5 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
            @click="goTrack"
          >
            Lacak Pesanan
          </button>
        </div>
      </section>
    </main>
  </div>
</template>