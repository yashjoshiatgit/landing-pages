import type { WaitlistInput } from '@/lib/validations'

// Swap this for your actual API endpoint — Loops, Resend, or your own backend
export async function submitWaitlist(data: WaitlistInput): Promise<void> {
  const res = await fetch(import.meta.env.VITE_WAITLIST_API_URL, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(data),
  })

  if (!res.ok) {
    throw new Error('Failed to submit. Please try again.')
  }
}