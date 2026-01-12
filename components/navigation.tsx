"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function Navigation() {
  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Home className="h-6 w-6 text-[#1a5f7a]" />
            <span className="font-bold text-xl">LevelHunt</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/search" className="text-sm font-medium hover:text-[#1a5f7a] transition-colors">
              Browse Listings
            </Link>
            <Link href="/favorites" className="text-sm font-medium hover:text-[#1a5f7a] transition-colors">
              Favorites
            </Link>
            <Link href="/landlord" className="text-sm font-medium hover:text-[#1a5f7a] transition-colors">
              For Landlords
            </Link>
            <Link href="/admin" className="text-sm font-medium hover:text-[#1a5f7a] transition-colors">
              Admin
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-[#1a5f7a] transition-colors">
              About
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button asChild className="bg-[#1a5f7a] hover:bg-[#159895]">
              <Link href="/register">Get Started</Link>
            </Button>
          </div>

          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-4 mt-8">
                <Link href="/search" className="text-lg font-medium">
                  Browse Listings
                </Link>
                <Link href="/favorites" className="text-lg font-medium">
                  Favorites
                </Link>
                <Link href="/landlord" className="text-lg font-medium">
                  For Landlords
                </Link>
                <Link href="/admin" className="text-lg font-medium">
                  Admin
                </Link>
                <Link href="/about" className="text-lg font-medium">
                  About
                </Link>
                <div className="border-t pt-4 mt-4 space-y-3">
                  <Button variant="outline" asChild className="w-full bg-transparent">
                    <Link href="/login">Sign In</Link>
                  </Button>
                  <Button asChild className="w-full bg-[#1a5f7a] hover:bg-[#159895]">
                    <Link href="/register">Get Started</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
