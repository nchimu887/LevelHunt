import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY

if (!SUPABASE_URL) {
  throw new Error('Missing SUPABASE_URL or NEXT_PUBLIC_SUPABASE_URL env var')
}

if (!SUPABASE_SERVICE_ROLE_KEY) {
  // allow usage in environments where service role is not provided; some read ops can still work with anon key
  // do not throw here to keep local dev flexible
  console.warn('Warning: SUPABASE_SERVICE_ROLE_KEY not set — server operations may be limited')
}

export const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY || '', {
  auth: { persistSession: false },
})

export async function fetchPropertyById(id: string) {
  const { data, error } = await supabaseAdmin.from('properties').select('*').eq('id', id).single()
  if (error) return { error }
  return { data }
}

export async function fetchProperties({ landlordId }: { landlordId?: string } = {}) {
  let q = supabaseAdmin.from('properties').select('*')
  if (landlordId) q = q.eq('landlordId', landlordId)
  const { data, error } = await q
  if (error) return { error }
  return { data }
}

export async function fetchUserById(id: string) {
  const { data, error } = await supabaseAdmin.from('users').select('*').eq('id', id).single()
  if (error) return { error }
  return { data }
}

export async function fetchReviewsByProperty(propertyId: string) {
  const { data, error } = await supabaseAdmin.from('reviews').select('*').eq('propertyId', propertyId)
  if (error) return { error }
  return { data }
}

export async function fetchReports() {
  const { data, error } = await supabaseAdmin.from('reports').select('*')
  if (error) return { error }
  return { data }
}
