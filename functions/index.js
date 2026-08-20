import { initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { onDocumentCreated } from 'firebase-functions/v2/firestore'
import { HttpsError, onCall } from 'firebase-functions/v2/https'
import { defineSecret } from 'firebase-functions/params'
import sgMail from '@sendgrid/mail'

initializeApp()
const sendgridApiKey = defineSecret('SENDGRID_API_KEY')
const senderEmail = defineSecret('SENDER_EMAIL')

function appointmentEmail(appointment) {
  return {
    to: appointment.email,
    from: senderEmail.value(),
    subject: 'ElderConnect appointment request received',
    text: `Hello ${appointment.name}, your ${appointment.service} request for ${appointment.date} has been received. We will confirm it shortly.`,
  }
}

// A server-side trigger protects the email API key and runs whenever a booking is created.
export const emailAppointmentConfirmation = onDocumentCreated(
  { document: 'appointments/{appointmentId}', region: 'australia-southeast1', secrets: [sendgridApiKey, senderEmail] },
  async (event) => {
    const appointment = event.data?.data()
    if (!appointment?.email) return
    sgMail.setApiKey(sendgridApiKey.value())
    await sgMail.send(appointmentEmail(appointment))
  },
)

// Admin-only callable function used to resend a confirmation from the dashboard/API.
export const resendAppointmentConfirmation = onCall(
  { region: 'australia-southeast1', secrets: [sendgridApiKey, senderEmail] },
  async (request) => {
    if (!request.auth) throw new HttpsError('unauthenticated', 'Please sign in first.')
    const profile = await getFirestore().doc(`users/${request.auth.uid}`).get()
    if (profile.data()?.role !== 'admin') throw new HttpsError('permission-denied', 'Administrator access required.')
    const appointmentId = request.data?.appointmentId
    if (!appointmentId) throw new HttpsError('invalid-argument', 'appointmentId is required.')
    const appointment = (await getFirestore().doc(`appointments/${appointmentId}`).get()).data()
    if (!appointment?.email) throw new HttpsError('not-found', 'Appointment not found.')
    sgMail.setApiKey(sendgridApiKey.value())
    await sgMail.send(appointmentEmail(appointment))
    return { sent: true }
  },
)
