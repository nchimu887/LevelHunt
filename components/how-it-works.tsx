import { Search, CheckCircle, Home, Shield } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Search & Filter",
    description: "Browse verified listings and filter by price, distance, and amenities",
  },
  {
    icon: CheckCircle,
    title: "Book a Viewing",
    description: "Schedule a viewing with landlords directly through the platform",
  },
  {
    icon: Home,
    title: "Move In",
    description: "Secure your accommodation and move into your new home",
  },
  {
    icon: Shield,
    title: "Stay Safe",
    description: "All properties are verified for safety and authenticity",
  },
]

export function HowItWorks() {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground text-lg">Finding your perfect student accommodation in 4 simple steps</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-[#1a5f7a] flex items-center justify-center mb-4">
                <step.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm text-pretty">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
