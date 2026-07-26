export function sanitizeInput(text) {
  if (typeof text !== 'string') {
    return ''
  }
  return text
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .trim()
}

export function validateEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return pattern.test(email)
}

export function isWithinLength(text, max) {
  return typeof text === 'string' && text.length <= max
}