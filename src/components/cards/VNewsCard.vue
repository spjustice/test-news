<script setup lang="ts">
import type { NewsItem } from '@/api/news';

const { newsItem } = defineProps<{
  newsItem: NewsItem;
}>();

</script>

<template>
  <div class="news-card">
    <div class="news-card__image">
      <img
        :src="newsItem.image"
        alt="News image"
      >
    </div>
    <router-link
      :to="`/news/${newsItem.id}`"
      class="news-card__title h2"
    >
      {{ newsItem.title }}
    </router-link>
    <p class="news-card__description text">
      {{ newsItem.summary }}
    </p>
    <div class="news-card__info">
      <div class="news-card__date text-small">
        <img
          src="@/assets/icons/calendar.svg"
          alt="Calendar icon"
        >
        {{ newsItem.date }}
      </div>
      <div class="news-card__divide text-small">
        |
      </div>
      <p class="news-card__author text-small">
        written by {{ newsItem.author }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.news-card {
  display: flex;
  flex-direction: column;
}

.news-card__image {
  position: relative;
  width: 100%;
  height: 0;
  margin-bottom: 16px;
  padding-bottom: 65%;
  overflow: hidden;
  border-radius: 8px;
}

.news-card__image img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.news-card__title {
  margin-bottom: 8px;
  color: var(--color-purple);
  text-decoration: none;
}

.news-card__description {
  margin-bottom: 8px;
}

.news-card__info {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
}

.news-card__date {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-light-gray-200);
}

.news-card__divide {
  color: var(--color-light-gray-200);
}

.news-card__author {
  color: var(--color-light-gray-200);
}
</style>
