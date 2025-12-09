<script setup>
import { ref, computed } from 'vue'
import CategoryTabs from '@/components/kategori/CategoryTabs.vue'
import CategoryBlock from '@/components/kategori/CategoryBlock.vue'

// ---------- IMPORT ICON KATEGORI (SVG) ----------
import laptopIcon from '@/assets/laptop.svg'
import smartphoneIcon from '@/assets/smartphone.svg'
import cameraIcon from '@/assets/camera.svg'
import smartwatchIcon from '@/assets/smartwatch.svg'
import headphoneIcon from '@/assets/headphone.svg'
import gamepadIcon from '@/assets/gamepad.svg'

// ---------- IMPORT ASSETS PRODUK ----------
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

// ---------- DATA KATEGORI ----------
const categories = [
  {
    id: 'laptop',
    name: 'Laptop',
    description: 'Laptop performa tinggi untuk pekerjaan dan kreativitas.',
    productCount: '120+ Produk',
    icon: laptopIcon,
  },
  {
    id: 'smartphone',
    name: 'Smartphone',
    description: 'Smartphone terbaru untuk tetap terhubung kapan saja.',
    productCount: '150+ Produk',
    icon: smartphoneIcon,
  },
  {
    id: 'kamera',
    name: 'Kamera',
    description: 'Kamera canggih untuk mengabadikan momen berharga.',
    productCount: '80+ Produk',
    icon: cameraIcon,
  },
  {
    id: 'smartwatch',
    name: 'Smartwatch',
    description: 'Smartwatch pintar untuk gaya hidup aktif.',
    productCount: '65+ Produk',
    icon: smartwatchIcon,
  },
  {
    id: 'audio',
    name: 'Audio',
    description: 'Perangkat audio dengan kualitas suara superior.',
    productCount: '90+ Produk',
    icon: headphoneIcon,
  },
  {
    id: 'gaming',
    name: 'Gaming & Console',
    description: 'Perlengkapan gaming terbaik untuk performa maksimal.',
    productCount: '100+ Produk',
    icon: gamepadIcon,
  },
]

// ---------- TABS ATAS ----------
const tabOptions = [
  { id: 'all', label: 'Semua Kategori' },
  { id: 'laptop', label: 'Laptop' },
  { id: 'smartphone', label: 'Smartphone' },
  { id: 'kamera', label: 'Kamera' },
  { id: 'smartwatch', label: 'Smartwatch' },
  { id: 'audio', label: 'Audio' },
  { id: 'gaming', label: 'Gaming' },
]

// ---------- DATA PRODUK PREVIEW PER KATEGORI ----------
const previewPerCategory = {
  laptop: [
    {
      id: 'dellxps15',
      name: 'Dell XPS 15',
      category: 'laptop',
      price: 28_500_000,
      rating: 4.8,
      image: dellImg,
    },
    {
      id: 'macbookpro14',
      name: 'MacBook Pro 14"',
      category: 'laptop',
      price: 31_999_000,
      rating: 4.9,
      image: macImg,
    },
    {
      id: 'rogstrixg16',
      name: 'ASUS ROG Strix G16',
      category: 'laptop',
      price: 24_999_000,
      rating: 4.7,
      image: rogImg,
    },
  ],
  smartphone: [
    {
      id: 'samsungs24ultra',
      name: 'Samsung Galaxy S24 Ultra',
      category: 'smartphone',
      price: 19_999_000,
      rating: 4.8,
      image: s24Img,
    },
    {
      id: 'iphone15pro',
      name: 'iPhone 15 Pro',
      category: 'smartphone',
      price: 20_999_000,
      rating: 4.9,
      image: iphone15Img,
    },
    {
      id: 'xiaomi14ultra',
      name: 'Xiaomi 14 Ultra',
      category: 'smartphone',
      price: 14_499_000,
      rating: 4.7,
      image: xiaomi14Img,
    },
  ],
  kamera: [
    {
      id: 'leicam240',
      name: 'Leica M240',
      category: 'kamera',
      price: 36_500_000,
      rating: 4.9,
      image: leicaImg,
    },
    {
      id: 'canoneosr6markii',
      name: 'Canon EOS R6 Mark II',
      category: 'kamera',
      price: 42_999_000,
      rating: 4.8,
      image: canonR6Img,
    },
    {
      id: 'sonya7iv',
      name: 'Sony A7 IV',
      category: 'kamera',
      price: 36_499_000,
      rating: 4.9,
      image: sonyA7ivImg,
    },
  ],
  smartwatch: [
    {
      id: 'applewatchseries11',
      name: 'Apple Watch Series 11',
      category: 'smartwatch',
      price: 6_999_000,
      rating: 4.7,
      image: appleWatchImg,
    },
    {
      id: 'samsunggalaxywatch7',
      name: 'Samsung Galaxy Watch 7',
      category: 'smartwatch',
      price: 5_499_000,
      rating: 4.6,
      image: galaxyWatchImg,
    },
    {
      id: 'garminvenu3',
      name: 'Garmin Venu 3',
      category: 'smartwatch',
      price: 7_199_000,
      rating: 4.8,
      image: garminImg,
    },
  ],
  audio: [
    {
      id: 'airpodspro2',
      name: 'AirPods Pro 2',
      category: 'audio',
      price: 4_299_000,
      rating: 4.8,
      image: airpodsImg,
    },
    {
      id: 'sonywh1000xm5',
      name: 'Sony WH-1000XM5',
      category: 'audio',
      price: 5_499_000,
      rating: 4.9,
      image: sonyWhImg,
    },
    {
      id: 'sennheisermomentum4',
      name: 'Sennheiser Momentum 4',
      category: 'audio',
      price: 6_199_000,
      rating: 4.8,
      image: sennheiserImg,
    },
  ],
  gaming: [
    {
      id: 'playstation5',
      name: 'PlayStation 5',
      category: 'gaming',
      price: 8_999_000,
      rating: 4.9,
      image: ps5Img,
    },
    {
      id: 'nintendoswitcholed',
      name: 'Nintendo Switch OLED',
      category: 'gaming',
      price: 5_999_000,
      rating: 4.8,
      image: switchImg,
    },
    {
      id: 'xboxseriesx',
      name: 'Xbox Series X',
      category: 'gaming',
      price: 8_999_000,
      rating: 4.8,
      image: xboxImg,
    },
  ],
}

// ---------- STATE / COMPUTED ----------
const selectedTab = ref('all')

const visibleCategories = computed(() => {
  if (selectedTab.value === 'all') return categories
  return categories.filter((c) => c.id === selectedTab.value)
})
</script>

<template>
  <main class="max-w-screen-xl mx-auto px-4 lg:px-6 py-8">
    <!-- HEADER -->
    <header class="mb-6">
      <h1 class="text-2xl md:text-3xl font-semibold text-slate-900">
        Jelajahi<span class="text-blue-600"> Kategori</span>
      </h1>
      <p class="mt-1 text-sm text-slate-500 max-w-xl">
        Temukan produk teknologi terbaik dalam berbagai kategori pilihan kami.
      </p>
    </header>

    <!-- TABS KATEGORI -->
    <CategoryTabs v-model="selectedTab" :tabs="tabOptions" />

    <!-- LIST KATEGORI + PREVIEW PRODUK -->
    <section class="space-y-6">
      <CategoryBlock
        v-for="cat in visibleCategories"
        :key="cat.id"
        :category="cat"
        :products="previewPerCategory[cat.id]"
      />
    </section>
  </main>
</template>