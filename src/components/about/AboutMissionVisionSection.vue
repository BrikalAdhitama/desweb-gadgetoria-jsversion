<script setup>
import visionIcon from '@/assets/vision.svg'
import missionIcon from '@/assets/mission.svg'

const cards = [
  {
    id: 'vision',
    title: 'Visi Kami',
    description:
      'Menjadi platform e-commerce teknologi nomor satu di Indonesia yang dipercaya oleh jutaan pelanggan, dengan menyediakan produk berkualitas dan pelayanan terbaik.',
    icon: visionIcon,
    bg: 'bg-[#0f5bff]',
    panelBg: 'bg-white',
    panelBorder: 'border-slate-200',
  },
  {
    id: 'mission',
    title: 'Misi Kami',
    description: [
      'Menyediakan produk teknologi original berkualitas tinggi.',
      'Memberikan pengalaman belanja yang mudah dan aman.',
      'Membangun kepercayaan pelanggan jangka panjang.',
    ],
    icon: missionIcon,
    bg: 'bg-[#ffb800]',
    panelBg: 'bg-[#fff9e6]',
    panelBorder: 'border-amber-200',
  },
]
</script>

<template>
  <section class="mt-10">
    <div class="grid gap-6 md:grid-cols-2">
      <article
        v-for="card in cards"
        :key="card.id"
        class="rounded-3xl border shadow-sm px-6 py-6"
        :class="card.panelBorder + ' ' + card.panelBg"
      >
        <div
          class="w-10 h-10 rounded-2xl flex items-center justify-center mb-4"
          :class="card.bg"
        >
          <img :src="card.icon" alt="" class="w-5 h-5" />
        </div>

        <h3 class="text-sm font-semibold text-slate-900 mb-2">
          {{ card.title }}
        </h3>

        <!-- vision = plain text, mission = bullet -->
        <p
          v-if="card.id === 'vision'"
          class="text-sm text-slate-500 leading-relaxed"
        >
          {{ card.description }}
        </p>

        <ul
          v-else
          class="text-sm text-slate-500 leading-relaxed list-disc list-inside space-y-1"
        >
          <li v-for="point in card.description" :key="point">
            {{ point }}
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>