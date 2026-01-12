import { SearchFilters } from "@/components/search-filters"
import { PropertyGrid } from "@/components/property-grid"
import { Suspense } from "react"

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <h1 className="text-3xl font-bold">Find Your Perfect Home</h1>
          <p className="text-muted-foreground mt-2">Browse verified student accommodation near campus</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside>
            <Suspense fallback={<div>Loading filters...</div>}>
              <SearchFilters />
            </Suspense>
          </aside>
          <main>
            <Suspense fallback={<div>Loading properties...</div>}>
              <PropertyGrid />
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  )
}
