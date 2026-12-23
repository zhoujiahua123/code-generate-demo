<script setup lang="ts">
import { siteConfig } from '@/config'

const currentYear = new Date().getFullYear()
</script>

<template>
  <a-layout-footer class="global-footer">
    <p class="global-footer__copyright">
      Copyright © {{ currentYear }} {{ siteConfig.title }} · All Rights Reserved
    </p>
    <p class="global-footer__meta">基于 Vue 3 + Ant Design Vue 构建</p>
  </a-layout-footer>
</template>

<style scoped>
.global-footer {
  padding: 20px 24px;
  color: rgba(0, 0, 0, 0.45);
  text-align: center;
  background: #fff;
  border-top: 1px solid #f0f0f0;
}

.global-footer__copyright {
  margin: 0;
  font-size: 14px;
}

.global-footer__meta {
  margin: 4px 0 0;
  font-size: 12px;
}

@media (max-width: 768px) {
  .global-footer {
    padding: 16px;
  }
}
</style>
