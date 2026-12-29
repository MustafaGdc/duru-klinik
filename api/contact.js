// No storage, mail forwarding, or request logging in this demo.
export function valid(data) {
  const { fullname, email, message, demo } = data || {}
  return (
    [fullname, email, message].every((v) => typeof v === 'string') &&
    fullname.trim().length >= 2 &&
    fullname.length <= 80 &&
    email.length <= 120 &&
    /^[^\s@]+@[^\s@]+$/.test(email) &&
    message.trim().length >= 10 &&
    message.length <= 1000 &&
    demo === 'on'
  )
}
export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const ok = valid(req.body)
  return res.status(ok ? 200 : 400).json({ ok })
}
