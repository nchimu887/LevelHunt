import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-server'

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const auth = await requireAuth(request, { requireAdmin: true })
    if (auth.error) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

    const { id } = params
    const { data, error } = await supabaseAdmin.from('users').update({ verificationStatus: 'verified' }).eq('id', id).select().single()
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json({ user: data })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || String(err) }, { status: 400 })
  }
}
