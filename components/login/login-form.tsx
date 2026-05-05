'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ArrowRight, Loader2 } from 'lucide-react'

interface LoginFormProps {
  onSubmit?: (data: LoginFormData) => Promise<void>
  workspaces?: Array<{ id: string; name: string }>
}

export interface LoginFormData {
  email: string
  password: string
  workspaceId?: string
}

const defaultWorkspaces = [
  { id: 'ws-1', name: 'Beno — Main (Production)' },
  { id: 'ws-2', name: 'Beno — Staging' },
  { id: 'ws-3', name: 'Beno — Development' },
]

export function LoginForm({ onSubmit, workspaces = defaultWorkspaces }: LoginFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState<LoginFormData>({
    email: 'rajat@beno.io',
    password: '••••••••',
    workspaceId: 'ws-1',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      if (onSubmit) {
        await onSubmit(formData)
      } else {
        // Default behavior: navigate to dashboard
        router.push('/dashboard')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleLogin = () => {
    // Google OAuth integration would go here
    router.push('/dashboard')
  }

  const handleSSOLogin = () => {
    // SSO integration would go here
    router.push('/dashboard')
  }

  const handleSkipToDemo = () => {
    router.push('/dashboard')
  }

  return (
    <div className="flex h-full flex-col justify-center bg-[#f8f9fa] px-8 py-12 lg:px-16">
      <div className="mx-auto w-full max-w-sm">
        {/* Card Container */}
        <div className="rounded-xl bg-white p-8 shadow-sm border border-border/50">
          {/* Header */}
          <div className="space-y-1 mb-6">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              Welcome back
            </h2>
            <p className="text-sm text-muted-foreground">
              Sign in to your prospect workspace.
            </p>
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-3 mb-6">
            <Button
              type="button"
              variant="outline"
              className="h-10 w-full gap-3 font-medium"
              onClick={handleGoogleLogin}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </Button>

            <Button
              type="button"
              variant="outline"
              className="h-10 w-full gap-3 font-medium"
              onClick={handleSSOLogin}
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              Continue with SSO (OneB)
            </Button>
          </div>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-3 text-muted-foreground tracking-wider">
                or with email
              </span>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-sm font-medium">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@company.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                required
                className="h-10"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-sm font-medium">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, password: e.target.value }))
                }
                required
                className="h-10"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="workspace" className="text-sm font-medium">Workspace</Label>
              <Select
                value={formData.workspaceId}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, workspaceId: value }))
                }
              >
                <SelectTrigger className="h-10">
                  <SelectValue placeholder="Select a workspace" />
                </SelectTrigger>
                <SelectContent>
                  {workspaces.map((ws) => (
                    <SelectItem key={ws.id} value={ws.id}>
                      {ws.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              className="h-10 w-full gap-2 bg-[#028090] hover:bg-[#026d7a] text-white font-medium"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          {/* Footer */}
          <p className="mt-6 text-center text-xs text-muted-foreground leading-relaxed">
            By continuing you agree to{' '}
            <Link href="/terms" className="text-primary hover:underline">
              Beno&apos;s Terms & Confidentiality policy
            </Link>
            .{' '}
            <button
              type="button"
              onClick={handleSkipToDemo}
              className="text-primary hover:underline"
            >
              Skip to demo →
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
