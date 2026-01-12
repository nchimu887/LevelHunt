import { ListPropertyForm } from "@/components/list-property-form"

export default function ListPropertyPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="border-b bg-white">
        <div className="mx-auto max-w-4xl px-4 py-6">
          <h1 className="text-3xl font-bold">List a Property</h1>
          <p className="text-muted-foreground mt-2">Fill in the details to create your property listing</p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-8">
        <ListPropertyForm />
      </div>
    </div>
  )
}
