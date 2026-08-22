<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { sendPasswordResetEmail } from 'firebase/auth'
import { useAuthStore } from '../stores/auth'
import { auth as firebaseAuth } from '../firebase/config'

const auth = useAuthStore()
const router = useRouter()

const mode = ref('login')

const loginForm = reactive({ email: '', password: '' })

const registerForm = reactive({
  name: '',
  email: '',
  password: '',
  role: 'senior',
})

const message = ref('')
const messageType = ref('')

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function switchMode(newMode) {
  mode.value = newMode
  message.value = ''
}

async function handleLogin() {
  message.value = ''

  if (loginForm.email.trim() === '' || loginForm.password === '') {
    message.value = 'Please enter both email and password.'
    messageType.value = 'error'
    return
  }

  const result = await auth.login(loginForm.email, loginForm.password)
  message.value = result.message
  messageType.value = result.success ? 'success' : 'error'
  if (result.success) {

    router.push('/dashboard')
  }
}

async function handlePasswordReset() {
  message.value = ''
  const email = loginForm.email.trim()

  if (!emailPattern.test(email)) {
    message.value = 'Enter your email address first, then choose password reset.'
    messageType.value = 'error'
    return
  }

  if (!firebaseAuth) {
    message.value = 'Password reset is not available until Firebase is configured.'
    messageType.value = 'error'
    return
  }

  try {
    await sendPasswordResetEmail(firebaseAuth, email)
    message.value = 'Password reset email sent. Please check your inbox.'
    messageType.value = 'success'
  } catch (error) {
    console.error('Password reset failed:', error)
    message.value = 'Unable to send a reset email. Please try again later.'
    messageType.value = 'error'
  }
}

async function handleRegister() {
  message.value = ''

  if (registerForm.name.trim() === '') {
    message.value = 'Please enter your name.'
    messageType.value = 'error'
    return
  }
  if (!emailPattern.test(registerForm.email)) {
    message.value = 'Please enter a valid email address.'
    messageType.value = 'error'
    return
  }
  if (registerForm.password.length < 6) {
    message.value = 'Password must be at least 6 characters.'
    messageType.value = 'error'
    return
  }

  const result = await auth.register({
    name: registerForm.name,
    email: registerForm.email,
    password: registerForm.password,
    role: registerForm.role,
  })
  message.value = result.message
  messageType.value = result.success ? 'success' : 'error'
  if (result.success) {

    mode.value = 'login'
    registerForm.name = ''
    registerForm.email = ''
    registerForm.password = ''
    registerForm.role = 'senior'
  }
}
</script>

<template>
  <main class="page">
    <h1>Login / Register</h1>

    <div class="tabs">
      <button
        :class="{ active: mode === 'login' }"
        @click="switchMode('login')"
      >
        Login
      </button>
      <button
        :class="{ active: mode === 'register' }"
        @click="switchMode('register')"
      >
        Register
      </button>
    </div>

    <p v-if="message" :class="['message', messageType]" role="status">
      {{ message }}
    </p>

    <form v-if="mode === 'login'" class="auth-form" @submit.prevent="handleLogin" novalidate>
      <div class="field">
        <label for="login-email">Email</label>
        <input id="login-email" v-model="loginForm.email" type="email" />
      </div>
      <div class="field">
        <label for="login-password">Password</label>
        <input id="login-password" v-model="loginForm.password" type="password" />
      </div>
      <button type="submit" class="submit-btn">Log In</button>
      <button type="button" class="text-btn" @click="handlePasswordReset">
        Forgot password?
      </button>
    </form>

    <form v-else class="auth-form" @submit.prevent="handleRegister" novalidate>
      <div class="field">
        <label for="reg-name">Full name</label>
        <input id="reg-name" v-model="registerForm.name" type="text" />
      </div>
      <div class="field">
        <label for="reg-email">Email</label>
        <input id="reg-email" v-model="registerForm.email" type="email" />
      </div>
      <div class="field">
        <label for="reg-password">Password (min 6 characters)</label>
        <input id="reg-password" v-model="registerForm.password" type="password" />
      </div>
      <div class="field">
        <label for="reg-role">I am a...</label>
        <select id="reg-role" v-model="registerForm.role">
          <option value="senior">Senior (older adult)</option>
          <option value="caregiver">Caregiver</option>
        </select>
      </div>
      <button type="submit" class="submit-btn">Register</button>
    </form>
  </main>
</template>

<style scoped>
.tabs {
  display: flex;
  gap: 0.5rem;
  margin: 1.5rem 0;
}

.tabs button {
  flex: 1;
  padding: 0.75rem;
  border: 1px solid #1a5276;
  background: white;
  color: #1a5276;
  font-size: 1.1rem;
  cursor: pointer;
  border-radius: 6px;
}

.tabs button.active {
  background: #1a5276;
  color: white;
}

.auth-form {
  max-width: 400px;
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
.field select {
  padding: 0.6rem;
  border: 1px solid #999;
  border-radius: 6px;
  font-size: 1rem;
}

.submit-btn {
  background: #1a5276;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-size: 1.1rem;
  cursor: pointer;
  width: 100%;
}

.text-btn {
  display: block;
  margin: 0.8rem auto 0;
  border: 0;
  background: transparent;
  color: #1a5276;
  font-size: 1rem;
  text-decoration: underline;
  cursor: pointer;
}

.message {
  padding: 0.75rem 1rem;
  border-radius: 6px;
  margin-bottom: 1rem;
  font-weight: bold;
}

.message.success {
  background: #d4efdf;
  color: #1e7e34;
}

.message.error {
  background: #fadbd8;
  color: #c0392b;
}
</style>
