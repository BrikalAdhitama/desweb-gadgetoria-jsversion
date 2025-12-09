<script setup>
import { ref } from 'vue'

const orderCode = ref('')
const isSubmitted = ref(false)

const handleTrack = () => {
  if (!orderCode.value.trim()) return
  isSubmitted.value = true
}
</script>

<template>
  <section class="py-10">
    <button
      type="button"
      class="mb-3 text-xs text-slate-500 hover:text-slate-700 flex items-center gap-1"
      @click="$router.back()"
    >
      ‹ Kembali
    </button>

    <h1 class="text-2xl font-semibold text-slate-900 mb-1">
      Lacak Pesanan
    </h1>
    <p class="text-sm text-slate-500 mb-6">
      Masukkan nomor pesanan atau kode tracking untuk melihat status pengiriman.
    </p>

    <section
      class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 max-w-xl"
    >
      <label class="block text-xs text-slate-600 mb-2">
        Nomor Pesanan / Kode Tracking
      </label>
      <div class="flex gap-3">
        <input
          v-model="orderCode"
          type="text"
          placeholder="Contoh: GDG-51317888"
          class="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500 bg-slate-50/60"
        />
        <button
          type="button"
          class="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
          @click="handleTrack"
        >
          Lacak
        </button>
      </div>

      <div v-if="isSubmitted" class="mt-5 text-sm text-slate-700">
        <p class="font-medium mb-1">
          Status pesanan <span class="text-blue-600">{{ orderCode }}</span>
        </p>
        <p class="text-xs text-slate-500">
          (Dummy) Pesanan sedang diproses di gudang dan akan dikirim dalam 1–2 hari kerja.
        </p>
      </div>
    </section>
  </section>
</template>