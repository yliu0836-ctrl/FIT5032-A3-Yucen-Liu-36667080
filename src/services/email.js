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
  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(result.error || 'Email confirmation failed.')
  }
  return result
}
