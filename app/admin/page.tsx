import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Home, Users, AlertTriangle, CheckCircle, Clock, Building2, UserCheck, Shield } from 'lucide-react'
import { AdminProperties } from '@/components/admin-properties'
import { AdminUsers } from '@/components/admin-users'
import { AdminReports } from '@/components/admin-reports'
import { fetchProperties, fetchReports, fetchUserById } from '@/lib/supabase-server'

export default async function AdminDashboardPage() {
  const hdrs = headers()
  const headerObj: Record<string, string> = {
    cookie: hdrs.get('cookie') || '',
    host: hdrs.get('host') || '',
  }
  const req = new Request('http://localhost', { headers: headerObj })
  const current = await getCurrentUser(req)
  if (!current?.profile || current.profile.role !== 'admin') {
    redirect('/login')
  }

  const [propertiesRes, reportsRes] = await Promise.all([fetchProperties(), fetchReports()])
  const properties = propertiesRes?.data || []
  const reports = reportsRes?.data || []

  // attempt to load users - for stats we will fetch a small user list if present
  let users: any[] = []
  try {
    const { supabaseAdmin } = await import('@/lib/supabase-server')
    const { data } = await supabaseAdmin.from('users').select('*')
    users = data || []
  } catch (e) {
    users = []
  }

  const stats = [
    {
      label: 'Total Properties',
      value: properties.length,
      icon: Building2,
      color: 'text-[#1a5f7a]',
      onClick: () => {},
    },
    {
      label: 'Pending Verification',
      value: properties.filter((p: any) => p.verificationStatus === 'pending').length,
      icon: Clock,
      color: 'text-yellow-600',
      onClick: () => {},
    },
    {
      label: 'Active Users',
      value: users.length,
      icon: Users,
      color: 'text-[#159895]',
      onClick: () => {},
    },
    {
      label: 'Open Reports',
      value: reports.filter((r: any) => r.status !== 'resolved' && r.status !== 'dismissed').length,
      icon: AlertTriangle,
      color: 'text-red-600',
      onClick: () => {},
    },
  ]

  const recentActivity = [
    { type: 'property', message: 'New property listing submitted', time: '2 hours ago', icon: Home },
    { type: 'user', message: 'New landlord registered', time: '5 hours ago', icon: UserCheck },
    { type: 'verification', message: 'Property verified and published', time: '1 day ago', icon: CheckCircle },
    { type: 'report', message: 'New safety report received', time: '1 day ago', icon: Shield },
  ]

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-2">Platform management and moderation</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center gap-3">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full bg-muted ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_350px] mb-8">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Platform Overview</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 rounded-full bg-[#159895]/10">
                  <CheckCircle className="h-6 w-6 text-[#159895]" />
                </div>
                <p className="text-2xl font-bold">{properties.filter((p: any) => p.verificationStatus === 'verified').length}</p>
                <p className="text-sm text-muted-foreground">Verified Listings</p>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 rounded-full bg-[#1a5f7a]/10">
                  <Users className="h-6 w-6 text-[#1a5f7a]" />
                </div>
                <p className="text-2xl font-bold">{users.filter((u: any) => u.role === 'student').length}</p>
                <p className="text-sm text-muted-foreground">Students</p>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 rounded-full bg-yellow-500/10">
                  <Building2 className="h-6 w-6 text-yellow-600" />
                </div>
                <p className="text-2xl font-bold">{users.filter((u: any) => u.role === 'landlord').length}</p>
                <p className="text-sm text-muted-foreground">Landlords</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted flex-shrink-0">
                    <activity.icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{activity.message}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value="properties" className="space-y-6">
          <TabsList className="bg-white">
            <TabsTrigger value="properties">Properties</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="properties">
            <AdminProperties properties={properties} defaultFilter={"all"} />
          </TabsContent>

          <TabsContent value="users">
            <AdminUsers users={users} defaultFilter={"all"} />
          </TabsContent>

          <TabsContent value="reports">
            <AdminReports reports={reports} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

