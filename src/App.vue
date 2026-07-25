<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="site-header">
    <div class="brand">ElderConnect</div>
    <nav class="main-nav" aria-label="Main navigation">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/about">About</RouterLink>
      <RouterLink to="/services">Services</RouterLink>
      <RouterLink to="/resources">Resources</RouterLink>
      <RouterLink to="/map">Find Services</RouterLink>
      <RouterLink to="/events">Events</RouterLink>
      <RouterLink to="/login">Login</RouterLink>
      <RouterLink to="/dashboard">Dashboard</RouterLink>
    </nav>
  </header>

  <RouterView />

  <footer class="site-footer">
    <p>&copy; 2026 ElderConnect Health Foundation</p>
  </footer>
</template>

<style scoped>
.site-header {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 1rem 2rem;
  background-color: #1a5276;
  color: white;
}

.brand {
  font-size: 1.5rem;
  font-weight: bold;
}

.main-nav {
  display: flex;
  gap: 1.25rem;
  flex-wrap: wrap;
}

.main-nav a {
  color: white;
  text-decoration: none;
  font-size: 1.1rem;
}

.main-nav a:hover {
  text-decoration: underline;
}

.main-nav a.router-link-active {
  font-weight: bold;
  text-decoration: underline;
}

.site-footer {
  padding: 1.5rem 2rem;
  background-color: #eaeded;
  color: #333;
  text-align: center;
  margin-top: 2rem;
}
</style>