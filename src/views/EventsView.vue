<script setup>
const events = [
  {
    id: 1,
    title: 'Healthy Ageing Workshop',
    date: '2026-07-26',
    location: 'Clayton Community Centre',
    description: 'Learn practical tips for managing chronic conditions at home.',
  },
  {
    id: 2,
    title: 'Digital Health Literacy Session',
    date: '2026-07-27',
    location: 'Online (Zoom)',
    description: 'A gentle introduction to booking appointments and telehealth.',
  },
  {
    id: 3,
    title: 'Community Health Talk: Heart Health',
    date: '2026-08-05',
    location: 'Monash Health Hub',
    description: 'A GP-led talk on keeping your heart healthy after 65.',
  },
  {
    id: 4,
    title: 'Carers Support Meetup',
    date: '2026-08-10',
    location: 'Springvale Library',
    description: 'A relaxed gathering for family caregivers to share and connect.',
  },
]
</script>

<template>
  <main class="page">
    <h1>Community Events</h1>
    <p>Upcoming community health talks and activities.</p>

    <div class="event-list">
      <article v-for="event in events" :key="event.id" class="event-card">
        <h2>{{ event.title }}</h2>
        <p class="event-meta">
          <span>📅 {{ event.date }}</span>
          <span>📍 {{ event.location }}</span>
        </p>
        <p>{{ event.description }}</p>
      </article>
    </div>
  </main>
</template>

<style scoped>
.event-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.event-card {
  border: 1px solid #d0d3d4;
  border-radius: 8px;
  padding: 1.5rem;
  background-color: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.event-card h2 {
  color: #1a5276;
  margin-top: 0;
  font-size: 1.3rem;
}

.event-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  color: #555;
  font-size: 0.95rem;
}
</style>