<script setup lang="ts">
import VFooter from './components/common/VFooter.vue';
import VHeader from './components/common/VHeader.vue';
</script>

<template>
  <div class="wrapper">
    <div class="main">
      <VHeader />
      <div class="content">
        <router-view />
      </div>
    </div>
    <VFooter />
  </div>
</template>

<style scoped>
.wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

.main {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}
</style>
