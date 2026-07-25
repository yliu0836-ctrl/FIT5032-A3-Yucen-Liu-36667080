<script setup>
import { computed } from 'vue'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()

const user = computed(() => auth.currentUser)

const roleLabel = computed(() => {
  const map = {
    senior: 'Senior',
    caregiver: 'Caregiver',
    admin: 'Administrator',
  }
  return map[auth.userRole] || 'User'
})
</script>

<template>
  <main class="page">
    <h1>Dashboard</h1>
    <p class="greeting">
      Welcome back, <strong>{{ user.name }}</strong> ({{ roleLabel }})
    </p>

    <section v-if="auth.userRole === 'senior'" class="dash-section">
      <h2>My Health</h2>
      <div class="card-grid">
        <div class="dash-card">
          <h3>📅 Upcoming Appointments</h3>
          <p>You have 1 telehealth consultation on 5 Aug 2026.</p>
        </div>
        <div class="dash-card">
          <h3>💊 Medication Reminders</h3>
          <p>Next reminder: Blood pressure tablet at 8:00 AM.</p>
        </div>
        <div class="dash-card">
          <h3>📖 Recommended Resources</h3>
          <p>Managing High Blood Pressure — a 3-minute read.</p>
        </div>
      </div>
    </section>

    <section v-else-if="auth.userRole === 'caregiver'" class="dash-section">
      <h2>Caring for a Family Member</h2>
      <div class="card-grid">
        <div class="dash-card">
          <h3>👤 Linked Senior</h3>
          <p>Margaret Chen — appointments and reminders shared with you.</p>
        </div>
        <div class="dash-card">
          <h3>📅 Their Appointments</h3>
          <p>Telehealth consultation on 5 Aug 2026.</p>
        </div>
        <div class="dash-card">
          <h3>🔔 Missed Reminders</h3>
          <p>No missed reminders this week. All on track.</p>
        </div>
      </div>
    </section>

    <section v-else-if="auth.userRole === 'admin'" class="dash-section">
      <h2>Administration</h2>
      <div class="card-grid">
        <div class="dash-card">
          <h3>👥 Registered Users</h3>
          <p>{{ auth.users.length }} user account(s) in the system.</p>
        </div>
        <div class="dash-card">
          <h3>📢 Manage Events</h3>
          <p>4 community events scheduled. Add or edit upcoming activities.</p>
        </div>
        <div class="dash-card">
          <h3>📊 Service Overview</h3>
          <p>5 health services listed across 5 suburbs.</p>
        </div>
      </div>

      <h3 class="user-list-title">All Users</h3>
      <table class="user-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="u in auth.users" :key="u.email">
            <td>{{ u.name }}</td>
            <td>{{ u.email }}</td>
            <td>{{ u.role }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  </main>
</template>

<style scoped>
.greeting {
  font-size: 1.2rem;
  margin-bottom: 2rem;
}

.dash-section h2 {
  color: #1a5276;
  border-bottom: 2px solid #d0d3d4;
  padding-bottom: 0.5rem;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0;
}

.dash-card {
  border: 1px solid #d0d3d4;
  border-radius: 8px;
  padding: 1.5rem;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.dash-card h3 {
  margin-top: 0;
  color: #1a5276;
}

.user-list-title {
  color: #1a5276;
  margin-top: 2rem;
}

.user-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}

.user-table th,
.user-table td {
  border: 1px solid #d0d3d4;
  padding: 0.75rem;
  text-align: left;
}

.user-table th {
  background: #eaf2f8;
  color: #1a5276;
}
</style>