<script setup>
import brikalImg from '@/assets/brikal.jpg'

const user = {
  name: "Brikal",
  email: "brikal@example.com",
  phone: "+62 812-3456-7890",
}
</script>

<template>
  <main class="max-w-screen-md mx-auto px-4 lg:px-6 py-10">
    
    <h1 class="text-2xl font-semibold text-slate-900 mb-6">Profil Saya</h1>

    <!-- CARD PROFIL -->
    <section class="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 flex flex-col items-center gap-4">
      
      <!-- FOTO PROFIL -->
      <div class="w-28 h-28 rounded-full overflow-hidden shadow">
        <img :src="brikalImg" alt="Foto Profil" class="w-full h-full object-cover" />
      </div>

      <!-- NAMA -->
      <h2 class="text-xl font-semibold text-slate-900">{{ user.name }}</h2>
      <p class="text-sm text-slate-500">{{ user.email }}</p>
      <p class="text-sm text-slate-500">{{ user.phone }}</p>

      <button
        class="mt-4 px-5 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
      >
        Edit Profil
      </button>
    </section>

    <!-- INFO LAIN -->
    <section class="mt-8 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-4">
      <h3 class="text-lg font-semibold text-slate-900">Informasi Akun</h3>

      <div class="text-sm text-slate-600 space-y-2">
        <p><strong>Nama:</strong> {{ user.name }}</p>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>No. Telepon:</strong> {{ user.phone }}</p>
      </div>
    </section>
  </main>
</template>