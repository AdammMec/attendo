<template>
  <router-link  @click="handleClick" :to="`${baseRoute}&examination_roomid=${id}`" class="border rounded-lg shadow-sm px-4 py-3 text-center w-24">
    <div class="text-lg font-semibold">{{ room }}</div>

    <div class="my-2">
      <div class="border-2 border-blue-400 text-blue-500 rounded-full px-3 py-1 text-sm font-semibold inline-block">
        {{ current }} / {{ max }}
      </div>
    </div>

    <div class="text-xs">
      <span class="font-bold">Surveillant</span> {{ surveillant }}
    </div>
  </router-link>
</template>

<script setup>
import { useInfoStore } from '@/stores/InfoStore'

const props = defineProps({
  room: String,
  current: {
    type: Number,
    default: 0
  },
  max: {
    type: Number,
    required: true
  },
  surveillant: {
    type: String,
    default: 'Aucun'
  },
  id: {
    type: Number,
    default: 0
  },
  baseRoute: {
    type: String,
    default: "/acceuil/sessions/session/ue/épreuve"
  }
})

const infoStore = useInfoStore()

function handleClick() {
  infoStore.setExaminationroomId(props.id)
  infoStore.setLocal(props.room)
  infoStore.setTeacher(props.surveillant)
}
</script>
