<script setup lang="ts">
import { RouterView } from 'vue-router'
import GlobalFooter from '@/components/GlobalFooter.vue'
import GlobalHeader from '@/components/GlobalHeader.vue'
</script>

<template>
  <a-layout class="basic-layout">
    <GlobalHeader />

    <a-layout-content class="basic-layout__main">
      <div class="basic-layout__inner">
        <RouterView />
      </div>
    </a-layout-content>

    <GlobalFooter />
  </a-layout>
</template>

<style scoped>
.basic-layout {
  min-height: 100vh;
}

.basic-layout__main {
  flex: 1;
  padding: 24px;
  background: #f5f5f5;
}

.basic-layout__inner {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .basic-layout__main {
    padding: 16px;
  }
}
</style>

<style>
html,
body,
#app {
  min-height: 100%;
}
</style>
