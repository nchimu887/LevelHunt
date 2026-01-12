import { NextResponse } from 'next/server'
import supabaseAdmin from '@/lib/supabaseServer'
import { requireAdmin } from '@/lib/auth'

/**
 * Admin property management endpoints.
 *
 * Actions supported via query param `action` (PATCH):
 * - verify: set verification_status = 'verified'
 * - reject: set verification_status = 'rejected'
 * - inactivate: set active = false
 * - feature: set featured = true
 * - unfeature: set featured = false
 *
 * NOTE: Supabase RLS should be the source of truth for row-level permissions. These API checks only gate admin-only actions
 * at the application layer and return friendly 403 responses when appropriate.
 */

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  // Ensure caller is an admin (throws 403 NextResponse if not)
  await requireAdmin(request)

  const { id } = params
  const url = new URL(request.url)
  const action = url.searchParams.get('action')

  if (!action) return NextResponse.json({ error: 'missing_action' }, { status: 400 })

  const updates: Record<string, any> = {}
  if (action === 'verify') updates.verification_status = 'verified'
  else if (action === 'reject') updates.verification_status = 'rejected'
  else if (action === 'inactivate') updates.active = false
  else if (action === 'feature') updates.featured = true
  else if (action === 'unfeature') updates.featured = false
  else return NextResponse.json({ error: 'unknown_action' }, { status: 400 })

  const { data, error } = await supabaseAdmin.from('properties').update(updates).eq('id', id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ property: data })
}
