import supabaseServer from './supabaseServer'

export async function getVerifiedProperties() {
  // select properties with related property_images, only verified
  const { data, error } = await supabaseServer
    .from('properties')
    .select('*, property_images(*)')
    .eq('verification_status', 'verified')
    .order('created_at', { ascending: false })

  if (error) {
    return { error }
  }
  return { data }
}

export async function getPropertyById(id: string) {
  const { data, error } = await supabaseServer
    .from('properties')
    .select('*, property_images(*)')
    .eq('id', id)
    .single()

  if (error) {
    return { error }
  }

  return { data }
}

export default {
  getVerifiedProperties,
  getPropertyById,
}
