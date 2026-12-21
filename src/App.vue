<script setup lang="ts">
import { useThemeStore } from '@/stores/theme'
import NavBar from '@/components/NavBar.vue'
import FooterBar from '@/components/FooterBar.vue'

// Initialize theme store so saved preference applies on first load
useThemeStore()
</script>

<template>
  <div class="layout">
    <NavBar />
    <main class="main">
      <RouterView />
    </main>
    <FooterBar />
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
}
</style>
