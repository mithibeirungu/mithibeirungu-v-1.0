<script setup lang="ts">
import type { Project } from '@/data/portfolio'

defineProps<{
  project: Project
}>()
</script>

<template>
  <article class="card">
    <div class="card-top">
      <span class="tag">{{ project.swahiliTag }}</span>
      <span class="category">{{ project.category }}</span>
    </div>

    <h3>
      <RouterLink :to="`/projects/${project.slug}`">{{ project.title }}</RouterLink>
    </h3>
    <p class="summary">{{ project.summary }}</p>

    <ul class="stack">
      <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
    </ul>

    <div class="card-actions">
      <RouterLink :to="`/projects/${project.slug}`" class="more">
        Angalia zaidi / View details →
      </RouterLink>
    </div>
  </article>
</template>

<style scoped>
.card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-top: 4px solid var(--accent-terracotta);
  border-radius: var(--radius);
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
}

.tag {
  color: var(--accent-ochre);
  font-weight: 600;
}

.category {
  background: var(--bg-soft);
  border: 1px solid var(--border);
  padding: 0.15rem 0.45rem;
  border-radius: 4px;
  color: var(--fg-muted);
}

h3 a {
  color: var(--fg-strong);
  font-size: 1.2rem;
}

.summary {
  color: var(--fg);
  font-size: 0.94rem;
}

.stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
  margin-top: auto;
}

.stack li {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  padding: 0.2rem 0.5rem;
  background: var(--bg-soft);
  border-radius: 4px;
  color: var(--fg-muted);
}

.more {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--accent-terracotta);
}
</style>
