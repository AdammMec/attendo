<script setup>
import { ref, onMounted } from 'vue'
import Breadcrumb from '../components/BreadcrumbView.vue'
import SelectionTableView from '../components/SelectionTableView.vue'

import { useInfoStore } from '@/stores/InfoStore'
import { getAllTeachers, updateSupervisor } from '../service/localService'
import { useRoute } from 'vue-router'


const teachers = ref([])
const selectedTeacherId = ref('')
const route = useRoute()


const infoStore = useInfoStore()

onMounted(async () => {
  teachers.value = await getAllTeachers()
})

const handleAddTeacher = async () => {
  if (!selectedTeacherId.value) return
  await updateSupervisor(infoStore.examinationroom_id || route.query.examination_roomid, selectedTeacherId.value)
  infoStore.setTeacher(selectedTeacherId.value)
}

</script>


<template>
  <Breadcrumb/>
  <h2 class="text-xl font-bold pl-55">Prise de présence du local {{infoStore.local}} par {{infoStore.teacher}}</h2>

  <div class="pt-5">
    <h2 class="text-xl font-bold mb-4 pl-55">Modifier le surveillant</h2>
    <div class="mb-4 flex gap-2 px-60">
      <select v-model="selectedTeacherId" class="border border-gray-300 rounded px-4 py-2 flex-1">
        <option disabled value="">Modifier le surveillant</option>
        <option v-for="teacher in teachers" :key="teacher.id" :value="teacher.acro">
          {{ teacher.acro }} | {{ teacher.names }}
        </option>
      </select>
      <button @click="handleAddTeacher" class="bg-gray-200 text-black px-4 py-2 rounded hover:bg-gray-300 transition">
        Modifier
      </button>
    </div>
  </div>
  <SelectionTableView :ue="infoStore.ue || route.query.ue" :examinationRoomId="infoStore.examinationroom_id || route.query.examination_roomid"/>

</template>
