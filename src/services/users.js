import { ref } from 'vue'
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore'
import { db, firebaseEnabled } from '../firebase/config'

const directory = ref([
  { id: 'demo-admin', name: 'Admin User', email: 'admin@elderconnect.org', role: 'admin' },
  { id: 'demo-senior', name: 'Margaret Chen', email: 'margaret@example.com', role: 'senior' },
])
let unsubscribe

export function useUsers() {
  function subscribe() {
    if (!firebaseEnabled || unsubscribe) return
    unsubscribe = onSnapshot(query(collection(db, 'users'), orderBy('name')), (snapshot) => {
      directory.value = snapshot.docs.map((document) => ({ id: document.id, ...document.data() }))
    })
  }
  return { directory, subscribe }
}
