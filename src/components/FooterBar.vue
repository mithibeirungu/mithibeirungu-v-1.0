<script setup lang="ts">
import { profile } from '@/data/portfolio'
import AfricanBorder from './AfricanBorder.vue'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <AfricanBorder />
    <div class="container footer-inner">
      <p class="copy">© {{ year }} {{ profile.displayName }} · {{ profile.location }}</p>
      <div class="links">
        <a :href="`mailto:${profile.email}`">Email</a>
        <a :href="profile.github" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: 4rem;
  background-color: var(--bg-soft);
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.5rem 1.25rem;
  font-size: 0.88rem;
  color: var(--fg-muted);
}

.links {
  display: flex;
  gap: 1.25rem;
}

.links a {
  color: var(--fg);
  font-weight: 500;
}

@media (max-width: 640px) {
  .footer-inner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
