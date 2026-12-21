<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { projects } from '@/data/portfolio'
import AfricanBorder from '@/components/AfricanBorder.vue'

const route = useRoute()
const project = computed(() => projects.find((p) => p.slug === route.params.slug))
</script>

<template>
  <div class="container page">
    <RouterLink to="/projects" class="back">← Rudi / Back to Projects</RouterLink>

    <article v-if="project" class="detail">
      <p class="section-label">{{ project.swahiliTag }} · {{ project.category }}</p>
      <h1>{{ project.title }}</h1>
      <p class="lead">{{ project.description }}</p>

      <ul class="stack">
        <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
      </ul>

      <AfricanBorder subtle />

      <h2>Key Highlights · Mambo Muhimu</h2>
      <ul class="highlights">
        <li v-for="item in project.highlights" :key="item">{{ item }}</li>
      </ul>

      <div v-if="project.repoUrl" class="actions">
        <a
          :href="project.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
        >
          View on GitHub →
        </a>
      </div>
    </article>

    <div v-else class="not-found">
      <h1>Project not found</h1>
      <p>The project you are looking for does not exist.</p>
      <RouterLink to="/projects" class="btn btn-primary">Back to Projects</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 3rem 1.25rem;
  max-width: 780px;
}

.back {
  display: inline-block;
  margin-bottom: 1.5rem;
  font-weight: 600;
  font-size: 0.9rem;
}

h1 {
  font-size: 2.3rem;
  color: var(--fg-strong);
  margin-bottom: 0.75rem;
}

.lead {
  font-size: 1.05rem;
  color: var(--fg);
  margin-bottom: 1.25rem;
}

.stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
}

.stack li {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  padding: 0.25rem 0.6rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 4px;
}

h2 {
  font-size: 1.35rem;
  color: var(--fg-strong);
  margin-bottom: 0.75rem;
}

.highlights {
  padding-left: 1.25rem;
  margin-bottom: 2rem;
}

.highlights li {
  margin-bottom: 0.45rem;
}

.not-found {
  padding: 2rem 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}
</style>
