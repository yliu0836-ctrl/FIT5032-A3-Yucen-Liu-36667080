<script setup>
import { reactive, ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { firebaseEnabled } from '../firebase/config'
import { useAppointments } from '../services/appointments'
import { sendAppointmentConfirmation } from '../services/email'

const auth = useAuthStore()
const { createAppointment } = useAppointments()
const form = reactive({ name: '', email: '', phone: '', date: '', service: '', notes: '' })
const errors = reactive({ name: '', email: '', phone: '', date: '', service: '' })
const status = ref('')
const submitting = ref(false)
const today = new Date().toISOString().split('T')[0]

function validate() {
  Object.keys(errors).forEach((key) => { errors[key] = '' })
  let valid = true
  if (!form.name.trim()) { errors.name = 'Please enter your name.'; valid = false }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { errors.email = 'Please enter a valid email address.'; valid = false }
  if (!/^[0-9 ()+-]{8,20}$/.test(form.phone)) { errors.phone = 'Enter a valid phone number.'; valid = false }
  if (!form.date || form.date < today) { errors.date = 'Choose a future appointment date.'; valid = false }
  if (!form.service) { errors.service = 'Please select a service.'; valid = false }
  return valid
}

async function handleSubmit() {
  status.value = ''
  if (!validate()) return
  submitting.value = true
  try {
    const appointment = { ...form, notes: form.notes.trim() }
    await createAppointment(appointment, auth.currentUser?.id)
    try {
      const emailResult = await sendAppointmentConfirmation(appointment)
      status.value = emailResult.local
        ? 'Appointment saved securely. Confirmation email will send after Cloudflare deployment.'
        : 'Appointment saved securely. A confirmation email has been sent.'
    } catch (error) {
      console.error('Appointment email failed:', error)
      status.value = 'Appointment saved securely, but the confirmation email could not be sent yet.'
    }
    Object.assign(form, { name: '', email: '', phone: '', date: '', service: '', notes: '' })
  } catch {
    status.value = 'We could not save your appointment. Please try again.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <main class="page">
    <h1>Book a Health Service</h1>
    <p>Appointments are stored securely and trigger a confirmation email in the deployed app.</p>
    <p v-if="!firebaseEnabled" class="setup-note" role="status">Demo mode is active. Firebase has not been configured.</p>

    <form class="booking-form" @submit.prevent="handleSubmit" novalidate>
      <div class="field"><label for="name">Full name *</label><input id="name" v-model="form.name" autocomplete="name" :aria-describedby="errors.name ? 'name-error' : undefined" /><span v-if="errors.name" id="name-error" class="error">{{ errors.name }}</span></div>
      <div class="field"><label for="email">Email *</label><input id="email" v-model="form.email" type="email" autocomplete="email" :aria-describedby="errors.email ? 'email-error' : undefined" /><span v-if="errors.email" id="email-error" class="error">{{ errors.email }}</span></div>
      <div class="field"><label for="phone">Phone *</label><input id="phone" v-model="form.phone" type="tel" autocomplete="tel" :aria-describedby="errors.phone ? 'phone-error' : undefined" /><span v-if="errors.phone" id="phone-error" class="error">{{ errors.phone }}</span></div>
      <div class="field"><label for="date">Preferred date *</label><input id="date" v-model="form.date" type="date" :min="today" :aria-describedby="errors.date ? 'date-error' : undefined" /><span v-if="errors.date" id="date-error" class="error">{{ errors.date }}</span></div>
      <div class="field"><label for="service">Service type *</label><select id="service" v-model="form.service"><option value="">-- Please choose --</option><option>Telehealth consultation</option><option>In-person appointment</option><option>Chronic-care check-up</option><option>Medication review</option></select><span v-if="errors.service" class="error">{{ errors.service }}</span></div>
      <div class="field"><label for="notes">Additional notes (optional)</label><textarea id="notes" v-model="form.notes" maxlength="200" rows="4"></textarea><span class="hint">{{ form.notes.length }}/200 characters</span></div>
      <button type="submit" class="submit-btn" :disabled="submitting">{{ submitting ? 'Saving appointment…' : 'Book appointment' }}</button>
    </form>
    <p v-if="status" class="success" role="status" aria-live="polite">{{ status }}</p>
  </main>
</template>

<style scoped>
.booking-form { max-width: 580px; margin-top: 1.5rem; }
.field { display: flex; flex-direction: column; margin-bottom: 1rem; }
.field label { font-weight: 700; color: var(--color-primary); margin-bottom: .3rem; }
input, select, textarea { padding: .7rem; border: 1px solid #73808c; border-radius: 6px; font: inherit; }
.error { color: var(--color-error); margin-top: .3rem; }.hint { color: var(--color-text-muted); font-size: .9rem; margin-top: .2rem; }
.submit-btn { background: var(--color-primary); color: white; border: 0; padding: .8rem 1.2rem; border-radius: 6px; font: inherit; font-weight: 700; cursor: pointer; }.submit-btn:disabled { opacity: .7; cursor: wait; }
.success, .setup-note { margin-top: 1rem; padding: .9rem; border-radius: 6px; }.success { background: var(--color-success-bg); color: #125c25; }.setup-note { background: #fff3cd; color: #664d03; }
</style>
