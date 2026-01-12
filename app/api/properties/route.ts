import { NextResponse } from 'next/server'
import { fetchProperties, supabaseAdmin } from '@/lib/supabase-server'
import { PropertyCreateSchema, requireAuth } from '@/lib/api-utils'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const landlordId = searchParams.get('landlordId') || undefined
  const { data, error } = await fetchProperties({ landlordId })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ properties: data })
}

export async function POST(request: Request) {
  try {
    const auth = await requireAuth(request, { requireAdmin: false })
    if (auth.error) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

    const body = await request.json()
    const parsed = PropertyCreateSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'validation_error', issues: parsed.error.format() }, { status: 422 })
    }

    const { data, error } = await supabaseAdmin.from('properties').insert([parsed.data]).select().single()
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json({ property: data }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || String(err) }, { status: 400 })
  }
}
