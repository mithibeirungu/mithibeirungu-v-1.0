<script setup lang="ts">
import { computed } from 'vue'
import { profile, projects, skillGroups } from '@/data/portfolio'
import AfricanBorder from '@/components/AfricanBorder.vue'
import ProjectCard from '@/components/ProjectCard.vue'

const featuredProjects = computed(() => projects.filter((p) => p.featured))
</script>

<template>
  <div class="container">
    <section class="hero">
      <p class="section-label">Habari · Welcome</p>
      <h1>{{ profile.displayName }}</h1>
      <p class="tagline">{{ profile.tagline }}</p>
      <p class="bio">{{ profile.bio }}</p>
      <div class="hero-actions">
        <RouterLink to="/projects" class="btn btn-primary">Miradi / View Projects</RouterLink>
        <RouterLink to="/contact" class="btn btn-outline">Wasiliana / Get in Touch</RouterLink>
      </div>
    </section>

    <AfricanBorder subtle />

    <section class="section">
      <div class="section-header">
        <div>
          <p class="section-label">Miradi Bora · Featured Work</p>
          <h2>Selected Projects</h2>
        </div>
        <RouterLink to="/projects" class="view-all">All projects →</RouterLink>
      </div>

      <div class="grid">
        <ProjectCard v-for="project in featuredProjects" :key="project.slug" :project="project" />
      </div>
    </section>

    <AfricanBorder subtle />

    <section class="section">
      <p class="section-label">Ujuzi · Skills Snapshot</p>
      <h2>Tools &amp; Technologies</h2>
      <div class="skills-grid">
        <div v-for="group in skillGroups" :key="group.label" class="skill-card">
          <h3>{{ group.label }}</h3>
          <ul>
            <li v-for="item in group.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  padding: 4rem 0 1.5rem;
  max-width: 720px;
}

.hero h1 {
  font-size: clamp(2.2rem, 5vw, 3.25rem);
  color: var(--fg-strong);
  line-height: 1.15;
  margin-bottom: 0.5rem;
}

.tagline {
  font-size: 1.2rem;
  color: var(--accent-olive);
  font-weight: 600;
  margin-bottom: 1rem;
}

.bio {
  font-size: 1rem;
  color: var(--fg);
  margin-bottom: 1.75rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.section {
  padding: 1rem 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

h2 {
  font-size: 1.65rem;
  color: var(--fg-strong);
  margin-bottom: 0.25rem;
}

.view-all {
  font-weight: 600;
  font-size: 0.92rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.25rem;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.skill-card {
  background: var(--bg-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.1rem;
}

.skill-card h3 {
  font-size: 0.92rem;
  color: var(--accent-terracotta);
  margin-bottom: 0.65rem;
}

.skill-card ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
}

.skill-card li {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  padding: 0.2rem 0.45rem;
  background: var(--bg-card);
  border-radius: 4px;
  color: var(--fg);
}
</style>
