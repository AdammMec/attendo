<script setup>
import { useAuthStore } from '@/stores/AuthStore'

const authStore = useAuthStore()
</script>

<template>
  <div class="mt-10">
    <div v-if="authStore.user">
      <p class="text-gray-700">Vous êtes connecté en tant que <strong>{{ authStore.user.email }}</strong></p>
    </div>
    <div v-else>
      <p class="text-gray-600">Veuillez vous connecter pour accéder aux fonctionnalités.</p>
    </div>
  </div>
  <router-view/>
</template>
