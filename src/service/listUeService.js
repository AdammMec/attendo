import { supabase } from '@/lib/supabaseClient'

export async function getUe(session) {
  const { data, error } = await supabase
    .from('session_compo')
    .select('*')
    .eq('session', session)

  if (error) {
    console.error('Erreur récupération sessions:', error)
    return []
  }
  return data
}

export async function addUe(session, ue) {
  const { data, error } = await supabase
    .from('session_compo')
    .insert([{ session , ue}])

  if (error) {
    console.error('Erreur ajout session:', error)
    return null
  }
  return data
}

export async function getAllUe() {
  const { data, error } = await supabase
    .from('ue')
    .select('*')
  if (error) {
    console.error('Erreur récupération sessions:', error)
    return []
  }
  return data
}

export async function getAvailableUe(session) {
  const allUe = await getAllUe()
  const usedUe = await getUe(session)

  const usedLabels = new Set(usedUe.map(ue => ue.ue))

  return allUe.filter(ue => !usedLabels.has(ue.ue))
}


export async function getid(session_id, ue) {
  const { data, error } = await supabase
    .from('session_compo')
    .select('*')
    .eq('session', session_id)
    .eq('ue', ue)
    .limit(1)

  if (error) {
    console.error('Erreur récupération sessions:', error)
    return []
  }
  return data.length ? data[0].id : null
}
