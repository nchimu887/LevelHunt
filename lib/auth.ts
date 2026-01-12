import { NextResponse } from 'next/server'
import supabaseServer from './supabaseServer'

/**
 * Server-side auth helpers.
 * - `getCurrentUser` reads the Authorization header and returns the supabase user and profile (from `profiles` table).
 * - `requireAdmin` throws a 403 NextResponse if the current user is not an admin.
 *
 * Notes:
 * - This helper performs an application-level check. Final enforcement of row-level access SHOULD be handled by Supabase RLS.
 * - We still check roles here to provide early, friendly 403 responses and to mirror client expectations.
 */

export async function getCurrentUser(request: Request) {
  const authHeader = request.headers.get('authorization') || ''
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

  // If the service role key is presented via header, treat as admin (server-to-server)
  if (authHeader === `Bearer ${serviceKey}` || request.headers.get('x-service-role') === serviceKey) {
    return { user: null, profile: { role: 'admin' }, serviceRole: true }
  }

  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null
  if (!token) return { user: null, profile: null }

  try {
    // Validate token with Supabase
    // supabaseServer.auth.getUser expects an access token
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const anyClient: any = supabaseServer
    if (anyClient?.auth && typeof anyClient.auth.getUser === 'function') {
      const { data, error } = await anyClient.auth.getUser(token)
      if (error || !data?.user) return { user: null, profile: null }
      const user = data.user

      // fetch profile from `profiles` table
      const { data: profile, error: profileErr } = await supabaseServer
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (profileErr) return { user, profile: null }
      return { user, profile }
    }
  } catch (e) {
    return { user: null, profile: null }
  }

  return { user: null, profile: null }
}

export async function requireAdmin(request: Request) {
  const res = await getCurrentUser(request)
  // serviceRole shortcut
  if ((res as any).serviceRole) return res

  if (!res.profile || (res.profile as any).role !== 'admin') {
    // Throw a NextResponse with 403 — callers should not continue
    throw NextResponse.json({ error: 'forbidden' }, { status: 403 })
  }

  return res
}
