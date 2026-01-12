import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Building2, CheckCircle, TrendingUp, Users } from "lucide-react"
import Link from "next/link"

export default function LandlordLandingPage() {
  const features = [
    {
      icon: Building2,
      title: "List Your Properties",
      description: "Create professional listings with photos and detailed descriptions to attract quality tenants",
    },
    {
      icon: Users,
      title: "Connect with Students",
      description: "Receive booking requests and inquiries directly from verified students",
    },
    {
      icon: CheckCircle,
      title: "Get Verified",
      description: "Build trust with verified badges and safety ratings to stand out from the competition",
    },
    {
      icon: TrendingUp,
      title: "Manage Bookings",
      description: "Track viewing requests, respond to inquiries, and manage your properties from one dashboard",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-gradient-to-br from-[#1a5f7a] to-[#159895] text-white py-20 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">List Your Property with LevelHunt</h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 text-pretty">
            Connect with thousands of students looking for safe, affordable accommodation. Start earning rental income
            today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-[#1a5f7a] hover:bg-white/90">
              <Link href="/landlord/dashboard">Go to Dashboard</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 bg-transparent"
            >
              <Link href="/landlord/list-property">List a Property</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose LevelHunt?</h2>
            <p className="text-muted-foreground text-lg">Everything you need to manage your student rentals</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 text-center">
                <div className="mx-auto w-16 h-16 rounded-full bg-[#1a5f7a]/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-8 w-8 text-[#1a5f7a]" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm text-pretty">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
