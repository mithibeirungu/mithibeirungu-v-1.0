<script setup lang="ts">
import { experience, profile, skillGroups } from '@/data/portfolio'
import AfricanBorder from '@/components/AfricanBorder.vue'
</script>

<template>
  <div class="container page">
    <p class="section-label">Kuhusu · About Me</p>
    <h1>{{ profile.fullName }}</h1>
    <p class="bio">{{ profile.bio }}</p>

    <AfricanBorder subtle />

    <section class="block">
      <p class="section-label">Uzoefu · Experience</p>
      <h2>Work History</h2>
      <div class="timeline">
        <article v-for="job in experience" :key="`${job.company}-${job.period}`" class="role">
          <div class="role-head">
            <h3>{{ job.role }}</h3>
            <span class="period">{{ job.period }}</span>
          </div>
          <p class="company">{{ job.company }} · {{ job.location }}</p>
          <ul>
            <li v-for="point in job.points" :key="point">{{ point }}</li>
          </ul>
        </article>
      </div>
    </section>

    <AfricanBorder subtle />

    <section class="block">
      <p class="section-label">Elimu · Education</p>
      <div class="edu-card">
        <h3>Bachelor of Science in Computer Science &amp; Information Technology</h3>
        <p class="company">The East African University · Kitengela, Kenya · 2024</p>
        <p>Graduated with Second Class Honors. Active ICT Club member (FIKA project).</p>
      </div>
    </section>

    <AfricanBorder subtle />

    <section class="block">
      <p class="section-label">Ujuzi · Skills</p>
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
.page {
  padding: 3rem 1.25rem;
}

h1 {
  font-size: 2.2rem;
  color: var(--fg-strong);
  margin-bottom: 0.75rem;
}

h2 {
  font-size: 1.5rem;
  color: var(--fg-strong);
  margin-bottom: 1.25rem;
}

.bio {
  max-width: 720px;
  font-size: 1.02rem;
}

.timeline {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.role,
.edu-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-left: 4px solid var(--accent-olive);
  border-radius: var(--radius);
  padding: 1.25rem;
}

.role-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.role h3,
.edu-card h3 {
  color: var(--fg-strong);
  font-size: 1.1rem;
}

.period {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--accent-terracotta);
}

.company {
  font-size: 0.9rem;
  color: var(--fg-muted);
  margin: 0.2rem 0 0.65rem;
}

.role ul {
  padding-left: 1.2rem;
}

.role li {
  margin-bottom: 0.3rem;
  font-size: 0.94rem;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}

.skill-card {
  background: var(--bg-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1rem;
}

.skill-card h3 {
  font-size: 0.9rem;
  color: var(--accent-terracotta);
  margin-bottom: 0.6rem;
}

.skill-card ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
}

.skill-card li {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  padding: 0.2rem 0.45rem;
  background: var(--bg-card);
  border-radius: 4px;
}
</style>
