import { ref } from 'vue'
import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore'
import { db, firebaseEnabled } from '../firebase/config'

const appointments = ref([
  {
    id: 'demo-1',
    name: 'Margaret Chen',
    email: 'margaret@example.com',
    phone: '0412 345 678',
    date: '2026-09-03',
    service: 'Telehealth consultation',
    status: 'Confirmed',
    createdAt: null,
  },
  {
    id: 'demo-2',
    name: 'David Liu',
    email: 'david@example.com',
    phone: '0423 456 789',
    date: '2026-09-05',
    service: 'Chronic-care check-up',
    status: 'Pending',
    createdAt: null,
  },
])

let unsubscribe

export function useAppointments() {
  function subscribe() {
    if (!firebaseEnabled || unsubscribe) return
    const appointmentQuery = query(
      collection(db, 'appointments'),
      orderBy('createdAt', 'desc'),
    )
    unsubscribe = onSnapshot(appointmentQuery, (snapshot) => {
      appointments.value = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      }))
    })
  }

  async function createAppointment(appointment, userId = null) {
    const record = {
      ...appointment,
      userId,
      status: 'Pending',
      createdAt: firebaseEnabled ? serverTimestamp() : new Date().toISOString(),
    }

    if (firebaseEnabled) {
      const created = await addDoc(collection(db, 'appointments'), record)
      return { id: created.id, ...record }
    }

    const localRecord = { id: `demo-${Date.now()}`, ...record }
    appointments.value = [localRecord, ...appointments.value]
    return localRecord
  }

  return { appointments, subscribe, createAppointment }
}
