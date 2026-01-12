import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Shield, Users, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const features = [
    {
      icon: Shield,
      title: "Verified Listings",
      description: "Every property is verified by our team to ensure safety and authenticity",
    },
    {
      icon: Users,
      title: "Trusted Community",
      description: "Connect with verified students and landlords in a safe environment",
    },
    {
      icon: CheckCircle,
      title: "Quality Assurance",
      description: "Regular inspections and reviews maintain high standards",
    },
    {
      icon: TrendingUp,
      title: "Easy Process",
      description: "Simple search, booking, and communication all in one platform",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-gradient-to-br from-[#1a5f7a] to-[#159895] text-white py-20 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">About LevelHunt</h1>
          <p className="text-lg md:text-xl text-white/90 text-pretty">
            We're on a mission to make student housing safer, easier, and more accessible for students.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <Card className="p-8 mb-12">
            <h2 className="text-2xl font-bold mb-4">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                LevelHunt was created to address the challenges students face when searching for safe and affordable
                accommodation. We understand the stress of finding the right place to call home while studying.
              </p>
              <p>
                Our platform connects students directly with verified landlords, eliminating the middlemen and making
                the entire process transparent and secure. Every listing is carefully verified by our team to ensure
                safety and authenticity.
              </p>
              <p>
                We believe that every student deserves access to quality housing information and the tools to make
                informed decisions about where they live during their academic journey.
              </p>
            </div>
          </Card>

          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid gap-6 md:grid-cols-2 mb-12">
            {features.map((feature, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#1a5f7a]/10 flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-[#1a5f7a]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm text-pretty">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-8 text-center bg-gradient-to-br from-[#1a5f7a] to-[#159895] text-white">
            <h2 className="text-2xl font-bold mb-4">Ready to Find Your Home?</h2>
            <p className="text-white/90 mb-6">Join thousands of students who have found their perfect accommodation</p>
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
                <Link href="/register">Sign Up Now</Link>
              </Button>
            </div>
          </Card>

          <Card className="p-6 mt-8 bg-amber-50 border-amber-200">
            <h3 className="font-semibold text-lg mb-3 text-amber-900">Important Disclaimer</h3>
            <p className="text-amber-800 leading-relaxed text-pretty">
              LevelHunt helps students connect with landlords. We do not collect rent or handle payments. Students must
              always physically inspect properties before making payments. Always verify property details, meet
              landlords in person, and ensure you are comfortable with the accommodation before committing to any
              financial transactions.
            </p>
          </Card>
        </div>
      </section>
    </div>
  )
}
