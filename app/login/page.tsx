import { LoginBranding } from '@/components/login/login-branding'
import { LoginForm } from '@/components/login/login-form'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Login - Beno',
  description: 'Sign in to your Beno account to access prospect research tools.',
}

export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left Side - Branding */}
      <div className="hidden lg:block h-screen">
        <LoginBranding />
      </div>

      {/* Right Side - Login Form */}
      <div className="h-screen overflow-auto">
        <LoginForm />
      </div>
    </div>
  )
}
