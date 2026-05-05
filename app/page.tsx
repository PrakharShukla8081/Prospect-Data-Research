import { redirect } from 'next/navigation'

export default function HomePage() {
  // Redirect to login page by default
  // In production, you would check auth status and redirect accordingly
  redirect('/login')
}
