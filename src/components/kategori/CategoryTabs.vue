<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  tabs: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])

const selectTab = (id) => {
  emit('update:modelValue', id)
}
</script>

<template>
  <div
    class="flex flex-wrap gap-2 mb-8 bg-white/80 border border-slate-200 rounded-full px-2 py-2 shadow-sm"
  >
    <button
      v-for="tab in props.tabs"
      :key="tab.id"
      class="px-4 py-1.5 rounded-full text-xs md:text-sm font-medium transition"
      :class="
        props.modelValue === tab.id
          ? 'bg-blue-600 text-white shadow-sm'
          : 'text-slate-600 hover:bg-slate-100'
      "
      @click="selectTab(tab.id)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>