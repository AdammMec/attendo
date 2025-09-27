<script setup>
import { ref, onMounted } from 'vue'
import ActivityView from '../components/ActivityView.vue'
import Breadcrumb from '../components/BreadcrumbView.vue'
import { useRoute } from 'vue-router'

import { computed } from 'vue'
import { useInfoStore } from '@/stores/InfoStore'
import { getActivitys, getSessionCompoId, addActivity } from '../service/eventService'

const activity = ref([])
const route = useRoute()
const selectedOption = ref('')
const id = ref('')

const path = `${route.path}/epreuve`;
const fullQueryString = route.fullPath.split('?')[1];
const currentBaseRoute = `${path}?${fullQueryString}`;

const infoStore = useInfoStore()
const ueLabel = computed(() => {
  return route.query.ue || infoStore.ue
})
infoStore.setUe(ueLabel.value)


onMounted(async () => {
  id.value = await getSessionCompoId(infoStore.ue || route.query.ue, infoStore.session || route.query.session)
  activity.value = await getActivitys(id.value)
})

const handleAddActivity = async () => {
  if (!selectedOption.value.trim()) return
  await addActivity(id.value, selectedOption.value, true)
  activity.value = await getActivitys(id.value)
}
</script>


<template>
  <Breadcrumb/>
  <div>
    <h2 class="text-xl font-bold mb-4 pl-55">Liste des épreuves de {{ ueLabel }}</h2>
    <div class="flex gap-4 flex-wrap px-10 pl-55">
      <ActivityView v-for="(item, index) in activity" :key="index" :title="item.label" :id="item.id" :baseRoute="currentBaseRoute" attributName="&epreuve"/>
    </div>
  </div>

  <div class="pt-10">
    <h2 class="text-xl font-bold mb-4 pl-55">Ajouter une option</h2>
    <div class="mb-4 flex gap-2 px-60">
      <select v-model="selectedOption" class="border border-gray-300 rounded px-4 py-2 flex-1">
        <option disabled value="">Sélectionnez une option</option>
        <option value="Examen">Examen</option>
        <option value="Bilan">Bilan</option>
        <option value="Projet">Projet</option>
      </select>
      <button @click="handleAddActivity" class="bg-gray-200 text-black px-4 py-2 rounded hover:bg-gray-300 transition">
        Ajouter
      </button>
    </div>
  </div>

</template>
