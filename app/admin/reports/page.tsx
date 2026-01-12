import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import AdminReportsTable from '@/components/admin-reports-table'

export default async function AdminReportsPage() {
  const hdrs = headers()
  const headerObj: Record<string, string> = { cookie: hdrs.get('cookie') || '' }
  const req = new Request('http://localhost', { headers: headerObj })
  const current = await getCurrentUser(req)
  if (!current?.profile || current.profile.role !== 'admin') {
    redirect('/login')
  }

  const host = hdrs.get('host') || 'localhost:3000'
  const protocol = process.env.VERCEL_URL ? 'https' : 'http'
  const base = `${protocol}://${host}`

  const res = await fetch(`${base}/api/reports`, { headers: { cookie: hdrs.get('cookie') || '' } })
  const reports = (await res.json()) || []

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Reports</h1>
      <AdminReportsTable initial={reports} />
    </div>
  )
}
