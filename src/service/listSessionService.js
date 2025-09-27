import { supabase } from '@/lib/supabaseClient'

export async function getSessions() {
  const { data, error } = await supabase
    .from('session')
    .select('id, label')

  if (error) {
    console.error('Erreur récupération sessions:', error)
    return []
  }
  return data
}

export async function addSession(label) {
  const { data, error } = await supabase
    .from('session')
    .insert([{ label }])

  if (error) {
    console.error('Erreur ajout session:', error)
    return null
  }
  return data
}

export async function getSessionId(name) {
  const { data, error } = await supabase
    .from('session')
    .select('id')
    .eq('label', name)
    .limit(1)

  if (error) {
    console.error('Erreur récupération sessions:', error)
    return []
  }
  return data.length ? data[0].id : null
}
