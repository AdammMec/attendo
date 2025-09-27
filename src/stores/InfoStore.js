import { defineStore } from 'pinia'

export const useInfoStore = defineStore('desc', {
  state: () => ({
    session: '',
    ue: '',
    epreuve:'',
    local:'',
    event_id: 0,
    examinationroom_id: 0,
    teacher: 'Aucun'
  }),
  actions: {
    setSession(session) {
      this.session = session
    },
    setUe(ue) {
      this.ue = ue
    },
    setEpreuve(epreuve) {
      this.epreuve = epreuve
    },
    setLocal(local) {
      this.local = local
    },
    setEventId(id){
      this.event_id=id
    },
    setExaminationroomId(id){
      this.examinationroom_id=id
    },
    setTeacher(teacher){
      this.teacher=teacher
    }
  }
})
