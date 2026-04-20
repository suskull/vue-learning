import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: () => ({ top: 0 }), // Reset scroll on route change
  routes: [
    {
      path: '/',
      redirect: '/week/1',
    },
    {
      path: '/week/1',
      name: 'week1',
      component: () => import('../views/Week1View.vue'),
      meta: { title: 'Week 1: Foundations' },
    },
    {
      path: '/week/2',
      name: 'week2',
      component: () => import('../views/Week2View.vue'),
      meta: { title: 'Week 2: Templates & Components' },
    },
    {
      // Catch-all 404
      path: '/:pathMatch(.*)*',
      redirect: '/week/1',
    },
  ],
})

export default router
