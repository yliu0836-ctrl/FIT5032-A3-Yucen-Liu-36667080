<script setup>
import { ref, reactive } from 'vue'

const form = reactive({
  name: '',
  email: '',
  phone: '',
  date: '',
  service: '',
  notes: '',
})

const errors = reactive({
  name: '',
  email: '',
  phone: '',
  date: '',
  service: '',
})

const submitted = ref(false)

const today = new Date().toISOString().split('T')[0]

function validate() {
  errors.name = ''
  errors.email = ''
  errors.phone = ''
  errors.date = ''
  errors.service = ''

  let valid = true

  if (form.name.trim() === '') {
    errors.name = 'Please enter your name.'
    valid = false
  }

  if (form.email.trim() === '') {
    errors.email = 'Please enter your email address.'
    valid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address.'
    valid = false
  }

  if (form.phone.trim() === '') {
    errors.phone = 'Please enter a phone number.'
    valid = false
  } else if (!/^[0-9 ()+-]{8,15}$/.test(form.phone)) {
    errors.phone = 'Phone must be 8–15 digits.'
    valid = false
  }

  if (form.date === '') {
    errors.date = 'Please choose a date.'
    valid = false
  } else if (form.date < today) {
    errors.date = 'Date cannot be in the past.'
    valid = false
  }

  if (form.service === '') {
    errors.service = 'Please select a service.'
    valid = false
  }

  return valid
}

function handleSubmit() {
  if (validate()) {
    submitted.value = true
  } else {
    submitted.value = false
  }
}
</script>

<template>
  <main class="page">
    <h1>Health Services</h1>
    <p>Book a telehealth consultation or in-person appointment below.</p>

    <form class="booking-form" @submit.prevent="handleSubmit" novalidate>
      <div class="field">
        <label for="name">Full name *</label>
        <input id="name" v-model="form.name" type="text" />
        <span v-if="errors.name" class="error">{{ errors.name }}</span>
      </div>

      <div class="field">
        <label for="email">Email *</label>
        <input id="email" v-model="form.email" type="email" />
        <span v-if="errors.email" class="error">{{ errors.email }}</span>
      </div>

      <div class="field">
        <label for="phone">Phone *</label>
        <input id="phone" v-model="form.phone" type="text" />
        <span v-if="errors.phone" class="error">{{ errors.phone }}</span>
      </div>

      <div class="field">
        <label for="date">Preferred date *</label>
        <input id="date" v-model="form.date" type="date" :min="today" />
        <span v-if="errors.date" class="error">{{ errors.date }}</span>
      </div>

      <div class="field">
        <label for="service">Service type *</label>
        <select id="service" v-model="form.service">
          <option value="">-- Please choose --</option>
          <option value="telehealth">Telehealth consultation</option>
          <option value="inperson">In-person appointment</option>
          <option value="chronic">Chronic-care check-up</option>
        </select>
        <span v-if="errors.service" class="error">{{ errors.service }}</span>
      </div>

      <div class="field">
        <label for="notes">Additional notes (optional)</label>
        <textarea
          id="notes"
          v-model="form.notes"
          maxlength="200"
          rows="3"
        ></textarea>
        <span class="hint">{{ form.notes.length }}/200 characters</span>
      </div>

      <button type="submit" class="submit-btn">Book Appointment</button>
    </form>

    <p v-if="submitted" class="success" role="status">
      ✅ Thank you, {{ form.name }}! Your appointment request has been received.
    </p>
  </main>
</template>

<style scoped>
.booking-form {
  max-width: 500px;
  margin-top: 2rem;
}

.field {
  display: flex;
  flex-direction: column;
  margin-bottom: 1.2rem;
}

.field label {
  font-weight: bold;
  color: #1a5276;
  margin-bottom: 0.3rem;
}

.field input,
.field select,
.field textarea {
  padding: 0.6rem;
  border: 1px solid #999;
  border-radius: 6px;
  font-size: 1rem;
}

.error {
  color: #c0392b;
  font-size: 0.9rem;
  margin-top: 0.3rem;
}

.hint {
  color: #777;
  font-size: 0.85rem;
  margin-top: 0.3rem;
}

.submit-btn {
  background: #1a5276;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-size: 1.1rem;
  cursor: pointer;
}

.submit-btn:hover {
  background: #14405c;
}

.success {
  margin-top: 1.5rem;
  padding: 1rem;
  background: #d4efdf;
  color: #1e7e34;
  border-radius: 6px;
  font-weight: bold;
}
</style>