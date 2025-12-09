<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

import dellImg from '@/assets/dellxps15.jpg'
import sonyImg from '@/assets/sonywh1000xm5.jpg'

const router = useRouter()

const items = ref([
  {
    id: 1,
    name: 'Dell XPS 15',
    price: 24_999_000,
    qty: 1,
    image: dellImg,
  },
  {
    id: 2,
    name: 'Sony WH-1000XM5',
    price: 5_499_000,
    qty: 2,
    image: sonyImg,
  },
])

const shippingCost = 0

const subtotal = computed(() =>
  items.value.reduce((sum, item) => sum + item.price * item.qty, 0),
)

const total = computed(() => subtotal.value + shippingCost)

// form data (simple aja, belum ada validasi berat)
const firstName = ref('')
const lastName = ref('')
const email = ref('')
const phone = ref('')
const address = ref('')
const city = ref('')
const province = ref('')
const postalCode = ref('')
const note = ref('')

const paymentMethod = ref('transfer')

const formatCurrency = (val) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(val)

const onPayNow = () => {
  router.push({
    name: 'checkout-success',
    query: {
      total: total.value.toString(),
      order: 'GDG-51317888',
    },
  })
}
</script>

<template>
  <div class="bg-[#f5f7fb] min-h-screen">
    <main class="max-w-6xl mx-auto px-4 lg:px-6 py-8 space-y-6">
      <!-- breadcrumb simple -->
      <button
        type="button"
        class="mb-2 text-xs text-slate-500 hover:text-slate-700 flex items-center gap-1"
        @click="$router.back()"
      >
        ‹ Kembali
      </button>

      <h1 class="text-2xl font-semibold text-slate-900 mb-1">Checkout</h1>
      <p class="text-sm text-slate-500 mb-4">
        Lengkapi informasi pengiriman dan pembayaran.
      </p>

      <div class="grid lg:grid-cols-[minmax(0,2fr)_minmax(320px,360px)] gap-6">
        <!-- LEFT: SHIPPING FORM + PAYMENT METHOD -->
        <div class="space-y-6">
          <!-- Informasi pengiriman -->
          <section class="bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div
              class="px-5 py-3 border-b border-slate-100 flex items-center gap-2 text-sm font-medium text-slate-800"
            >
              <span
                class="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-semibold"
              >
                1
              </span>
              Informasi Pengiriman
            </div>

            <div class="p-5 space-y-4 text-sm">
              <div class="grid md:grid-cols-2 gap-4">
                <div class="space-y-1">
                  <label class="text-xs text-slate-500">Nama Depan</label>
                  <input
                    v-model="firstName"
                    type="text"
                    placeholder="Masukkan nama depan"
                    class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500 bg-slate-50/60"
                  />
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-slate-500">Nama Belakang</label>
                  <input
                    v-model="lastName"
                    type="text"
                    placeholder="Masukkan nama belakang"
                    class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500 bg-slate-50/60"
                  />
                </div>
              </div>

              <div class="grid md:grid-cols-2 gap-4">
                <div class="space-y-1">
                  <label class="text-xs text-slate-500">Email</label>
                  <input
                    v-model="email"
                    type="email"
                    placeholder="email@example.com"
                    class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500 bg-slate-50/60"
                  />
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-slate-500">Nomor Telepon</label>
                  <input
                    v-model="phone"
                    type="tel"
                    placeholder="+62 812-3456-7890"
                    class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500 bg-slate-50/60"
                  />
                </div>
              </div>

              <div class="space-y-1">
                <label class="text-xs text-slate-500">Alamat Lengkap</label>
                <input
                  v-model="address"
                  type="text"
                  placeholder="Jalan, nomor rumah, RT/RW"
                  class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500 bg-slate-50/60"
                />
              </div>

              <div class="grid md:grid-cols-3 gap-4">
                <div class="space-y-1">
                  <label class="text-xs text-slate-500">Kota</label>
                  <input
                    v-model="city"
                    type="text"
                    placeholder="Kota"
                    class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500 bg-slate-50/60"
                  />
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-slate-500">Provinsi</label>
                  <input
                    v-model="province"
                    type="text"
                    placeholder="Provinsi"
                    class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500 bg-slate-50/60"
                  />
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-slate-500">Kode Pos</label>
                  <input
                    v-model="postalCode"
                    type="text"
                    placeholder="12345"
                    class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500 bg-slate-50/60"
                  />
                </div>
              </div>

              <div class="space-y-1">
                <label class="text-xs text-slate-500">Catatan (Opsional)</label>
                <textarea
                  v-model="note"
                  rows="3"
                  placeholder="Catatan untuk kurir"
                  class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500 bg-slate-50/60 resize-none"
                />
              </div>
            </div>
          </section>

          <!-- Metode Pembayaran -->
          <section class="bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div
              class="px-5 py-3 border-b border-slate-100 flex items-center gap-2 text-sm font-medium text-slate-800"
            >
              <span
                class="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-semibold"
              >
                2
              </span>
              Metode Pembayaran
            </div>

            <div class="p-5 space-y-3 text-sm">
              <!-- Transfer Bank -->
              <button
                type="button"
                class="w-full rounded-xl border px-4 py-3 flex items-center justify-between text-left hover:border-blue-500"
                :class="paymentMethod === 'transfer' ? 'border-blue-500 bg-blue-50/40' : 'border-slate-200 bg-white'"
                @click="paymentMethod = 'transfer'"
              >
                <div>
                  <p class="font-medium text-slate-900">Transfer Bank</p>
                  <p class="text-[11px] text-slate-500">
                    BCA, Mandiri, BNI, BRI
                  </p>
                </div>
                <span class="text-xs text-slate-500">
                  VA / Manual
                </span>
              </button>

              <!-- E-Wallet -->
              <button
                type="button"
                class="w-full rounded-xl border px-4 py-3 flex items-center justify-between text-left hover:border-blue-500"
                :class="paymentMethod === 'ewallet' ? 'border-blue-500 bg-blue-50/40' : 'border-slate-200 bg-white'"
                @click="paymentMethod = 'ewallet'"
              >
                <div>
                  <p class="font-medium text-slate-900">E-Wallet</p>
                  <p class="text-[11px] text-slate-500">
                    GoPay, OVO, DANA, ShopeePay
                  </p>
                </div>
                <span class="text-xs text-slate-500">
                  Instan
                </span>
              </button>

              <!-- Kartu Kredit / Debit -->
              <button
                type="button"
                class="w-full rounded-xl border px-4 py-3 flex items-center justify-between text-left hover:border-blue-500"
                :class="paymentMethod === 'card' ? 'border-blue-500 bg-blue-50/40' : 'border-slate-200 bg-white'"
                @click="paymentMethod = 'card'"
              >
                <div>
                  <p class="font-medium text-slate-900">Kartu Kredit/Debit</p>
                  <p class="text-[11px] text-slate-500">
                    Visa, Mastercard, JCB
                  </p>
                </div>
                <span class="text-xs text-slate-500">
                  Cicilan
                </span>
              </button>

              <!-- COD -->
              <button
                type="button"
                class="w-full rounded-xl border px-4 py-3 flex items-center justify-between text-left hover:border-blue-500"
                :class="paymentMethod === 'cod' ? 'border-blue-500 bg-blue-50/40' : 'border-slate-200 bg-white'"
                @click="paymentMethod = 'cod'"
              >
                <div>
                  <p class="font-medium text-slate-900">Cash on Delivery</p>
                  <p class="text-[11px] text-slate-500">
                    Bayar saat barang diterima
                  </p>
                </div>
                <span class="text-xs text-slate-500">
                  Terbatas
                </span>
              </button>
            </div>
          </section>
        </div>

        <!-- RIGHT: ORDER SUMMARY -->
        <aside class="space-y-4">
          <section class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-sm">
            <h2 class="text-sm font-semibold text-slate-900 mb-4">
              Ringkasan Pesanan
            </h2>

            <div class="space-y-3 mb-4">
              <div
                v-for="item in items"
                :key="item.id"
                class="flex items-center gap-3"
              >
                <div class="w-14 h-14 rounded-xl overflow-hidden bg-slate-100">
                  <img
                    :src="item.image"
                    :alt="item.name"
                    class="w-full h-full object-cover"
                  />
                </div>
                <div class="flex-1">
                  <p class="text-xs text-slate-500">
                    {{ item.qty }}x
                  </p>
                  <p class="text-sm font-medium text-slate-900">
                    {{ item.name }}
                  </p>
                </div>
                <p class="text-xs font-medium text-slate-700">
                  {{ formatCurrency(item.price * item.qty) }}
                </p>
              </div>
            </div>

            <div class="border-t border-slate-100 pt-3 space-y-2 text-xs">
              <div class="flex justify-between">
                <span class="text-slate-500">Subtotal</span>
                <span class="font-medium text-slate-800">
                  {{ formatCurrency(subtotal) }}
                </span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-500">Ongkir</span>
                <span class="font-medium" :class="shippingCost === 0 ? 'text-emerald-600' : 'text-slate-800'">
                  {{ shippingCost === 0 ? 'GRATIS' : formatCurrency(shippingCost) }}
                </span>
              </div>
            </div>

            <div class="border-t border-slate-100 mt-3 pt-3 flex justify-between items-center">
              <span class="text-xs text-slate-500">Total</span>
              <span class="text-lg font-semibold text-blue-700">
                {{ formatCurrency(total) }}
              </span>
            </div>

            <button
              type="button"
              class="mt-4 w-full rounded-full bg-blue-600 text-white text-sm font-semibold py-2.5 hover:bg-blue-700"
              @click="onPayNow"
            >
              Bayar Sekarang
            </button>

            <p class="mt-2 text-[11px] text-slate-400 text-center">
              Dengan melanjutkan, Anda menyetujui <span class="text-blue-600">Syarat & Ketentuan</span>.
            </p>
          </section>
        </aside>
      </div>
    </main>
  </div>
</template>