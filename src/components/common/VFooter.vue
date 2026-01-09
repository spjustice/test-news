<script setup lang="ts"></script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__content">
        <p class="footer__copyright text-small">
          Copyright 2025 Test. All rights reserved.
        </p>
        <div class="footer__links">
          <a
            href="mailto:info@test.com"
            class="footer__link text-small"
          >
            <img
              src="@/assets/icons/mail.svg"
              alt="Mail icon"
            >
            info@test.com
          </a>
          <a
            href="tel:+380953908751"
            class="footer__link text-small"
          >
            <img
              src="@/assets/icons/phone.svg"
              alt="Phone icon"
            >
            +380 95 390 87 51
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 32px 0;
  background: var(--color-white);
  box-shadow: 0 -4px 10px 0 #00000012;
}

.footer__content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  
}

@media (max-width: 991.98px) {
  .footer__content {
    flex-direction: column;
    text-align: center;
  }
}

.footer__links {
  display: flex;
  align-items: center;
  gap: 24px;
}

.footer__link {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-purple);
  text-decoration: none;
}
</style>
