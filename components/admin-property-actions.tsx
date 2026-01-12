"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { supabase } from '@/lib/supabase-client'

interface Props {
  property: any
  onUpdate?: (p: any) => void
}

export function AdminPropertyActions({ property, onUpdate }: Props) {
  const [loading, setLoading] = useState(false)

  async function callAction(action: string) {
    setLoading(true)
    try {
      const { data: sessionData } = await supabase.auth.getSession()
      const token = sessionData?.session?.access_token

      const res = await fetch(`/api/admin/properties/${property.id}?action=${action}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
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

      if (onUpdate) onUpdate(json.property)
    } catch (e: any) {
      alert(e.message || 'Request failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Badge>{property.verification_status || property.verificationStatus || 'unknown'}</Badge>
      </div>

      <div className="flex gap-2">
        <Button onClick={() => callAction('verify')} disabled={loading} size="sm">
          Verify
        </Button>
        <Button onClick={() => callAction('reject')} disabled={loading} variant="destructive" size="sm">
          Reject
        </Button>
        {property.featured ? (
          <Button onClick={() => callAction('unfeature')} disabled={loading} size="sm">
            Unfeature
          </Button>
        ) : (
          <Button onClick={() => callAction('feature')} disabled={loading} size="sm">
            Feature
          </Button>
        )}
        <Button onClick={() => callAction('inactivate')} disabled={loading} size="sm">
          Inactivate
        </Button>
      </div>
    </div>
  )
}
