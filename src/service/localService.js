import { supabase } from '@/lib/supabaseClient'

export async function getAllTeachers() {
  const { data, error } = await supabase
    .from('teacher')
    .select('*')

  if (error) {
    console.error('Erreur récupération des professeurs :', error)
    return []
  }

  return data
}

export async function updateSupervisor(examinationRoomId, newSupervisor) {
  const { data, error } = await supabase
    .from('examination_room')
    .update({ supervisor: newSupervisor })
    .eq('id', examinationRoomId)

  if (error) {
    console.error('Erreur mise à jour supervisor:', error)
    return null
  }

  return data
}


export async function removeStudentFromRoom(studentId, examinationRoomId) {
  const { data, error } = await supabase
    .from('examination')
    .delete()
    .eq('student', studentId)
    .eq('examination_room', examinationRoomId)

  if (error) {
    console.error('Erreur suppression étudiant de salle:', error)
    return null
  }
  return data
}

export async function addStudentToRoom(studentId, examinationRoomId) {
  const { data, error } = await supabase
    .from('examination')
    .insert([{ student: studentId, examination_room: examinationRoomId }])

  if (error) {
    console.error('Erreur ajout étudiant dans la salle:', error)
    return null
  }
  return data
}


export async function getStudentsByUeWithPresence(ue, examinationRoomId) {
  //Récupérer tous les étudiants avec leur groupe pour l’ue
  const { data: students, error: errStudents } = await supabase
    .from('pae')
    .select(`
      group,
      student:student_id (
        student_id,
        firstname,
        lastname
      )
    `)
    .eq('ue', ue)

  if (errStudents) {
    console.error('Erreur récupération étudiants:', errStudents)
    return []
  }

  //Récupérer les ids étudiants présents dans la salle (examination_room)
  const { data: presentStudents, error: errPresent } = await supabase
    .from('examination')
    .select('student')
    .eq('examination_room', examinationRoomId)

  if (errPresent) {
    console.error('Erreur récupération étudiants présents:', errPresent)
    return []
  }
  const presentStudentIds = presentStudents.map(s => s.student)

  //Construire le tableau final avec un booléen "present"
  const result = students.map(item => {
    return {
      student_id: item.student.student_id,
      group: item.group,
      firstname: item.student.firstname,
      lastname: item.student.lastname,
      present: presentStudentIds.includes(item.student.student_id)
    }
  })

  return result
}
