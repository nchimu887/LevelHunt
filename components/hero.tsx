import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-[#1a5f7a] to-[#159895] text-white py-20 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl mb-6 text-balance">
            Find Safe & Verified Student Housing
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto text-pretty">
            Discover affordable, secure, and verified boarding houses near campus. Your perfect student accommodation is
            just a search away.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-[#1a5f7a] hover:bg-white/90">
              <Link href="/search">Browse Listings</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 bg-transparent"
            >
              <Link href="/landlord">List Your Property</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
