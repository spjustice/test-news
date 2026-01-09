<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

import { fetchNews, type NewsItem } from '@/api/news';

const route = useRoute();
const newsItem = ref<NewsItem | null>(null);
const loading = ref(true);

onMounted(async () => {
  const list = await fetchNews();

  newsItem.value = list.find((n) => n.id === Number(route.params.id)) || null;
  loading.value = false;
});
</script>

<template>
  <section class="news-detail">
    <div class="container">
      <div v-if="loading">
        Loading…
      </div>
      <div
        v-else-if="newsItem"
        class="news-detail__content"
      >
        <div class="news-detail__image">
          <img
            :src="newsItem.image"
            alt="News image"
          >
        </div>
        <h1 class="news-detail__title h1">
          {{ newsItem.title }}
        </h1>
        <div class="news-detail__info">
          <div class="news-detail__date text-small">
            <img
              src="@/assets/icons/calendar.svg"
              alt="Calendar icon"
            >
            {{ newsItem.date }}
          </div>
          <div class="news-detail__divide text-small">
            |
          </div>
          <p class="news-detail__author text-small">
            written by {{ newsItem.author }}
          </p>
        </div>
        <!-- eslint-disable-next-line -->
        <p class="news-detail__description text" v-html="newsItem.description"></p>
      </div>
      <div v-else>
        News not found.
      </div>
    </div>
  </section>
</template>

<style scoped>
.news-detail {
  padding: 48px 0 72px;
}

.news-detail__image {
  height: 333px;
  margin-bottom: 16px;
  overflow: hidden;
  border-radius: 16px;
}

.news-detail__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.news-detail__title {
  margin-bottom: 16px;
}

.news-detail__info {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 32px;
}

.news-detail__date {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-light-gray-200);
}

.news-detail__divide {
  color: var(--color-light-gray-200);
}

.news-detail__author {
  color: var(--color-light-gray-200);
}

.news-detail__description :deep p {
  position: relative;
  margin-bottom: 24px;
}

.news-detail__description :deep q{
  display: block;
  padding-left: 10px;
  font-weight: bold;
}

.news-detail__description :deep q::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 2px;
  background: var(--color-purple);
  border-radius: 10px;
}
</style>