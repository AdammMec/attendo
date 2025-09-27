<template>
  <router-link @click="handleClick" :to="`${baseRoute}${attributName}=${id}`" class="w-32 h-40 bg-gray-100 rounded-lg shadow text-center flex items-center justify-center">
    <span class="text-lg font-semibold capitalize">{{ title }}</span>
  </router-link >
</template>

<script setup>
import { useInfoStore } from '@/stores/InfoStore'
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  id: {
    type: Number,
    required: true
  },
  baseRoute: {
    type: String,
    default: '',
  },
  attributName:{
    type: String,
    default: '',
  }
})

const infoStore = useInfoStore()

function handleClick() {
  infoStore.setEpreuve(props.title)
  infoStore.setEventId(props.id)
}
</script>
