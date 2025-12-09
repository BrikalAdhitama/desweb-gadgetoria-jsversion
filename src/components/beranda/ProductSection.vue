<script setup>
import { RouterLink } from 'vue-router'
import ProductCard from '@/components/global/ProductCard.vue'

import samsungs24ultraImg from '@/assets/samsungs24ultra.jpg'
import applewatchseries11Img from '@/assets/applewatchseries11.jpg'
import sonywh1000xm5Img from '@/assets/sonywh1000xm5.jpg'
import dellxps15Img from '@/assets/dellxps15.jpg'

const rawProducts = [
  {
    title: 'Samsung Galaxy S24 Ultra',
    category: 'Smartphone',
    price: 19_999_000,
    image: samsungs24ultraImg,
  },
  {
    title: 'Apple Watch Series 11',
    category: 'Smartwatch',
    price: 6_999_000,
    image: applewatchseries11Img,
  },
  {
    title: 'Sony WH-1000XM5',
    category: 'Audio',
    price: 5_499_000,
    image: sonywh1000xm5Img,
  },
  {
    title: 'Dell XPS 15',
    category: 'Laptop',
    price: 28_500_000,
    image: dellxps15Img,
  },
]

const formatPrice = (val) =>
  new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
  }).format(val)

const products = rawProducts.map(p => ({
  ...p,
  price: formatPrice(p.price), // jadi "19.999.000"
}))
</script>

<template>
  <section class="mt-20">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-xl font-semibold text-slate-900">Produk Pilihan</h2>
      <RouterLink to="/produk" class="text-blue-600 text-sm hover:underline">
        Lihat Semua Produk
      </RouterLink>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <ProductCard
        v-for="p in products"
        :key="p.title"
        :title="p.title"
        :price="p.price"
        :category="p.category"
        :image="p.image"
      />
    </div>
  </section>
</template>
