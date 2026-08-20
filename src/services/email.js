import { auth } from '../firebase/config'

export async function sendAppointmentConfirmation(appointment) {
  // Vite does not serve Pages Functions. The deployed Cloudflare site does.
  if (!import.meta.env.PROD) return { sent: false, local: true }
  const token = await auth.currentUser?.getIdToken()
  const response = await fetch('/api/send-confirmation', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${token || ''}`,
    },
    body: JSON.stringify(appointment),
  })
  if (!response.ok) throw new Error('Email confirmation failed.')
  return response.json()
}
