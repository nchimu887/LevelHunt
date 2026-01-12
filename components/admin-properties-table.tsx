"use client"

import { useState } from 'react'
import { AdminPropertyActions } from './admin-property-actions'
import { Button } from '@/components/ui/button'

interface Props {
  initial: any[]
}

export default function AdminPropertiesTable({ initial }: Props) {
  const [properties, setProperties] = useState(initial || [])

  function handleUpdate(updated: any) {
    setProperties((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
  }

  return (
    <div className="overflow-auto">
      <table className="w-full table-auto">
        <thead>
          <tr>
            <th className="text-left p-2">ID</th>
            <th className="text-left p-2">Title</th>
            <th className="text-left p-2">Status</th>
            <th className="text-left p-2">Featured</th>
            <th className="text-left p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {properties.map((p) => (
            <tr key={p.id} className="border-t">
              <td className="p-2 align-top">{p.id}</td>
              <td className="p-2 align-top">{p.title || p.name || p.address || '—'}</td>
              <td className="p-2 align-top">{p.verification_status || p.verificationStatus}</td>
              <td className="p-2 align-top">{p.featured ? 'Yes' : 'No'}</td>
              <td className="p-2 align-top">
                <AdminPropertyActions property={p} onUpdate={handleUpdate} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
