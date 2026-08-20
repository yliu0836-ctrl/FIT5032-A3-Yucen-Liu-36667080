<script setup>
import { ref } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useAuthStore } from './stores/auth'

const auth = useAuthStore()
const router = useRouter()

const isMenuOpen = ref(false)

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}

function handleLogout() {
  auth.logout()
  closeMenu()
  router.push('/')
}
</script>

<template>
  <a class="skip-link" href="#main-content">Skip to main content</a>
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

      <RouterLink v-if="auth.isLoggedIn" to="/dashboard" @click="closeMenu">
        Dashboard
      </RouterLink>

      <RouterLink v-if="!auth.isLoggedIn" to="/login" @click="closeMenu">
        Login
      </RouterLink>
      <span v-if="auth.isLoggedIn" class="welcome">
        Hi, {{ auth.currentUser.name }}
      </span>
      <button v-if="auth.isLoggedIn" class="logout-btn" @click="handleLogout">
        Log out
      </button>
    </nav>
  </header>

  <RouterView v-slot="{ Component }">
    <component :is="Component" id="main-content" tabindex="-1" />
  </RouterView>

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
  background-color: var(--color-primary);
  color: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.skip-link {
  position: absolute;
  left: -9999px;
  top: 0;
  z-index: 20;
}

.skip-link:focus {
  left: 1rem;
  top: 1rem;
  background: white;
  color: var(--color-primary-dark);
  padding: 0.7rem 1rem;
  border-radius: 6px;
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
  padding: 2rem;
  background-color: var(--color-primary-dark);
  color: #d4e6f1;
  text-align: center;
  margin-top: 3rem;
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

.welcome {
  color: #d4e6f1;
  font-size: 1.05rem;
  align-self: center;
}

.logout-btn {
  background: white;
  color: #1a5276;
  border: none;
  padding: 0.4rem 1rem;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
}
</style>
