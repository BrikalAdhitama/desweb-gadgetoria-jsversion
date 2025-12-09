<script setup>
</script>

<template>
  <section class="bg-white py-10 border-t border-slate-100">
    <div
      class="max-w-6xl mx-auto px-4 lg:px-6 grid md:grid-cols-2 gap-8 items-start"
    >
      <!-- INFO ALAMAT -->
      <div class="space-y-3">
        <h2 class="text-xl font-semibold text-slate-900">Kontak & Lokasi</h2>
        <p class="text-sm text-slate-600">
          Kalau mau menghubungi atau main ke tempat kami, alamatnya di sini:
        </p>

        <div class="text-sm text-slate-700 space-y-1">
          <p class="font-medium">Gadgetoria HQ</p>
          <p>Balikpapan Superblock (BSB)</p>
          <p>Balikpapan, Kalimantan Timur, Indonesia</p>
        </div>

        <div class="pt-2 text-xs text-slate-500">
          📍 Lokasi menggunakan Google Maps — kamu bisa zoom dan geser untuk lihat
          rute lebih detail.
        </div>
      </div>

      <!-- MAP -->
      <div
        class="w-full h-64 md:h-80 rounded-2xl overflow-hidden border border-slate-200 shadow-sm"
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1010.0909098924034!2d116.85931483327126!3d-1.2735911206947077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2df146d8a402d3b9%3A0xb38639224fd9abd9!2sBalikpapan%20Superblock%20(BSB)!5e0!3m2!1sen!2sid!4v1765192927070!5m2!1sen!2sid"
          width="100%"
          height="100%"
          style="border:0;"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  </section>
</template>
