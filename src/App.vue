<script setup>
import { ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'

const isMenuOpen = ref(false)

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <header class="site-header">
    <div class="brand">ElderConnect</div>

    <button
      class="menu-toggle"
      @click="toggleMenu"
      :aria-expanded="isMenuOpen"
      aria-label="Toggle navigation menu"
    >
      ☰
    </button>

    <nav
      class="main-nav"
      :class="{ open: isMenuOpen }"
      aria-label="Main navigation"
    >
      <RouterLink to="/" @click="closeMenu">Home</RouterLink>
      <RouterLink to="/about" @click="closeMenu">About</RouterLink>
      <RouterLink to="/services" @click="closeMenu">Services</RouterLink>
      <RouterLink to="/resources" @click="closeMenu">Resources</RouterLink>
      <RouterLink to="/map" @click="closeMenu">Find Services</RouterLink>
      <RouterLink to="/events" @click="closeMenu">Events</RouterLink>
      <RouterLink to="/login" @click="closeMenu">Login</RouterLink>
      <RouterLink to="/dashboard" @click="closeMenu">Dashboard</RouterLink>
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
  justify-content: space-between;
  flex-wrap: wrap;
  padding: 1rem 2rem;
  background-color: #1a5276;
  color: white;
}

.brand {
  font-size: 1.5rem;
  font-weight: bold;
}

.menu-toggle {
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 1.8rem;
  cursor: pointer;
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

@media (max-width: 768px) {
  .menu-toggle {
    display: block; 
  }

  .main-nav {
    display: none;
    flex-direction: column; 
    width: 100%;
    gap: 0.75rem;
    margin-top: 1rem;
  }

  .main-nav.open {
    display: flex; 
  }
}
</style>