<script setup lang="ts">
defineProps<{
  subtle?: boolean
}>()
</script>

<template>
  <div class="african-divider" :class="{ subtle }" aria-hidden="true">
    <svg width="100%" height="12" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="kikoi-geo" width="48" height="12" patternUnits="userSpaceOnUse">
          <polygon points="0,6 6,0 12,6 6,12" fill="var(--accent-terracotta)" />
          <polygon points="16,6 20,2 24,6 20,10" fill="var(--accent-ochre)" />
          <polygon points="28,6 34,0 40,6 34,12" fill="var(--accent-olive)" />
          <circle cx="44" cy="6" r="1.8" fill="var(--accent-clay)" />
        </pattern>
      </defs>
      <rect width="100%" height="12" fill="url(#kikoi-geo)" />
    </svg>
  </div>
</template>

<style scoped>
.african-divider {
  width: 100%;
  height: 12px;
  opacity: 0.85;
  overflow: hidden;
}

.african-divider.subtle {
  opacity: 0.45;
  margin: 2.5rem 0;
}
</style>
