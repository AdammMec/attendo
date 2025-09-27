<script setup>
import { ref, onMounted } from 'vue'
import Breadcrumb from '../components/BreadcrumbView.vue'

import classroomView from '../components/ClassroomView.vue'
import { computed } from 'vue'
import { useInfoStore } from '@/stores/InfoStore'
import { useRoute } from 'vue-router'
import { addExaminationRoom, getEnrichedExaminationRoomsByEvent, getAvailableRooms, getExaminationStudentst } from '../service/roomService'

const rooms = ref([])
const examinationRooms = ref([])
const selectedRoomLabel = ref('')
const studentCounts = ref({})

const route = useRoute()
const path = `${route.path}/local`;
const fullQueryString = route.fullPath.split('?')[1];
const currentBaseRoute = `${path}?${fullQueryString}`;

const infoStore = useInfoStore()
const epreuveLabel = computed(() => {
  return route.query.epreuve ||infoStore.epreuve
})
infoStore.setEpreuve(epreuveLabel.value)

onMounted(async () => {
  rooms.value = await getAvailableRooms(infoStore.event_id || route.query.epreuve)
  examinationRooms.value = await getEnrichedExaminationRoomsByEvent(infoStore.event_id || route.query.epreuve)
  for (const room of examinationRooms.value) {
    const data = await getExaminationStudentst(room.id)
    studentCounts.value[room.id] = data.length
  }
})

const handleAddRoom = async () => {
  if (!selectedRoomLabel.value.trim()) return
  await addExaminationRoom(infoStore.event_id || route.query.epreuve, selectedRoomLabel.value)
  rooms.value = await getAvailableRooms(infoStore.event_id || route.query.epreuve)
  examinationRooms.value = await getEnrichedExaminationRoomsByEvent(infoStore.event_id || route.query.epreuve)
}
</script>

<template>
  <Breadcrumb/>
  <div class="flex flex-wrap gap-4 pl-55">
    <classroomView
      v-for="room in examinationRooms"
      :key="room.id"
      :id="room.id"
      :room="room.room"
      :current="studentCounts[room.id]"
      :max="room.capacity"
      :surveillant="room.supervisor || 'Aucun'"
      :baseRoute="currentBaseRoute"
    />
  </div>

  <div class="pt-10">
    <h2 class="text-xl font-bold mb-4 pl-55">Ajouter une Salle</h2>
    <div class="mb-4 flex gap-2 px-60">
      <select v-model="selectedRoomLabel" class="border border-gray-300 rounded px-4 py-2 flex-1">
        <option disabled value="">Sélectionnez une salle</option>
        <option v-for="room in rooms" :key="room.label" :value="room.label">
          {{ room.label }}
        </option>
      </select>
      <button @click="handleAddRoom" class="bg-gray-200 text-black px-4 py-2 rounded hover:bg-gray-300 transition">
        Ajouter
      </button>
    </div>
  </div>

</template>
