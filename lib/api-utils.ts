import { z } from 'zod'
import { supabaseAdmin } from './supabase-server'

export const PropertyCreateSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  propertyType: z.string(),
  address: z.string().optional(),
  distanceFromCampus: z.number().optional(),
  price: z.number().optional(),
  securityDeposit: z.number().optional(),
  availableRooms: z.number().optional(),
  totalRooms: z.number().optional(),
  amenities: z.array(z.string()).optional(),
  images: z.array(z.string()).optional(),
  verificationStatus: z.string().optional(),
})

export const PropertyUpdateSchema = PropertyCreateSchema.partial()

export const ReportCreateSchema = z.object({
  reporterId: z.string(),
  propertyId: z.string(),
  reason: z.string(),
  description: z.string().min(5),
})

export async function requireAuth(request: Request, { requireAdmin = false } = {}) {
  const authHeader = request.headers.get('authorization') || ''
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

  // If the service role key is provided in header, treat as admin
  if (authHeader === `Bearer ${serviceKey}` || request.headers.get('x-service-role') === serviceKey) {
    return { admin: true }
  }

  // If Authorization present, try to validate token via Supabase
  const bearer = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null
  if (bearer) {
    try {
      // supabaseAdmin.auth.getUser may be available; call and verify
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const anyAdmin: any = supabaseAdmin
      if (anyAdmin?.auth && typeof anyAdmin.auth.getUser === 'function') {
        const { data } = await anyAdmin.auth.getUser(bearer)
        const user = data?.user
        if (user) {
          if (requireAdmin && user?.role !== 'admin') {
            return { error: 'admin_required' }
          }
          return { user }
        }
      }
    } catch (e) {
      // fall through to unauthorized
    }
  }

  return { error: 'unauthorized' }
}
