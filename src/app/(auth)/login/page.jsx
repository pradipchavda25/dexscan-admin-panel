'use client'

import { Logo } from '@/app/logo'
import { Button } from '@/components/button'
import { Field, Label } from '@/components/fieldset'
import { Heading, Subheading } from '@/components/heading'
import { Input } from '@/components/input'
import { Text } from '@/components/text'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function Login() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (password === 'sharpe123') {
      // Set authentication in localStorage
      localStorage.setItem('isAuthenticated', 'true')
      router.push('/')
    } else {
      setError('Incorrect password. Please try again.')
      setPassword('')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid w-full max-w-md grid-cols-1 gap-8 rounded-2xl border border-zinc-950/10 bg-white p-8 shadow-lg dark:border-white/10 dark:bg-zinc-900"
    >
      <Logo className="h-8 object-contain" />
      <div>
        <Heading>DEXScan Monetization Dashboard</Heading>
      </div>
      <Field>
        <Label>Password</Label>
        <Input
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          required
        />
        {error && (
          <Text className="mt-2 text-sm text-red-600 dark:text-red-400">
            {error}
          </Text>
        )}
      </Field>
      <Button type="submit" className="w-full">
        Sign in to Dashboard
      </Button>
      <Text className="text-center text-xs text-zinc-500">
        Internal admin access only. For support, contact your system administrator.
      </Text>
    </form>
  )
}
