import { NextResponse } from 'next/server'
import { fetchPropertyById, supabaseAdmin } from '@/lib/supabase-server'
import { PropertyUpdateSchema, requireAuth } from '@/lib/api-utils'
import { getCurrentUser } from '@/lib/auth'

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const { id } = params
  const { data, error } = await fetchPropertyById(id)
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json({ property: data })
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    // Validate token and get current user/profile
    const authRes = await getCurrentUser(request)
    if (!authRes.user && !authRes.profile && !(authRes as any).serviceRole) {
      return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const parsed = PropertyUpdateSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: 'validation_error', issues: parsed.error.format() }, { status: 422 })

    // Permission checks (mirror Supabase RLS expectations):
    // - Admins (or service role) may modify any property
    // - Landlords may only modify their own properties
    const prop = await supabaseAdmin.from('properties').select('id, landlord_id, landlordId').eq('id', id).single()
    if (prop.error) return NextResponse.json({ error: prop.error.message }, { status: 500 })

    const ownerId = (prop.data as any).landlord_id || (prop.data as any).landlordId
    const isAdmin = (authRes as any).serviceRole || (authRes.profile && (authRes.profile as any).role === 'admin')
    const isOwner = authRes.profile && ((authRes.profile as any).id === ownerId)

    if (!isAdmin && !isOwner) {
      return NextResponse.json({ error: 'forbidden' }, { status: 403 })
    }

    const { data, error } = await supabaseAdmin.from('properties').update(parsed.data).eq('id', id).select().single()
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json({ property: data })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || String(err) }, { status: 400 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const { id } = params

  const authRes = await getCurrentUser(request)
  if (!authRes.user && !authRes.profile && !(authRes as any).serviceRole) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  // Check ownership/admin as above
  const prop = await supabaseAdmin.from('properties').select('id, landlord_id, landlordId').eq('id', id).single()
  if (prop.error) return NextResponse.json({ error: prop.error.message }, { status: 500 })

  const ownerId = (prop.data as any).landlord_id || (prop.data as any).landlordId
  const isAdmin = (authRes as any).serviceRole || (authRes.profile && (authRes.profile as any).role === 'admin')
  const isOwner = authRes.profile && ((authRes.profile as any).id === ownerId)

  if (!isAdmin && !isOwner) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 })
  }

  const { data, error } = await supabaseAdmin.from('properties').delete().eq('id', id).select()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ deleted: data })
}
