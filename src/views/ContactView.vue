<script setup lang="ts">
import { ref } from 'vue'
import { profile } from '@/data/portfolio'

const name = ref('')
const email = ref('')
const message = ref('')
const sent = ref(false)

function handleSubmit() {
  const subject = encodeURIComponent(`Portfolio Inquiry from ${name.value || 'Visitor'}`)
  const body = encodeURIComponent(`${message.value}\n\n— ${name.value} (${email.value})`)
  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  sent.value = true
}
</script>

<template>
  <div class="container page">
    <p class="section-label">Wasiliana · Contact</p>
    <h1>Let’s Work Together</h1>
    <p class="intro">
      Open to Software Engineering, Web Development, ICT Support, and Systems roles in Nairobi or
      remote.
    </p>

    <div class="grid">
      <div class="info-card">
        <h2>Direct Details</h2>
        <p>
          <strong>Email:</strong> <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
        </p>
        <p>
          <strong>Phone:</strong> <a :href="`tel:${profile.phone}`">{{ profile.phone }}</a>
        </p>
        <p><strong>Location:</strong> {{ profile.location }}</p>
        <p>
          <strong>GitHub:</strong>
          <a :href="profile.github" target="_blank" rel="noopener noreferrer"
            >github.com/mithibeirungu</a
          >
        </p>
        <p>
          <strong>LinkedIn:</strong>
          <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer"
            >linkedin.com/in/mithibe-irungu</a
          >
        </p>
      </div>

      <form class="form-card" @submit.prevent="handleSubmit">
        <label>
          <span>Jina / Name</span>
          <input v-model="name" type="text" required placeholder="Your name" />
        </label>

        <label>
          <span>Barua pepe / Email</span>
          <input v-model="email" type="email" required placeholder="you@example.com" />
        </label>

        <label>
          <span>Ujumbe / Message</span>
          <textarea v-model="message" rows="4" required placeholder="How can we collaborate?" />
        </label>

        <button type="submit" class="btn btn-primary">Tuma / Send Message</button>
        <p v-if="sent" class="note">Opening your email client with your message…</p>
      </form>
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
  color: var(--fg-muted);
  max-width: 600px;
  margin-bottom: 2rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.info-card,
.form-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.info-card h2 {
  color: var(--fg-strong);
  font-size: 1.2rem;
}

label {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--fg-strong);
}

input,
textarea {
  background: var(--bg);
  color: var(--fg-strong);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 0.6rem 0.75rem;
  font-family: var(--font-sans);
  font-size: 0.95rem;
}

input:focus,
textarea:focus {
  outline: 2px solid var(--accent-terracotta);
  outline-offset: 1px;
}

.note {
  font-size: 0.85rem;
  color: var(--accent-olive);
}
</style>
