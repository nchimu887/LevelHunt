"use client"

import { useState } from 'react'
import { AdminReportActions } from './admin-report-actions'

interface Props {
  initial: any[]
}

export default function AdminReportsTable({ initial }: Props) {
  const [reports, setReports] = useState(initial || [])

  function handleUpdate(updated: any) {
    setReports((prev) => prev.map((r) => (r.id === updated.id ? updated : r)))
  }

  return (
    <div className="overflow-auto">
      <table className="w-full table-auto">
        <thead>
          <tr>
            <th className="text-left p-2">ID</th>
            <th className="text-left p-2">Property</th>
            <th className="text-left p-2">Reason</th>
            <th className="text-left p-2">Status</th>
            <th className="text-left p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((r) => (
            <tr key={r.id} className="border-t">
              <td className="p-2 align-top">{r.id}</td>
              <td className="p-2 align-top">{r.property_id || r.property?.id || '—'}</td>
              <td className="p-2 align-top">{r.reason}</td>
              <td className="p-2 align-top">{r.status}</td>
              <td className="p-2 align-top">
                <AdminReportActions report={r} onUpdate={handleUpdate} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
