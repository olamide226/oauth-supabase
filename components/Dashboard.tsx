'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'
import { LogOut, CheckCircle, Copy, ExternalLink, Loader2 } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'

export function Dashboard() {
  const { user, session, signOut } = useAuth()
  const [validating, setValidating] = useState(false)
  const [validationResult, setValidationResult] = useState<any>(null)
  const [copied, setCopied] = useState(false)

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  const validateToken = async () => {
    if (!session?.access_token) return
    
    try {
      setValidating(true)
      // Replace with your actual validation endpoint
      const response = await fetch('/api/validate-token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`
        },
        body: JSON.stringify({
          token: session.access_token
        })
      })
      
      const result = await response.json()
      setValidationResult(result)
    } catch (error) {
      setValidationResult({ error: 'Validation failed' })
    } finally {
      setValidating(false)
    }
  }

  const copyToken = async () => {
    if (session?.access_token) {
      await navigator.clipboard.writeText(session.access_token)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const tokenClaims = session?.access_token ? JSON.parse(atob(session.access_token.split('.')[1])) : null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Supabase Integration Dashboard</h1>
            <Button variant="outline" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Welcome, {user?.email || 'User'}!
              </CardTitle>
              <CardDescription>
                You've successfully authenticated with Supabase. Here's your integration information.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-medium text-sm text-gray-600 mb-2">Authentication Provider</h3>
                  <Badge variant="secondary">
                    {user?.app_metadata?.provider || 'email'}
                  </Badge>
                </div>
                <div>
                  <h3 className="font-medium text-sm text-gray-600 mb-2">User ID</h3>
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {user?.id}
                  </code>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Integration Steps */}
          <Card>
            <CardHeader>
              <CardTitle>Supabase Integration Steps</CardTitle>
              <CardDescription>
                Follow these steps to integrate Supabase into your application
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-blue-600">1</span>
                  </div>
                  <div>
                    <h3 className="font-medium">Install Supabase Client</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Install the Supabase JavaScript client library
                    </p>
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded mt-2 block">
                      npm install @supabase/supabase-js
                    </code>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-blue-600">2</span>
                  </div>
                  <div>
                    <h3 className="font-medium">Initialize Client</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Create a Supabase client instance with your project credentials
                    </p>
                    <pre className="text-xs bg-gray-100 px-3 py-2 rounded mt-2 overflow-x-auto">
{`import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  'your-supabase-url',
  'your-supabase-key'
)`}
                    </pre>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-blue-600">3</span>
                  </div>
                  <div>
                    <h3 className="font-medium">Configure Authentication</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Set up OAuth providers and authentication methods
                    </p>
                    <Button variant="outline" size="sm" className="mt-2" asChild>
                      <a href="https://supabase.com/docs/guides/auth" target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-3 h-3 mr-1" />
                        View Docs
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">Test Authentication</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      You're already authenticated! Use the token validation below.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Token Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Access Token</CardTitle>
                <CardDescription>
                  Your current Supabase access token and claims
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-sm">Token</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={copyToken}
                      disabled={!session?.access_token}
                    >
                      <Copy className="w-3 h-3 mr-1" />
                      {copied ? 'Copied!' : 'Copy'}
                    </Button>
                  </div>
                  <div className="bg-gray-100 p-3 rounded text-xs font-mono break-all">
                    {session?.access_token ? 
                      `${session.access_token.substring(0, 50)}...` : 
                      'No token available'
                    }
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-medium text-sm mb-2">Token Claims</h3>
                  <div className="bg-gray-100 p-3 rounded">
                    <pre className="text-xs overflow-x-auto">
                      {tokenClaims ? JSON.stringify(tokenClaims, null, 2) : 'No claims available'}
                    </pre>
                  </div>
                </div>

                <Button 
                  onClick={validateToken} 
                  disabled={!session?.access_token || validating}
                  className="w-full"
                >
                  {validating ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <CheckCircle className="w-4 h-4 mr-2" />
                  )}
                  Validate Token
                </Button>

                {validationResult && (
                  <Alert className={validationResult.error ? 'border-red-200' : 'border-green-200'}>
                    <AlertDescription>
                      <pre className="text-xs whitespace-pre-wrap">
                        {JSON.stringify(validationResult, null, 2)}
                      </pre>
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}