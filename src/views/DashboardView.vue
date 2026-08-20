<script setup>
import { computed, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'
import { useAuthStore } from '../stores/auth'
import { useAppointments } from '../services/appointments'
import { useUsers } from '../services/users'
import { firebaseEnabled } from '../firebase/config'

const auth = useAuthStore()
const { appointments, subscribe } = useAppointments()
const { directory, subscribe: subscribeUsers } = useUsers()
onMounted(() => { subscribe(); if (auth.userRole === 'admin') subscribeUsers() })
const user = computed(() => auth.currentUser || { name: 'Guest' })
const upcoming = computed(() => appointments.value.filter((item) => item.date >= new Date().toISOString().slice(0, 10)).slice(0, 3))
const appointmentColumns = [{ key: 'name', label: 'Client' }, { key: 'service', label: 'Service' }, { key: 'date', label: 'Date' }, { key: 'status', label: 'Status' }, { key: 'email', label: 'Email' }]
const userColumns = [{ key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'role', label: 'Role' }]
</script>

<template>
  <main class="page">
    <h1>Dashboard</h1>
    <p class="greeting">Welcome back, <strong>{{ user.name }}</strong>.</p>
    <p v-if="!firebaseEnabled" class="setup-note" role="status">Demo mode: configure Firebase to load your live users and appointments.</p>

    <section v-if="auth.userRole === 'senior'" class="dash-section">
      <h2>My care plan</h2>
      <div class="card-grid"><article class="dash-card"><h3>Upcoming appointments</h3><ul><li v-for="item in upcoming" :key="item.id">{{ item.date }} — {{ item.service }}</li><li v-if="!upcoming.length">No appointments booked yet.</li></ul></article><article class="dash-card"><h3>Medication reminder</h3><p>Blood-pressure tablet at 8:00 AM daily.</p></article><article class="dash-card"><h3>Weekly wellbeing</h3><p class="score">4 / 5</p><p>Keep up your gentle walks and hydration goals.</p></article></div>
    </section>

    <section v-else-if="auth.userRole === 'caregiver'" class="dash-section">
      <h2>Caring for a family member</h2><div class="card-grid"><article class="dash-card"><h3>Linked senior</h3><p>Margaret Chen — appointments and reminders shared with you.</p></article><article class="dash-card"><h3>Upcoming care</h3><p>{{ upcoming.length }} appointment(s) in the current care plan.</p></article><article class="dash-card"><h3>Reminder status</h3><p>No missed reminders this week.</p></article></div>
    </section>

    <section v-else-if="auth.userRole === 'admin'" class="dash-section">
      <h2>Administration</h2><div class="card-grid"><article class="dash-card"><h3>Appointments</h3><p class="score">{{ appointments.length }}</p><p>Bookings recorded in the system.</p></article><article class="dash-card"><h3>Registered users</h3><p class="score">{{ directory.length }}</p><p>Users available to administer.</p></article><article class="dash-card"><h3>Export-ready reporting</h3><p>Download filtered tables as CSV or PDF for service planning.</p></article></div>
      <DataTable title="Appointment management" filename="elderconnect-appointments" :columns="appointmentColumns" :rows="appointments" />
      <DataTable title="User management" filename="elderconnect-users" :columns="userColumns" :rows="directory" />
    </section>
  </main>
</template>

<style scoped>
.greeting { font-size:1.15rem; margin-bottom:1rem; }.setup-note { background:#fff3cd; color:#664d03; padding:.8rem; border-radius:6px; }.dash-section h2 { border-bottom:2px solid var(--color-border); padding-bottom:.5rem; }.card-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:1.2rem; margin:1.2rem 0; }.dash-card { padding:1.2rem; }.dash-card h3 { margin-bottom:.5rem; }.dash-card ul { padding-left:1.1rem; }.score { font-size:2rem; font-weight:700; color:var(--color-primary); }
</style>
