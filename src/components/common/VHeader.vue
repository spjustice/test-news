<script setup lang="ts"></script>

<template>
  <header class="header">
    <div class="container">
      <div class="header__content">
        <router-link
          to="/news"
          class="header__logo logo"
        >
          <img
            src="@/assets/images/logo.png" 
            alt="Logo"
          >
        </router-link>
        <div class="header__profile profile">
          <span class="profile__name text">Ronnie Radke</span>
          <div class="profile__image">
            <img
              src="@/assets/images/mock/profile/profile.png" 
              alt="Profile photo"
            >
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.logo {
  width: 120px;
}

.logo img {
  width: 100%;
  height: 100%;
}

.header {
  position: sticky;
  top: 0;
  z-index: 1000;
  padding: 16px 0;
  background: var(--color-white);
  box-shadow: 0 4px 10px 0 #00000012;
}

.header__content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.profile {
  display: flex;
  align-items: center;
  gap: 12px;
}

.profile__image {
  width: 44px;
  height: 44px;
  overflow: hidden;
  border-radius: 50%;
}

.profile__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

</style>
