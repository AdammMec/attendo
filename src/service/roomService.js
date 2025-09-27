import { supabase } from '@/lib/supabaseClient'
import { unref } from 'vue'

export async function getRooms() {
  const { data, error } = await supabase
    .from('room')
    .select('label, capacity')

  if (error) {
    console.error('Erreur récupération rooms:', error)
    return []
  }
  return data
}



export async function addExaminationRoom(event, room) {
  console.log(room)
  console.log(event)
  const { data, error } = await supabase
    .from('examination_room')
    .insert([{ event, room }])

  if (error) {
    console.error('Erreur ajout examination_room:', error)
    return null
  }
  console.log(data)
  return data
}

export async function getExaminationRoomsByEvent(eventId) {
  const { data, error } = await supabase
    .from('examination_room')
    .select('*')
    .eq('event', eventId)

  if (error) {
    console.error('Erreur récupération examination_room:', error)
    return []
  }

  return data
}

export async function getRoomCapacity(roomLabel) {
  const { data, error } = await supabase
    .from('room')
    .select('capacity')
    .eq('label', roomLabel)
    .single()

  if (error) {
    console.error('Erreur récupération capacité salle:', error)
    return null
  }

  return data?.capacity || null
}

export async function getEnrichedExaminationRoomsByEvent(eventId) {
  const id = unref(eventId)

  const examinationRooms = await getExaminationRoomsByEvent(id)

  const enrichedRooms = await Promise.all(
    examinationRooms.map(async (room) => {
      const capacity = await getRoomCapacity(room.room)
      return {
        ...room,
        capacity
      }
    })
  )

  return enrichedRooms
}

export async function getAvailableRooms(eventId) {
  const allRooms = await getRooms()
  const usedRooms = await getEnrichedExaminationRoomsByEvent(eventId)

  const usedRoomNumber = new Set(usedRooms.map(room => room.room))

  return allRooms.filter(room => !usedRoomNumber.has(room.label))
}

export async function getExaminationStudentst(examination_roomid) {
  const { data, error } = await supabase
    .from('examination')
    .select('*')
    .eq('examination_room', examination_roomid)

  if (error) {
    console.error('Erreur récupération examination_room:', error)
    return []
  }

  return data
}
