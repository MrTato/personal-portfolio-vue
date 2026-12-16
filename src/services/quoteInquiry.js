import { quoteFields, quoteFormName } from '../data/quoteForm.js'

export function encodeQuoteInquiry(values) {
  const body = new URLSearchParams({ 'form-name': quoteFormName })
  for (const { name } of quoteFields) body.set(name, String(values[name] ?? '').trim())
  body.set('bot-field', String(values['bot-field'] ?? ''))
  return body.toString()
}

export async function submitQuoteInquiry(values, { fetcher = fetch, signal } = {}) {
  const response = await fetcher('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: encodeQuoteInquiry(values),
    signal,
  })
  if (!response.ok) throw new Error('Inquiry submission was not accepted')
}
