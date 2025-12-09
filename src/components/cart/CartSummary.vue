<template>
  <aside class="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 h-fit">
    <h3 class="text-sm font-semibold text-gray-900 mb-4">Ringkasan Pesanan</h3>

    <div class="space-y-2 text-sm">
      <div class="flex justify-between">
        <span class="text-gray-500">Subtotal ({{ itemCount }} item)</span>
        <span class="font-medium">Rp {{ formatPrice(subtotal) }}</span>
      </div>

      <div v-if="discount && discount > 0" class="flex justify-between">
        <span class="text-gray-500">Hemat</span>
        <span class="font-medium text-green-500">-Rp {{ formatPrice(discount) }}</span>
      </div>

      <div class="flex justify-between">
        <span class="text-gray-500">Ongkir</span>
        <span class="font-medium text-green-500 uppercase">Gratis</span>
      </div>

      <div class="border-t border-dashed my-3"></div>

      <div class="flex justify-between items-center text-sm">
        <span class="font-semibold text-gray-900">Total</span>
        <span class="text-lg font-semibold text-blue-600"> Rp {{ formatPrice(total) }} </span>
      </div>
    </div>

    <div class="mt-5 space-y-3">
      <button
        class="w-full h-11 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
        @click="$emit('checkout')"
      >
        Checkout
      </button>

      <button
        class="w-full h-11 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50"
        @click="$emit('continue')"
      >
        Lanjut Belanja
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
defineProps<{
  itemCount: number
  subtotal: number
  discount?: number
  total: number
}>()

const formatPrice = (value: number) => value.toLocaleString('id-ID')
</script>
