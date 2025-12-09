<script setup>
import qualityIcon from "@/assets/kualitas.svg";
import deliveryIcon from "@/assets/delivery.svg";
import customerServiceIcon from "@/assets/customerservice.svg";

const features = [
  {
    icon: qualityIcon,
    title: "100% Original",
    desc: "Semua produk bergaransi resmi.",
  },
  {
    icon: deliveryIcon,
    title: "Pengiriman Cepat",
    desc: "Dikirim aman ke seluruh Indonesia.",
  },
  {
    icon: customerServiceIcon,
    title: "Support 24/7",
    desc: "Tim kami siap membantu kapan saja.",
  },
];
</script>

<template>
  <section class="mt-20">
    <div class="grid md:grid-cols-3 gap-6">
      <div
        v-for="f in features"
        :key="f.title"
        class="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex gap-4 items-start"
      >
        <div
          class="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0"
        >
          <img :src="f.icon" alt="" class="w-5 h-5" />
        </div>

        <div>
          <h3 class="font-semibold text-slate-900 text-sm">
            {{ f.title }}
          </h3>
          <p class="text-slate-600 text-sm">
            {{ f.desc }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>