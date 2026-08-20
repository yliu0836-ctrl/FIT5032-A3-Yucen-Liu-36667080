import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { useAuthStore } from './stores/auth'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

// Restore the secure Firebase session before route guards make access decisions.
const auth = useAuthStore()
await auth.initialise()

app.mount('#app')
