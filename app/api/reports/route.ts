import { NextResponse } from 'next/server'
import { supabaseAdmin, fetchReports } from '@/lib/supabase-server'
import { ReportCreateSchema, requireAuth } from '@/lib/api-utils'

export async function GET() {
  const { data, error } = await fetchReports()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ reports: data })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = ReportCreateSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: 'validation_error', issues: parsed.error.format() }, { status: 422 })

    // allow anonymous report submissions without auth, but optionally accept auth
    const { data, error } = await supabaseAdmin.from('reports').insert([parsed.data]).select().single()
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json({ report: data }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || String(err) }, { status: 400 })
  }
}
