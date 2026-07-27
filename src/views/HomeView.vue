<script setup>
import { RouterLink } from 'vue-router'

const features = [
  {
    icon: '🩺',
    title: 'Telehealth Consultations',
    text: 'Book online appointments with health professionals from home.',
  },
  {
    icon: '📍',
    title: 'Find Services Near You',
    text: 'Locate nearby clinics, pharmacies, and community health services.',
  },
  {
    icon: '💊',
    title: 'Chronic-Care Reminders',
    text: 'Stay on top of medications and appointments with gentle reminders.',
  },
]
</script>

<template>
  <div class="home">
    <!-- 主视觉区 -->
    <section class="hero">
      <div class="hero-content">
        <h1>Welcome to ElderConnect</h1>
        <p class="tagline">
          Helping older adults stay independent, connected, and in control of
          their health.
        </p>
        <div class="hero-actions">
          <RouterLink to="/services" class="btn btn-primary">
            Book an Appointment
          </RouterLink>
          <RouterLink to="/map" class="btn btn-outline">
            Find Services
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 特色功能区 -->
    <section class="features page">
      <h2>How We Help</h2>
      <div class="feature-grid">
        <div v-for="feature in features" :key="feature.title" class="feature-card">
          <div class="feature-icon">{{ feature.icon }}</div>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.text }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%);
  color: white;
  padding: 5rem 2rem;
  text-align: center;
}

.hero-content {
  max-width: 750px;
  margin: 0 auto;
}

.hero h1 {
  color: white;
  font-size: 2.75rem;
  margin-bottom: 1rem;
}

.tagline {
  color: #eaf2f8;
  font-size: 1.35rem;
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  display: inline-block;
  padding: 0.85rem 1.75rem;
  border-radius: var(--radius);
  font-size: 1.1rem;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn-primary {
  background: var(--color-accent);
  color: #4a2f00;
}

.btn-outline {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.features {
  text-align: center;
}

.features h2 {
  font-size: 2rem;
  margin-bottom: 2.5rem;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: var(--color-surface);
  border-radius: var(--radius);
  padding: 2rem 1.5rem;
  box-shadow: var(--shadow);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.feature-icon {
  font-size: 2.5rem;
  margin-bottom: 0.75rem;
}

.feature-card h3 {
  margin-bottom: 0.5rem;
}

.feature-card p {
  color: var(--color-text-muted);
}

@media (max-width: 576px) {
  .hero {
    padding: 3rem 1.5rem;
  }
  .hero h1 {
    font-size: 2rem;
  }
  .tagline {
    font-size: 1.1rem;
  }
}
</style>