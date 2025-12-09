<script setup>
import ProductCard from '@/components/global/ProductCard.vue'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  categoryName: {
    type: String,
    required: true,
  },
})

const formatPrice = (val) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(val)
</script>

<template>
  <ProductCard
    :title="props.product.name"
    :price="formatPrice(props.product.price)"
    :rating="props.product.rating"
    :image="props.product.image"
    :category="props.categoryName"
  />
</template>