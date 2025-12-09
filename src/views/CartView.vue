<template>
  <!-- cukup konten halaman, navbar & footer sudah di App.vue -->
  <div class="bg-[#f5f7fb]">
    <section class="max-w-6xl mx-auto px-6 py-10">
      <h1 class="text-2xl font-semibold mb-2">Keranjang Belanja</h1>
      <p class="text-sm text-gray-500 mb-6">
        {{ cartItems.length }} item dalam keranjang
      </p>

      <div class="grid lg:grid-cols-[minmax(0,2fr)_minmax(320px,380px)] gap-6">
        <!-- LEFT: ITEMS -->
        <div class="space-y-4">
          <CartItemCard
            v-for="item in cartItems"
            :key="item.id"
            :item="item"
            @increase="increaseQty"
            @decrease="decreaseQty"
            @remove="removeItem"
          />

          <!-- Voucher -->
          <div
            class="bg-[#fff9e6] border border-yellow-300 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 items-center"
          >
            <div class="flex-1 w-full">
              <p class="text-sm font-medium text-gray-800 mb-1">
                Punya Kode Voucher?
              </p>
              <input
                v-model="voucherCode"
                type="text"
                placeholder="Masukkan kode voucher"
                class="w-full text-sm rounded-xl border border-yellow-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
              />
              <p class="mt-1 text-[11px] text-gray-500">
                Coba:
                <span class="font-semibold">GADGETORIA</span>
                untuk diskon 10%
              </p>
            </div>

            <button
              class="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium shrink-0 hover:bg-blue-700"
              @click="applyVoucher"
            >
              Gunakan
            </button>
          </div>
        </div>

        <!-- RIGHT: SUMMARY -->
        <CartSummary
          :item-count="cartItems.length"
          :subtotal="subtotal"
          :discount="discount"
          :total="total"
          @checkout="goToCheckout"
          @continue="goToHome"
        />
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import CartItemCard from '@/components/cart/CartItemCard.vue'
import CartSummary from '@/components/cart/CartSummary.vue'

const router = useRouter()

// DUMMY DATA
const cartItems = ref([
  {
    id: 1,
    name: 'Dell XPS 15',
    category: 'Laptop',
    price: 24_999_000,
    originalPrice: 26_590_000,
    qty: 1,
    image: 'dellxps15.jpg',
  },
  {
    id: 2,
    name: 'Sony WH-1000XM5',
    category: 'Audio',
    price: 5_499_000,
    originalPrice: 6_299_000,
    qty: 1,
    image: 'sonywh1000xm5.jpg',
  },
  {
    id: 3,
    name: 'Apple Watch Series 11',
    category: 'Smartwatch',
    price: 6_999_000,
    qty: 1,
    image: 'applewatchseries11.jpg',
  },
])

const voucherCode = ref('')
const discount = ref(0)

const subtotal = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.price * item.qty, 0),
)
const total = computed(() => subtotal.value - discount.value)

// HANDLER QTY
const increaseQty = (id) => {
  const item = cartItems.value.find((i) => i.id === id)
  if (item) item.qty++
}

const decreaseQty = (id) => {
  const item = cartItems.value.find((i) => i.id === id)
  if (!item) return
  if (item.qty > 1) item.qty--
}

const removeItem = (id) => {
  cartItems.value = cartItems.value.filter((i) => i.id !== id)
}

// VOUCHER
const applyVoucher = () => {
  if (voucherCode.value.trim().toUpperCase() === 'GADGETORIA') {
    discount.value = Math.round(subtotal.value * 0.1)
  } else {
    discount.value = 0
    alert('Kode voucher tidak valid.')
  }
}

// NAVIGASI
const goToCheckout = () => {
  router.push('/checkout')
}

const goToHome = () => {
  router.push('/')
}
</script>