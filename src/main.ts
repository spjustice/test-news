import '@/assets/css/reset.css';
import '@/assets/css/fonts.css';
import '@/assets/css/config.css';
import '@/assets/css/global.css';

import { createPinia } from 'pinia';
import { createApp } from 'vue';

import App from './App.vue';
import router from './router';

const app = createApp(App);

app.use(createPinia());
app.use(router);

app.mount('#app');
