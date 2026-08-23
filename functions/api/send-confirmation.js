const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8' },
})

function isValidAppointment(appointment) {
  return appointment
    && typeof appointment.name === 'string'
    && typeof appointment.service === 'string'
    && /^\S+@\S+\.\S+$/.test(appointment.email || '')
    && /^\d{4}-\d{2}-\d{2}$/.test(appointment.date || '')
}

async function verifyFirebaseToken(request, env) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '')
  if (!token || !env.FIREBASE_API_KEY) {
    console.error('Firebase token verification is missing a token or API key.')
    return false
  }
  try {
    const response = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${env.FIREBASE_API_KEY}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ idToken: token }),
      },
    )
    if (!response.ok) console.error('Firebase token verification failed with status', response.status)
    return response.ok
  } catch {
    console.error('Firebase token verification request could not be completed.')
    return false
  }
}

export async function onRequestPost({ request, env }) {
  if (!(await verifyFirebaseToken(request, env))) {
    return json({ error: 'Authentication is required.' }, 401)
  }

  let appointment
  try {
    appointment = await request.json()
  } catch {
    return json({ error: 'Invalid request body.' }, 400)
  }
  if (!isValidAppointment(appointment)) {
    return json({ error: 'Appointment details are incomplete.' }, 400)
  }
  if (!env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not configured.')
    return json({ error: 'Email service is not configured.' }, 503)
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.RESEND_API_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from: env.RESEND_FROM || 'ElderConnect <onboarding@resend.dev>',
      to: [appointment.email],
      subject: 'ElderConnect appointment request received',
      text: `Hello ${appointment.name},\n\nYour ${appointment.service} request for ${appointment.date} has been received. We will confirm it shortly.\n\nElderConnect Health Foundation`,
    }),
  })
  if (!response.ok) {
    console.error('Resend rejected appointment email with status', response.status)
    return json({ error: 'Email service could not send the confirmation.' }, 502)
  }
  return json({ sent: true })
}
