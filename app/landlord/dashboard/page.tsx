import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Home, Calendar, MessageSquare, TrendingUp } from "lucide-react"
import Link from "next/link"
import { LandlordProperties } from "@/components/landlord-properties"
import { LandlordBookings } from "@/components/landlord-bookings"
import { LandlordInquiries } from "@/components/landlord-inquiries"
import { fetchProperties } from "@/lib/supabase-server"

export default async function LandlordDashboardPage() {
  // Mock landlord ID - in real app, this would come from auth/session
  const landlordId = "2"
  const propsRes = await fetchProperties({ landlordId })
  const properties = propsRes?.data || []

  // attempt to load bookings from Supabase; fall back to empty
  let bookings = []
  try {
    // dynamic import to avoid circular issues
    const { supabaseAdmin } = await import('@/lib/supabase-server')
    const { data } = await supabaseAdmin.from('bookings').select('*').in('propertyId', properties.map((p: any) => p.id))
    bookings = data || []
  } catch (e) {
    bookings = []
  }

  const stats = [
    { label: "Total Properties", value: properties.length, icon: Home },
    {
      label: "Active Listings",
      value: properties.filter((p) => p.verificationStatus === "verified").length,
      icon: TrendingUp,
    },
    { label: "Pending Bookings", value: bookings.filter((b) => b.status === "pending").length, icon: Calendar },
    { label: "Inquiries", value: 3, icon: MessageSquare },
  ]

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Landlord Dashboard</h1>
              <p className="text-muted-foreground mt-2">Manage your properties and bookings</p>
            </div>
            <Button asChild className="bg-[#1a5f7a] hover:bg-[#159895]">
              <Link href="/landlord/list-property">
                <Plus className="h-5 w-5 mr-2" />
                Add Property
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#1a5f7a]/10">
                  <stat.icon className="h-6 w-6 text-[#1a5f7a]" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="properties" className="space-y-6">
          <TabsList className="bg-white">
            <TabsTrigger value="properties">Properties</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
          </TabsList>

          <TabsContent value="properties">
            <LandlordProperties properties={properties} />
          </TabsContent>

          <TabsContent value="bookings">
            <LandlordBookings bookings={bookings} />
          </TabsContent>

          <TabsContent value="inquiries">
            <LandlordInquiries />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
