<script setup lang="ts">
import { onMounted, ref } from 'vue';

import { fetchNews, type NewsItem } from '@/api/news';
import VNewsCard from '@/components/cards/VNewsCard.vue';

const news = ref<NewsItem[]>([]);
const loading = ref(true);

onMounted(async () => {
  news.value = await fetchNews();
  loading.value = false;
});
</script>

<template>
  <section class="news-page">
    <div class="container">
      <div class="news-page__content">
        <h1 class="news-page__title h1">
          Last news
        </h1>
        <div v-if="loading">
          Loading…
        </div>
        <div
          v-else
          class="news-page__list"
        >
          <VNewsCard
            v-for="item in news"
            :key="item.id"
            :news-item="item"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.news-page {
  padding: 48px 0 72px;
}

.news-page__title {
  margin-bottom: 40px;
}

.news-page__list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 40px 30px;
}
</style>
