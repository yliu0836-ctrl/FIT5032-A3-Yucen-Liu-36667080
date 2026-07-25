<script setup>
import { ref, reactive, computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import StarRating from '../components/StarRating.vue'

const auth = useAuthStore()

const clinics = reactive([
  {
    id: 1,
    name: 'Clayton Community Health Centre',
    type: 'General Practice',
    suburb: 'Clayton',
    phone: '(03) 9001 1234',
    ratings: [5, 4, 4],
  },
  {
    id: 2,
    name: 'Springvale Medical Clinic',
    type: 'General Practice',
    suburb: 'Springvale',
    phone: '(03) 9002 5678',
    ratings: [3, 4],
  },
  {
    id: 3,
    name: 'Monash Pharmacy Plus',
    type: 'Pharmacy',
    suburb: 'Clayton',
    phone: '(03) 9003 9012',
    ratings: [5, 5, 4, 5],
  },
  {
    id: 4,
    name: 'Oakleigh Allied Health',
    type: 'Physiotherapy',
    suburb: 'Oakleigh',
    phone: '(03) 9004 3456',
    ratings: [],
  },
  {
    id: 5,
    name: 'Glen Waverley Community Pharmacy',
    type: 'Pharmacy',
    suburb: 'Glen Waverley',
    phone: '(03) 9005 7890',
    ratings: [4, 3, 4],
  },
])

const searchQuery = ref('')

const filteredClinics = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (q === '') {
    return clinics
  }
  return clinics.filter(
    (c) =>
      c.name.toLowerCase().includes(q) || c.suburb.toLowerCase().includes(q),
  )
})

function averageRating(clinic) {
  if (clinic.ratings.length === 0) {
    return 0
  }
  const sum = clinic.ratings.reduce((total, r) => total + r, 0)
  return sum / clinic.ratings.length
}

function submitRating(clinic, score) {
  clinic.ratings.push(score)
}
</script>

<template>
  <main class="page">
    <h1>Find Services Near Me</h1>
    <p>Locate nearby clinics, pharmacies, and community health services.</p>

    <div class="search-box">
      <label for="clinic-search">Search by name or suburb</label>
      <input
        id="clinic-search"
        v-model="searchQuery"
        type="text"
        placeholder="e.g. Clayton, pharmacy..."
      />
    </div>

    <p class="result-count">{{ filteredClinics.length }} service(s) found</p>

    <ul class="clinic-list">
      <li v-for="clinic in filteredClinics" :key="clinic.id" class="clinic-card">
        <h2>{{ clinic.name }}</h2>
        <p class="clinic-type">{{ clinic.type }}</p>
        <p>📍 {{ clinic.suburb }}</p>
        <p>📞 {{ clinic.phone }}</p>

        <div class="rating-summary">
          <StarRating :model-value="averageRating(clinic)" readonly />
          <span v-if="clinic.ratings.length > 0" class="rating-text">
            {{ averageRating(clinic).toFixed(1) }} / 5
            ({{ clinic.ratings.length }} review<span v-if="clinic.ratings.length > 1">s</span>)
          </span>
          <span v-else class="rating-text">No reviews yet</span>
        </div>

        <div v-if="auth.isLoggedIn" class="rate-box">
          <span class="rate-label">Rate this service:</span>
          <StarRating :model-value="0" @rate="submitRating(clinic, $event)" />
        </div>
        <p v-else class="login-hint">Log in to rate this service.</p>
      </li>
    </ul>

    <p v-if="filteredClinics.length === 0" class="no-results">
      No services match your search. Try a different suburb.
    </p>
  </main>
</template>

<style scoped>
.search-box {
  margin: 1.5rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  max-width: 400px;
}

.search-box label {
  font-weight: bold;
  color: #1a5276;
}

.search-box input {
  padding: 0.6rem;
  border: 1px solid #1a5276;
  border-radius: 6px;
  font-size: 1rem;
}

.result-count {
  color: #555;
  font-style: italic;
}

.clinic-list {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.clinic-card {
  border: 1px solid #d0d3d4;
  border-radius: 8px;
  padding: 1.5rem;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.clinic-card h2 {
  color: #1a5276;
  font-size: 1.2rem;
  margin: 0 0 0.3rem;
}

.clinic-type {
  display: inline-block;
  background: #eaf2f8;
  color: #1a5276;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  font-size: 0.85rem;
}

.rating-summary {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.rating-text {
  color: #555;
  font-size: 0.9rem;
}

.rate-box {
  margin-top: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px dashed #d0d3d4;
}

.rate-label {
  display: block;
  font-size: 0.9rem;
  color: #1a5276;
  margin-bottom: 0.3rem;
}

.login-hint {
  margin-top: 0.75rem;
  font-size: 0.9rem;
  color: #777;
  font-style: italic;
}

.no-results {
  color: #922b21;
  font-weight: bold;
}
</style>