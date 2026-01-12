"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase-client'

interface Props {
  report: any
  onUpdate?: (r: any) => void
}

export function AdminReportActions({ report, onUpdate }: Props) {
  const [loading, setLoading] = useState(false)

  async function doAction(action: string) {
    setLoading(true)
    try {
      const { data: sessionData } = await supabase.auth.getSession()
      const token = sessionData?.session?.access_token

      const res = await fetch(`/api/reports/${report.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ action }),
      })

      if (res.status === 403) {
        alert('Forbidden: admin access required')
        return
      }

      const json = await res.json()
      if (!res.ok) {
        alert(json?.error || 'Action failed')
        return
      }

      if (onUpdate) onUpdate(json.report)
    } catch (e: any) {
      alert(e.message || 'Request failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex gap-2">
      <Button onClick={() => doAction('resolve')} disabled={loading} size="sm">
        Resolve
      </Button>
      <Button onClick={() => doAction('dismiss')} disabled={loading} variant="outline" size="sm">
        Dismiss
      </Button>
    </div>
  )
}
