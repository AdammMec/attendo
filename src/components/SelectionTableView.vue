<template>
  <div class="px-60">
    <table class="min-w-full border-collapse border border-gray-300">
      <thead>
        <tr class="bg-black text-white uppercase">
          <th v-for="(header, index) in headers" :key="index" class="border border-gray-300 px-4 py-2 text-left">
            {{ header }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(student) in students" :key="student.student_id" :class="student.present ? 'bg-blue-200' : 'even:bg-gray-50'" @click="togglePresence(student)">
          <td class="border border-gray-300 px-4 py-2">{{ student.student_id }}</td>
          <td class="border border-gray-300 px-4 py-2">{{ student.group }}</td>
          <td class="border border-gray-300 px-4 py-2">{{ student.lastname }}</td>
          <td class="border border-gray-300 px-4 py-2">{{ student.firstname }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getStudentsByUeWithPresence, addStudentToRoom, removeStudentFromRoom } from '../service/localService'

const headers = ['Matricule', 'Groupe', 'Nom', 'Prénom']

const props = defineProps({
  ue: { type: String, required: true },
  examinationRoomId: { type: Number, required: true },
})

const students = ref([])
async function loadStudents() {
  students.value = await getStudentsByUeWithPresence(props.ue, props.examinationRoomId)
}

onMounted(
  loadStudents
)

async function togglePresence(student) {
  if (student.present) {
    await removeStudentFromRoom(student.student_id, props.examinationRoomId)
  } else {
    await addStudentToRoom(student.student_id, props.examinationRoomId)
  }
  await loadStudents()
}
</script>
