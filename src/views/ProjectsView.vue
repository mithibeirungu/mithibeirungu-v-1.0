<script setup lang="ts">
import { computed, ref } from 'vue'
import { projects } from '@/data/portfolio'
import ProjectCard from '@/components/ProjectCard.vue'

const categories = ['All', 'Web', 'Full-Stack', 'Automation', 'UI/UX'] as const
const activeCategory = ref<(typeof categories)[number]>('All')

const filteredProjects = computed(() => {
  if (activeCategory.value === 'All') return projects
  return projects.filter((p) => p.category === activeCategory.value)
})
</script>

<template>
  <div class="container page">
    <p class="section-label">Miradi · Projects</p>
    <h1>My Work</h1>
    <p class="intro">
      A collection of web applications, automation scripts, and UI/UX projects built with Vue.js,
      TypeScript, Ruby on Rails, and Python.
    </p>

    <div class="filters" role="group" aria-label="Filter projects by category">
      <button
        v-for="category in categories"
        :key="category"
        type="button"
        class="filter-btn"
        :class="{ active: activeCategory === category }"
        @click="activeCategory = category"
      >
        {{ category }}
      </button>
    </div>

    <div class="grid">
      <ProjectCard v-for="project in filteredProjects" :key="project.slug" :project="project" />
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 3rem 1.25rem;
}

h1 {
  font-size: 2.2rem;
  color: var(--fg-strong);
  margin-bottom: 0.5rem;
}

.intro {
  max-width: 640px;
  color: var(--fg-muted);
  margin-bottom: 1.5rem;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
}

.filter-btn {
  padding: 0.4rem 0.9rem;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--bg-soft);
  color: var(--fg);
  font-family: var(--font-mono);
  font-size: 0.82rem;
  cursor: pointer;
}

.filter-btn.active {
  background: var(--accent-terracotta);
  border-color: var(--accent-terracotta);
  color: #fbf1c7;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.25rem;
}
</style>
