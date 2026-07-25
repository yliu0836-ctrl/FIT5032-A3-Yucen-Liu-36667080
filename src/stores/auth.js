import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {

  const users = ref([
    {
      name: 'Admin User',
      email: 'admin@elderconnect.org',
      password: 'admin123',
      role: 'admin',
    },
  ])

  const currentUser = ref(null)

  const isLoggedIn = computed(() => currentUser.value !== null)

  const userRole = computed(() =>
    currentUser.value ? currentUser.value.role : null,
  )

  function register(newUser) {
    const exists = users.value.some((u) => u.email === newUser.email)
    if (exists) {
      return { success: false, message: 'This email is already registered.' }
    }
    users.value.push(newUser)
    return { success: true, message: 'Registration successful! Please log in.' }
  }

  function login(email, password) {
    const found = users.value.find(
      (u) => u.email === email && u.password === password,
    )
    if (found) {
      currentUser.value = found
      return { success: true, message: 'Login successful.' }
    }
    return { success: false, message: 'Invalid email or password.' }
  }

  function logout() {
    currentUser.value = null
  }

  return {
    users,
    currentUser,
    isLoggedIn,
    userRole,
    register,
    login,
    logout,
  }
})