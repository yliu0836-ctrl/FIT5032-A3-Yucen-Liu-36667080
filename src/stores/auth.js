import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { auth, db, firebaseEnabled } from '../firebase/config'

const demoUsers = [
  { id: 'demo-admin', name: 'Admin User', email: 'admin@elderconnect.org', password: 'admin123', role: 'admin' },
  { id: 'demo-senior', name: 'Margaret Chen', email: 'margaret@example.com', password: 'elder123', role: 'senior' },
]

export const useAuthStore = defineStore('auth', () => {
  const currentUser = ref(null)
  const users = ref(demoUsers.map(({ password, ...user }) => user))
  const ready = ref(!firebaseEnabled)
  const isLoggedIn = computed(() => currentUser.value !== null)
  const userRole = computed(() => currentUser.value?.role ?? null)

  async function loadProfile(firebaseUser) {
    const profileReference = doc(db, 'users', firebaseUser.uid)
    const profile = await getDoc(profileReference)
    const data = profile.exists() ? profile.data() : {
      name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
      email: firebaseUser.email,
      role: 'senior',
    }
    if (!profile.exists()) await setDoc(profileReference, data)
    currentUser.value = { id: firebaseUser.uid, ...data }
  }

  function initialise() {
    if (!firebaseEnabled) return Promise.resolve()
    return new Promise((resolve) => {
      onAuthStateChanged(auth, async (firebaseUser) => {
        try {
          currentUser.value = firebaseUser ? await loadProfile(firebaseUser) || currentUser.value : null
        } finally {
          ready.value = true
          resolve()
        }
      })
    })
  }

  async function register(newUser) {
    if (!firebaseEnabled) {
      if (demoUsers.some((user) => user.email === newUser.email)) return { success: false, message: 'This email is already registered.' }
      demoUsers.push({ id: `demo-${Date.now()}`, ...newUser })
      users.value = demoUsers.map(({ password, ...user }) => user)
      return { success: true, message: 'Demo registration successful. Please log in.' }
    }
    try {
      const credential = await createUserWithEmailAndPassword(auth, newUser.email, newUser.password)
      await updateProfile(credential.user, { displayName: newUser.name })
      await setDoc(doc(db, 'users', credential.user.uid), {
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        createdAt: new Date().toISOString(),
      })
      return { success: true, message: 'Registration successful. Your secure account is ready.' }
    } catch (error) {
      return { success: false, message: friendlyAuthError(error) }
    }
  }

  async function login(email, password) {
    if (!firebaseEnabled) {
      const found = demoUsers.find((user) => user.email === email && user.password === password)
      if (!found) return { success: false, message: 'Invalid email or password.' }
      const { password: ignored, ...safeUser } = found
      currentUser.value = safeUser
      return { success: true, message: 'Demo login successful.' }
    }
    try {
      const credential = await signInWithEmailAndPassword(auth, email, password)
      await loadProfile(credential.user)
      return { success: true, message: 'Login successful.' }
    } catch (error) {
      return { success: false, message: friendlyAuthError(error) }
    }
  }

  async function logout() {
    if (firebaseEnabled) await signOut(auth)
    currentUser.value = null
  }

  return { users, currentUser, ready, isLoggedIn, userRole, initialise, register, login, logout }
})

function friendlyAuthError(error) {
  const messages = {
    'auth/email-already-in-use': 'This email is already registered.',
    'auth/invalid-credential': 'Invalid email or password.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/too-many-requests': 'Too many attempts. Please try again later.',
  }
  return messages[error.code] || 'Authentication could not be completed. Please try again.'
}
