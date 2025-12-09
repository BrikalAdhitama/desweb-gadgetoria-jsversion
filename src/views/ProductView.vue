<script setup>
import { ref, computed } from 'vue'
import ProductCard from '@/components/global/ProductCard.vue'

// ========== IMPORT GAMBAR (PASTI SAMA DENGAN NAMA FILE) ==========

// Audio
import airpodsImg from '@/assets/airpodspro2.jpg'
import sonyWhImg from '@/assets/sonywh1000xm5.jpg'
import sennheiserImg from '@/assets/sennheisermomentum4.jpg'

// Smartwatch
import appleWatchImg from '@/assets/applewatchseries11.jpg'
import galaxyWatchImg from '@/assets/samsunggalaxywatch7.jpg'
import garminImg from '@/assets/garminvenu3.jpg'

// Laptop
import dellImg from '@/assets/dellxps15.jpg'
import macImg from '@/assets/macbookpro14.jpg'
import rogImg from '@/assets/rogstrixg16.jpg'

// Smartphone
import s24Img from '@/assets/samsungs24ultra.jpg'
import iphone15Img from '@/assets/iphone15pro.jpg'
import xiaomi14Img from '@/assets/xiaomi14ultra.jpg'

// Kamera
import leicaImg from '@/assets/leicam240.jpg'
import canonR6Img from '@/assets/canoneosr6markii.jpg'
import sonyA7ivImg from '@/assets/sonya7iv.jpg'

// Gaming / Console
import ps5Img from '@/assets/playstation5.jpg'
import switchImg from '@/assets/nintendoswitcholed.jpg'
import xboxImg from '@/assets/xboxseriesx.jpg'

// ===================== OPTIONS =====================

const categoryOptions = [
  { id: 'all', label: 'Semua Kategori' },
  { id: 'laptop', label: 'Laptop' },
  { id: 'smartphone', label: 'Smartphone' },
  { id: 'kamera', label: 'Kamera' },
  { id: 'smartwatch', label: 'Smartwatch' },
  { id: 'audio', label: 'Audio' },
  { id: 'gaming', label: 'Gaming & Console' },
]

const sortOptions = [
  { id: 'popular', label: 'Paling Populer' },
  { id: 'price-asc', label: 'Harga Terendah' },
  { id: 'price-desc', label: 'Harga Tertinggi' },
  { id: 'rating-desc', label: 'Rating Tertinggi' },
  { id: 'rating-asc', label: 'Rating Terendah' },
]

// ===================== DATA PRODUK =====================

const products = [
  // Laptop
  {
    id: 'dellxps15',
    name: 'Dell XPS 15',
    category: 'laptop',
    price: 28_500_000,
    rating: 4.8,
    popularity: 92,
    image: dellImg,
  },
  {
    id: 'macbookpro14',
    name: 'MacBook Pro 14"',
    category: 'laptop',
    price: 31_999_000,
    rating: 4.9,
    popularity: 98,
    image: macImg,
  },
  {
    id: 'rogstrixg16',
    name: 'ASUS ROG Strix G16',
    category: 'laptop',
    price: 24_999_000,
    rating: 4.7,
    popularity: 90,
    image: rogImg,
  },

  // Smartphone
  {
    id: 'samsungs24ultra',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'smartphone',
    price: 19_999_000,
    rating: 4.8,
    popularity: 96,
    image: s24Img,
  },
  {
    id: 'iphone15pro',
    name: 'iPhone 15 Pro',
    category: 'smartphone',
    price: 20_999_000,
    rating: 4.9,
    popularity: 99,
    image: iphone15Img,
  },
  {
    id: 'xiaomi14ultra',
    name: 'Xiaomi 14 Ultra',
    category: 'smartphone',
    price: 14_499_000,
    rating: 4.7,
    popularity: 88,
    image: xiaomi14Img,
  },

  // Kamera
  {
    id: 'leicam240',
    name: 'Leica M240',
    category: 'kamera',
    price: 36_500_000,
    rating: 4.9,
    popularity: 90,
    image: leicaImg,
  },
  {
    id: 'canoneosr6markii',
    name: 'Canon EOS R6 Mark II',
    category: 'kamera',
    price: 42_999_000,
    rating: 4.8,
    popularity: 85,
    image: canonR6Img,
  },
  {
    id: 'sonya7iv',
    name: 'Sony A7 IV',
    category: 'kamera',
    price: 36_499_000,
    rating: 4.9,
    popularity: 94,
    image: sonyA7ivImg,
  },

  // Smartwatch
  {
    id: 'applewatchseries11',
    name: 'Apple Watch Series 11',
    category: 'smartwatch',
    price: 6_999_000,
    rating: 4.7,
    popularity: 89,
    image: appleWatchImg,
  },
  {
    id: 'samsunggalaxywatch7',
    name: 'Samsung Galaxy Watch 7',
    category: 'smartwatch',
    price: 5_499_000,
    rating: 4.6,
    popularity: 86,
    image: galaxyWatchImg,
  },
  {
    id: 'garminvenu3',
    name: 'Garmin Venu 3',
    category: 'smartwatch',
    price: 7_199_000,
    rating: 4.8,
    popularity: 87,
    image: garminImg,
  },

  // Audio
  {
    id: 'airpodspro2',
    name: 'AirPods Pro 2',
    category: 'audio',
    price: 4_299_000,
    rating: 4.8,
    popularity: 93,
    image: airpodsImg,
  },
  {
    id: 'sonywh1000xm5',
    name: 'Sony WH-1000XM5',
    category: 'audio',
    price: 5_499_000,
    rating: 4.9,
    popularity: 97,
    image: sonyWhImg,
  },
  {
    id: 'sennheisermomentum4',
    name: 'Sennheiser Momentum 4',
    category: 'audio',
    price: 6_199_000,
    rating: 4.8,
    popularity: 88,
    image: sennheiserImg,
  },

  // Gaming / Console
  {
    id: 'playstation5',
    name: 'PlayStation 5',
    category: 'gaming',
    price: 8_999_000,
    rating: 4.9,
    popularity: 100,
    image: ps5Img,
  },
  {
    id: 'nintendoswitcholed',
    name: 'Nintendo Switch OLED',
    category: 'gaming',
    price: 5_999_000,
    rating: 4.8,
    popularity: 95,
    image: switchImg,
  },
  {
    id: 'xboxseriesx',
    name: 'Xbox Series X',
    category: 'gaming',
    price: 8_999_000,
    rating: 4.8,
    popularity: 92,
    image: xboxImg,
  },
]

// ===================== STATE & HELPERS =====================

const selectedCategory = ref('all')
const selectedSort = ref('popular')

const filteredProducts = computed(() => {
  if (selectedCategory.value === 'all') return products
  return products.filter((p) => p.category === selectedCategory.value)
})

const sortedProducts = computed(() => {
  const arr = [...filteredProducts.value]

  switch (selectedSort.value) {
    case 'price-asc':
      arr.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      arr.sort((a, b) => b.price - a.price)
      break
    case 'rating-desc':
      arr.sort((a, b) => b.rating - a.rating)
      break
    case 'rating-asc':
      arr.sort((a, b) => a.rating - b.rating)
      break
    case 'popular':
    default:
      arr.sort((a, b) => b.popularity - a.popularity)
      break
  }

  return arr
})

const categoryLabel = (id) => {
  const found = categoryOptions.find((c) => c.id === id)
  return found ? found.label : ''
}

const formatPrice = (val) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(val)
</script>

<template>
  <main class="max-w-screen-xl mx-auto px-4 lg:px-6 py-10">
    <!-- HEADER -->
    <header class="mb-6">
      <p class="text-xs text-slate-500 mb-1">Semua Produk</p>
      <h1 class="text-2xl md:text-3xl font-semibold text-slate-900">
        Jelajahi <span class="text-blue-600">Produk Gadgetoria</span>
      </h1>
      <p class="mt-1 text-sm text-slate-500 max-w-xl">
        Koleksi gadget pilihan dari berbagai kategori — tinggal filter dan
        urutkan sesuai kebutuhanmu.
      </p>
    </header>

    <!-- FILTER BAR (mirip Figma: kategori kiri, sort kanan) -->
    <div
      class="flex flex-col md:flex-row gap-3 mb-8 items-stretch md:items-center"
    >
      <!-- Dropdown kategori -->
      <div class="flex-1 min-w-[220px]">
        <div
          class="flex items-center bg-white border border-slate-200 rounded-xl px-3 py-2 shadow-sm"
        >
          <div
            class="mr-3 w-7 h-7 flex items-center justify-center rounded-lg bg-blue-50 text-blue-500 text-xs"
          >
            ☰
          </div>
          <select
            v-model="selectedCategory"
            class="w-full bg-transparent outline-none text-sm text-slate-700"
          >
            <option
              v-for="cat in categoryOptions"
              :key="cat.id"
              :value="cat.id"
            >
              {{ cat.label }}
            </option>
          </select>
        </div>
      </div>

      <!-- Dropdown sort -->
      <div class="w-full md:w-72">
        <div
          class="bg-white border border-slate-200 rounded-xl px-3 py-2 shadow-sm"
        >
          <select
            v-model="selectedSort"
            class="w-full bg-transparent outline-none text-sm text-slate-700"
          >
            <option v-for="opt in sortOptions" :key="opt.id" :value="opt.id">
              {{ opt.label }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <!-- GRID PRODUK -->
    <section
      class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-stretch"
    >
      <ProductCard
        v-for="p in sortedProducts"
        :key="p.id"
        :title="p.name"
        :price="formatPrice(p.price)"
        :rating="p.rating"
        :image="p.image"
        :category="categoryLabel(p.category)"
      />
    </section>
  </main>
</template>