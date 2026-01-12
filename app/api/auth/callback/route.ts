import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  // Placeholder: handle OAuth callback if using Supabase or other provider
  // In many Supabase setups, the client handles redirects; keep this as a stable endpoint
  const url = new URL(request.url)
  const next = url.searchParams.get('next') || '/'
  return NextResponse.redirect(next)
}
