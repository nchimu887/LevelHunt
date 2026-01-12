export function Stats() {
  const stats = [
    { value: "500+", label: "Verified Listings" },
    { value: "2,000+", label: "Happy Students" },
    { value: "100+", label: "Trusted Landlords" },
    { value: "24/7", label: "Support Available" },
  ]

  return (
    <section className="py-16 px-4 bg-[#1a5f7a] text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-4xl font-bold mb-2">{stat.value}</p>
              <p className="text-white/80">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
