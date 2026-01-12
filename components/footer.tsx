import Link from "next/link"
import { Home, Mail, Phone, Facebook, Twitter, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Home className="h-6 w-6 text-[#1a5f7a]" />
              <span className="font-bold text-xl">LevelHunt</span>
            </div>
            <p className="text-sm text-muted-foreground text-pretty">
              Connecting students with safe, verified, and affordable accommodation.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Students</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/search" className="text-muted-foreground hover:text-foreground">
                  Browse Listings
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="text-muted-foreground hover:text-foreground">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/safety" className="text-muted-foreground hover:text-foreground">
                  Safety Tips
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Landlords</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/landlord" className="text-muted-foreground hover:text-foreground">
                  List Property
                </Link>
              </li>
              <li>
                <Link href="/landlord/dashboard" className="text-muted-foreground hover:text-foreground">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/landlord/guide" className="text-muted-foreground hover:text-foreground">
                  Landlord Guide
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <a href="mailto:info@levelhunt.com">info@levelhunt.com</a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <a href="tel:+260123456789">+260 123 456 789</a>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a href="#" className="text-muted-foreground hover:text-[#1a5f7a]">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-[#1a5f7a]">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-[#1a5f7a]">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <div className="max-w-3xl mx-auto mb-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-amber-900 font-medium mb-1">Disclaimer</p>
            <p className="text-amber-800 text-xs leading-relaxed">
              LevelHunt helps students connect with landlords. We do not collect rent or handle payments. Students must
              always physically inspect properties before making payments.
            </p>
          </div>
          <p>&copy; 2025 LevelHunt. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
