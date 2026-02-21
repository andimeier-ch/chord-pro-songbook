import SongList from '@/pages/SongList.vue';
import SongText from '@/pages/SongText.vue';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/songs' },
    { path: '/songs', component: SongList },
    { path: '/song/:slug', name: 'song', component: SongText },
  ],
});

export default router;
