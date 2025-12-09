<script setup>
import brikalImg from '@/assets/brikal.jpg'
import michaelImg from '@/assets/michael.jpg'
import azkaImg from '@/assets/azka.jpg'
import danielImg from '@/assets/daniel.jpg'

// Tidak pakai TypeScript lagi, langsung array biasa
const team = [
  {
    name: 'Brikal Adhitama Santoso',
    role: 'CEO & Founder',
    image: brikalImg,
  },
  {
    name: 'Michael Peter Valentino Situmeang',
    role: 'Head of Operations',
    image: michaelImg,
  },
  {
    name: 'Muhammad Azka Yunastio',
    role: 'Head of Technology',
    image: azkaImg,
  },
  {
    name: 'Daniel Belawa Koten',
    role: 'Head of Marketing',
    image: danielImg,
  },
]
</script>

<template>
  <section class="mt-20">
    <div class="text-center mb-8">
      <h2 class="text-2xl font-semibold text-slate-900">
        Tim
        <span class="text-blue-600">Kami</span>
      </h2>
      <p class="text-sm text-slate-500 mt-2">
        Bertemu dengan tim profesional yang berdedikasi untuk memberikan yang terbaik
      </p>
    </div>

    <div class="grid gap-6 md:grid-cols-4">
      <article
        v-for="person in team"
        :key="person.name"
        class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col"
      >
        <div class="aspect-[4/5] bg-slate-100 overflow-hidden">
          <img
            :src="person.image"
            :alt="person.name"
            class="w-full h-full object-cover"
          />
        </div>
        <div class="p-4 text-center">
          <h3 class="text-sm font-semibold text-slate-900">
            {{ person.name }}
          </h3>
          <p class="text-xs text-slate-500 mt-1">
            {{ person.role }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
