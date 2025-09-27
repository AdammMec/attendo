<script setup>
import { ref, onMounted } from 'vue'
import BaseTable from '../components/TableView.vue'
import { getUe, addUe, getAvailableUe } from '../service/listUeService'
import Breadcrumb from '../components/BreadcrumbView.vue'
import { useRoute } from 'vue-router'
import { getSessionId } from '../service/listSessionService'
import { computed } from 'vue'
import { useInfoStore } from '@/stores/InfoStore'



const headers = ['UE']
const attributes = ['ue']
const session = ref([])
const newUeLabel = ref('')
const allUe = ref([])
const route = useRoute()

const path = `${route.path}/ue`;
const queryParams = new URLSearchParams(route.query).toString();
const currentBaseRoute = queryParams ? `${path}?${queryParams}` : path;

const attribut = route.query.session ? "&ue" : "?ue" // Honnêtement c'est un peu du rafistolâge, quand on revient en arriêre dans mon breadcrump, on perds les attributs, et j'ai pas trouver comment régler ça à temps
const infoStore = useInfoStore()
const sessionLabel = computed(() => {
  return route.query.session || infoStore.session
})
infoStore.setSession(sessionLabel.value)

onMounted(async () => {
  const sessionId = await getSessionId(sessionLabel.value)
  allUe.value = await getAvailableUe(sessionId)
  session.value = await getUe(sessionId)
})

const handleAddSession = async () => {
  if (!newUeLabel.value.trim()) return

  await addUe(await getSessionId(sessionLabel.value), newUeLabel.value.trim())

  newUeLabel.value = ''
  session.value = await getUe(await getSessionId(sessionLabel.value))
  const sessionId = await getSessionId(sessionLabel.value)
  allUe.value = await getAvailableUe(sessionId)
}
</script>

<template>
  <Breadcrumb/>
  <div>
    <h2 class="text-xl font-bold mb-4 pl-55">Sessions {{sessionLabel}}</h2>
    <BaseTable :headers="headers" :items="session" :attributes="attributes" :baseRoute="currentBaseRoute" :attributName="attribut"/>
  </div>

  <div class="pt-10">
    <h2 class="text-xl font-bold mb-4 pl-55">Ajouter une UE</h2>
    <div class="mb-4 flex gap-2 px-60">
      <select v-model="newUeLabel" class="border border-gray-300 rounded px-4 py-2 flex-1">
        <option disabled value="">Sélectionnez une UE</option>
        <option v-for="ue in allUe" :key="ue.id" :value="ue.ue">
      {{ ue.ue }}
    </option>
  </select>
      <button @click="handleAddSession" class="bg-gray-200 text-black px-4 py-2 rounded hover:bg-gray-300 transition">
        Ajouter
      </button>
    </div>
  </div>

</template>
