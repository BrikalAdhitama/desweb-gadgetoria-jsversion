<script setup>
import qualityIcon from '@/assets/kualitas.svg'
import serviceIcon from '@/assets/customerservice.svg'
import deliveryIcon from '@/assets/delivery.svg'
import priceTagIcon from '@/assets/price-tag.svg'

const values = [
  {
    title: 'Kualitas Terjamin',
    description: 'Semua produk kami 100% original dan bergaransi resmi.',
    icon: qualityIcon,
  },
  {
    title: 'Pelayanan Terbaik',
    description: 'Tim customer service profesional siap membantu Anda 24/7.',
    icon: serviceIcon,
  },
  {
    title: 'Pengiriman Cepat',
    description: 'Pengiriman ke seluruh Indonesia dengan aman dan cepat.',
    icon: deliveryIcon,
  },
  {
    title: 'Harga Kompetitif',
    description:
      'Harga terbaik dengan berbagai promo dan diskon menarik.',
    icon: priceTagIcon,
  },
]

const stats = [
  { label: 'Pelanggan Setia', value: '50.000+' },
  { label: 'Produk Tersedia', value: '500+' },
  { label: 'Rating Kepuasan', value: '4.9/5.0' },
  { label: 'Kota Terjangkau', value: '100+' },
]
</script>

<template>
  <section class="mt-20">
    <div class="text-center mb-10">
      <h2 class="text-2xl font-semibold text-slate-900">
        Nilai-Nilai <span class="text-blue-600">Kami</span>
      </h2>
      <p class="text-sm text-slate-500 mt-2">
        Nilai-nilai yang menjadi fondasi dalam setiap langkah kami
      </p>
    </div>

    <!-- cards nilai -->
    <div class="grid gap-6 md:grid-cols-4">
      <div
        v-for="item in values"
        :key="item.title"
        class="bg-white rounded-3xl border border-slate-200 px-5 py-7 text-center shadow-sm"
      >
        <div
          class="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mx-auto mb-4"
        >
          <img :src="item.icon" alt="" class="w-5 h-5" />
        </div>
        <h3 class="text-sm font-semibold text-slate-900 mb-2">
          {{ item.title }}
        </h3>
        <p class="text-xs text-slate-500 leading-relaxed">
          {{ item.description }}
        </p>
      </div>
    </div>

    <!-- stats bar -->
    <div
      class="mt-12 bg-[#1664ff] text-white rounded-3xl px-6 md:px-10 py-8 flex flex-wrap md:flex-nowrap justify-between gap-6"
    >
      <div
        v-for="s in stats"
        :key="s.label"
        class="flex-1 min-w-[140px] text-center"
      >
        <div class="text-2xl font-semibold mb-1">
          {{ s.value }}
        </div>
        <div class="text-xs md:text-sm text-blue-100">
          {{ s.label }}
        </div>
      </div>
    </div>
  </section>
</template>
