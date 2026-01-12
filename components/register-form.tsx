"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff } from "lucide-react"
import { supabase } from '@/lib/supabase-client'

export function RegisterForm() {
  const router = useRouter()
  const [role, setRole] = useState<"student" | "landlord">("student")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    studentId: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [agreeToTerms, setAgreeToTerms] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!")
      return
    }

    if (!agreeToTerms) {
      alert("Please agree to the terms and conditions")
      return
    }

    setIsSubmitting(true)
    try {
      const { error, data } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      }, {
        data: { name: formData.name, phone: formData.phone, role },
      })

      if (error) {
        alert(error.message)
        setIsSubmitting(false)
        return
      }

      alert('Account created successfully! Please check your email to verify your account.')
      if (role === 'landlord') router.push('/landlord/dashboard')
      else router.push('/search')
    } catch (err: any) {
      alert(err.message || 'Registration failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Account Type */}
      <div>
        <Label className="mb-3 block">I am a...</Label>
        <RadioGroup value={role} onValueChange={(value) => setRole(value as "student" | "landlord")}>
          <div className="grid grid-cols-2 gap-4">
            <div
              className={`relative flex items-center space-x-2 p-4 border-2 rounded-lg cursor-pointer ${
                role === "student" ? "border-[#1a5f7a] bg-[#1a5f7a]/5" : "border-border"
              }`}
            >
              <RadioGroupItem value="student" id="student" />
              <Label htmlFor="student" className="cursor-pointer flex-1">
                <span className="font-medium block">Student</span>
                <span className="text-xs text-muted-foreground">Looking for accommodation</span>
              </Label>
            </div>
            <div
              className={`relative flex items-center space-x-2 p-4 border-2 rounded-lg cursor-pointer ${
                role === "landlord" ? "border-[#1a5f7a] bg-[#1a5f7a]/5" : "border-border"
              }`}
            >
              <RadioGroupItem value="landlord" id="landlord" />
              <Label htmlFor="landlord" className="cursor-pointer flex-1">
                <span className="font-medium block">Landlord</span>
                <span className="text-xs text-muted-foreground">Want to list properties</span>
              </Label>
            </div>
          </div>
        </RadioGroup>
      </div>

      {/* Personal Information */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full Name *</Label>
          <Input id="name" placeholder="John Mwansa" value={formData.name} onChange={handleChange} required />
        </div>

        <div>
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+260 XX XXX XXXX"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        {role === "student" && (
          <div>
            <Label htmlFor="studentId">Student ID *</Label>
            <Input
              id="studentId"
              placeholder="MU/2024/001"
              value={formData.studentId}
              onChange={handleChange}
              required
            />
          </div>
        )}
      </div>

      {/* Password */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="password">Password *</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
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

        <div>
          <Label htmlFor="confirmPassword">Confirm Password *</Label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="••••••••"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      {/* Terms and Conditions */}
      <div className="flex items-start gap-2">
        <Checkbox
          id="terms"
          checked={agreeToTerms}
          onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
        />
        <Label htmlFor="terms" className="text-sm font-normal cursor-pointer leading-relaxed">
          I agree to the{" "}
          <a href="#" className="text-[#1a5f7a] hover:underline">
            Terms and Conditions
          </a>{" "}
          and{" "}
          <a href="#" className="text-[#1a5f7a] hover:underline">
            Privacy Policy
          </a>
        </Label>
      </div>

      <Button type="submit" className="w-full bg-[#1a5f7a] hover:bg-[#159895]" disabled={isSubmitting}>
        {isSubmitting ? "Creating account..." : "Create Account"}
      </Button>
    </form>
  )
}
