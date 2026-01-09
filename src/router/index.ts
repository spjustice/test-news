import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/news',
      name: 'news',
      component: () => import('@/pages/VNews.vue'),
    },
    {
      path: '/news/:id',
      name: 'news-detail',
      component: () => import('@/pages/VNewsDetail.vue'),
    },
  ],
});

export default router;
