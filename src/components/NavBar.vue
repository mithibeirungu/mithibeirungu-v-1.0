<script setup lang="ts">
import { useThemeStore } from '@/stores/theme'
import { profile } from '@/data/portfolio'

const theme = useThemeStore()
</script>

<template>
  <header class="navbar">
    <div class="container nav-inner">
      <RouterLink to="/" class="brand">
        <span class="brand-mark" aria-hidden="true">◆</span>
        <span>{{ profile.displayName }}</span>
      </RouterLink>

      <nav class="nav-links" aria-label="Main navigation">
        <RouterLink to="/">Nyumbani <small>Home</small></RouterLink>
        <RouterLink to="/projects">Miradi <small>Projects</small></RouterLink>
        <RouterLink to="/about">Kuhusu <small>About</small></RouterLink>
        <RouterLink to="/contact">Wasiliana <small>Contact</small></RouterLink>

        <button
          type="button"
          class="theme-toggle"
          @click="theme.toggle()"
          :aria-label="`Switch to ${theme.mode === 'light' ? 'dark' : 'light'} mode`"
        >
          {{ theme.mode === 'light' ? '🌙 Giza' : '☀️ Mwanga' }}
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  background-color: var(--bg-soft);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 20;
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 64px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--fg-strong);
  text-decoration: none;
}

.brand-mark {
  color: var(--accent-terracotta);
  font-size: 1.1rem;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1.15rem;
  flex-wrap: wrap;
}

.nav-links a {
  color: var(--fg);
  font-size: 0.92rem;
  font-weight: 500;
  text-decoration: none;
}

.nav-links a small {
  color: var(--fg-muted);
  font-size: 0.72rem;
  margin-left: 0.2rem;
}

.nav-links a.router-link-active {
  color: var(--accent-terracotta);
  font-weight: 700;
}

.theme-toggle {
  background: var(--bg-card);
  color: var(--fg-strong);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 0.35rem 0.7rem;
  font-size: 0.82rem;
  font-family: var(--font-mono);
  cursor: pointer;
}

@media (max-width: 680px) {
  .nav-inner {
    flex-direction: column;
    align-items: flex-start;
    padding: 0.75rem 1.25rem;
  }

  .nav-links {
    gap: 0.75rem;
    width: 100%;
  }

  .nav-links a small {
    display: none;
  }
}
</style>
