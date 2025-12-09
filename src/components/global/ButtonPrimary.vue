<script setup>
defineProps<{
  label: string
  type?: "button" | "submit"
}>()
</script>

<template>
  <button
    :type="type || 'button'"
    class="px-5 py-2.5 rounded-full bg-blue-600 text-white text-sm font-medium shadow hover:bg-blue-700 active:scale-95 transition"
  >
    {{ label }}
  </button>
</template>
