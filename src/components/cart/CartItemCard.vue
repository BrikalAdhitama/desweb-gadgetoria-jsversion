<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex gap-4">
    <div
      class="w-24 h-24 rounded-xl bg-gray-100 overflow-hidden flex items-center justify-center shrink-0"
    >
      <img
        :src="getImageUrl(item.image)"
        :alt="item.name"
        class="w-full h-full object-cover"
      />
    </div>

    <div class="flex-1 flex flex-col justify-between">
      <!-- TOP -->
      <div class="flex items-start justify-between gap-3">
        <div>
          <span
            class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-blue-50 text-blue-600"
          >
            {{ item.category }}
          </span>
          <h2 class="mt-2 text-[15px] font-semibold text-gray-900">
            {{ item.name }}
          </h2>

          <div class="mt-1 flex items-center gap-2 text-[13px]">
            <span class="font-semibold text-gray-900">
              Rp {{ formatPrice(item.price) }}
            </span>
            <span v-if="item.originalPrice" class="text-gray-400 line-through">
              Rp {{ formatPrice(item.originalPrice!) }}
            </span>
          </div>
        </div>

        <button
          class="text-red-500 hover:text-red-600 text-xs flex items-center gap-1"
          @click="$emit('remove', item.id)"
        >
          <span class="text-lg">&times;</span>
        </button>
      </div>

      <!-- BOTTOM -->
      <div class="mt-4 flex items-center justify-between">
        <div class="flex items-center gap-3 text-xs text-gray-500">
          <span>Subtotal</span>
          <span class="font-semibold text-gray-900">
            Rp {{ formatPrice(item.price * item.qty) }}
          </span>
        </div>

        <div class="flex items-center gap-2">
          <button
            class="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-sm hover:bg-gray-50"
            @click="$emit('decrease', item.id)"
          >
            -
          </button>
          <span class="w-6 text-center text-sm font-medium">
            {{ item.qty }}
          </span>
          <button
            class="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-sm hover:bg-gray-50"
            @click="$emit('increase', item.id)"
          >
            +
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
type CartItem = {
  id: number
  name: string
  category: string
  price: number
  originalPrice?: number
  qty: number
  image: string   // cuma nama file, misal "dellxps15.jpg"
}

const props = defineProps<{
  item: CartItem
}>()

const formatPrice = (value: number) => value.toLocaleString('id-ID')

// ambil file dari src/assets berdasarkan nama filenya
const getImageUrl = (filename: string) => {
  try {
    // ../.. karena posisi file ini di components/cart/CartItemCard.vue
    return new URL(`../../assets/${filename}`, import.meta.url).href
  } catch (e) {
    console.error('Gagal load gambar:', filename, e)
    return ''
  }
}
</script>
