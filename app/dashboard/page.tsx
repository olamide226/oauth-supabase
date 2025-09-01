'use client'

import { useAuth } from '@/hooks/useAuth'
import { Dashboard } from '@/components/Dashboard'
import { LoginForm } from '@/components/LoginForm'
import { Loader2 } from 'lucide-react'

export default function DashboardPage() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    )
  }

  return user ? <Dashboard /> : <LoginForm />
}