import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/test-coding',
      name: 'test-coding',
      component: () => import('@/views/testlivecoding.vue'),
      meta: { layout: 'blank' },
    },

    {
      path: '/',
      name: 'beranda',
      component: () => import('@/views/HomeView.vue'),
    },

    {
      path: '/kategori',
      name: 'kategori',
      component: () => import('@/views/CategoryView.vue'),
    },

    {
      path: '/produk',
      name: 'produk',
      component: () => import('@/views/ProductView.vue'),
    },

    {
      path: '/promo',
      name: 'promo',
      component: () => import('@/views/PromoView.vue'),
    },

    {
      path: '/tentang',
      name: 'tentang',
      component: () => import('@/views/AboutView.vue'),
    },

    {
      path: '/keranjang',
      name: 'keranjang',
      component: () => import('@/views/CartView.vue'),
    },

    {
      path: '/checkout',
      name: 'checkout',
      component: () => import('@/views/CheckoutView.vue'),
    },

    {
      path: '/checkout/sukses',
      name: 'checkout-success',
      component: () => import('@/views/CheckoutSuccessView.vue'),
    },

    {
      path: '/pelacakan',
      name: 'pelacakan',
      component: () => import('@/views/TrackOrderView.vue'),
    },

    {
      path: '/profil',
      name: 'profil',
      component: () => import('@/views/ProfileView.vue'),
    },
  ],

  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
