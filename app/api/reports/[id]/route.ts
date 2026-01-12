import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-server'
import { requireAuth } from '@/lib/api-utils'

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const auth = await requireAuth(request, { requireAdmin: true })
    if (auth.error) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

    const body = await request.json()
    const { data, error } = await supabaseAdmin.from('reports').update(body).eq('id', id).select().single()
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json({ report: data })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || String(err) }, { status: 400 })
  }
}
