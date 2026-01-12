"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff } from "lucide-react"
import { supabase } from '@/lib/supabase-client'

export function LoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const res = await supabase.auth.signInWithPassword({ email, password })
      if (res.error) {
        alert(res.error.message)
        setIsSubmitting(false)
        return
      }

      const user = res.data.user
      // Try to read role from user metadata (if set) otherwise fallback to redirect to search
      const role = (user as any)?.user_metadata?.role || (user as any)?.role || ''
      if (role.includes('admin')) {
        router.push('/admin')
      } else if (role.includes('landlord')) {
        router.push('/landlord/dashboard')
      } else {
        router.push('/search')
      }
    } catch (err: any) {
      alert(err.message || 'Sign in failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="email">Email Address</Label>
        <Input
          id="email"
          type="email"
          placeholder="your.email@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div>
        <Label htmlFor="password">Password</Label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      <div className="text-right">
        <a href="#" className="text-sm text-[#1a5f7a] hover:underline">
          Forgot password?
        </a>
      </div>

      <Button type="submit" className="w-full bg-[#1a5f7a] hover:bg-[#159895]" disabled={isSubmitting}>
        {isSubmitting ? "Signing in..." : "Sign In"}
      </Button>
    </form>
  )
}
