<script setup>
import PromoHeroSection from '@/components/promo/PromoHeroSection.vue'
import FlashSaleSection from '@/components/promo/FlashSaleSection.vue'
import VoucherSection from '@/components/promo/VoucherSection.vue'
import PromoProductSection from '@/components/promo/PromoProductSection.vue'

// IMPORT GAMBAR DARI ASET
import ps5 from '@/assets/playstation5.jpg'
import dellXps15 from '@/assets/dellxps15.jpg'
import galaxyS24Ultra from '@/assets/samsungs24ultra.jpg'
import galaxyS23Ultra from '@/assets/xiaomi14ultra.jpg'

const flashSaleItems = [
  {
    id: 1,
    name: 'PlayStation 5',
    variant: 'Digital Edition',
    priceBefore: 8_999_000,
    priceAfter: 6_999_000,
    discount: 22,
    stockPercent: 35,
    stockLeft: 12,
    sold: 38,
    image: ps5,
  },
  {
    id: 2,
    name: 'PlayStation 5',
    variant: 'Standard Edition',
    priceBefore: 9_999_000,
    priceAfter: 7_999_000,
    discount: 20,
    stockPercent: 50,
    stockLeft: 20,
    sold: 40,
    image: ps5,
  },
  {
    id: 3,
    name: 'PlayStation 5 Bundle',
    variant: 'Bundle Game',
    priceBefore: 10_999_000,
    priceAfter: 8_499_000,
    discount: 23,
    stockPercent: 70,
    stockLeft: 8,
    sold: 52,
    image: ps5,
  },
]

const vouchers = [
  {
    code: 'DISKON10',
    discount: '10%',
    minPurchase: 2_000_000,
    validUntil: '30 Des 2025',
  },
  {
    code: 'FIRSTORDER',
    discount: '15%',
    minPurchase: 3_000_000,
    validUntil: '31 Jan 2026',
  },
  {
    code: 'HEMATWEEKEND',
    discount: '20%',
    minPurchase: 4_000_000,
    validUntil: 'Setiap Sabtu–Minggu',
  },
]

const promoProducts = [
  {
    id: 1,
    name: 'Dell XPS 15',
    variant: 'Intel i7 · 16GB · 512GB SSD',
    priceBefore: 26_999_000,
    priceAfter: 24_999_000,
    badge: 'Laptop',
    image: dellXps15,
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra',
    variant: '12GB · 256GB',
    priceBefore: 19_999_000,
    priceAfter: 17_999_000,
    badge: 'Smartphone',
    image: galaxyS24Ultra,
  },
  {
    id: 3,
    name: 'Samsung Galaxy S23 Ultra',
    variant: '12GB · 256GB',
    priceBefore: 17_999_000,
    priceAfter: 15_999_000,
    badge: 'Smartphone',
    image: galaxyS23Ultra,
  },
]

const copyCode = (code) => {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(code).catch(() => {})
  }
  alert(`Kode ${code} disalin!`)
}

const countdown = '02 : 15 : 36'
</script>

<template>
  <div class="min-h-screen bg-[#f5f7fb]">
    <main class="max-w-6xl mx-auto px-4 lg:px-6 py-8 space-y-8">
      <PromoHeroSection :countdown="countdown" />

      <FlashSaleSection :items="flashSaleItems" />

      <VoucherSection :vouchers="vouchers" @copy="copyCode" />

      <PromoProductSection :products="promoProducts" />
    </main>
  </div>
</template>