import { supabase } from '@/lib/supabaseClient'
import {getSessionId } from '../service/listSessionService'
import {getid } from '../service/listUeService'


export async function getActivitys(id) {
  const { data, error } = await supabase
    .from('event')
    .select('id ,label, completed')
    .eq('session_compo', id)

  if (error) {
    console.error('Erreur récupération sessions:', error)
    return []
  }
  return data
}

export async function getSessionCompoId(ue, sessionName){
  const sessionId = await getSessionId(sessionName)
  const id = await getid(sessionId, ue)
  return id
}

export async function addActivity(session_compo, label, completed) {
  const { data, error } = await supabase
    .from('event')
    .insert([{ session_compo, label, completed }])

  if (error) {
    console.error('Erreur ajout session:', error)
    return null
  }
  return data
}
