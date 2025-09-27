<script>

import { RouterView } from 'vue-router';
import { useAuthStore } from '@/stores/AuthStore'
import { mapStores } from 'pinia';
import { useInfoStore } from '@/stores/InfoStore'

export default {
  components: {RouterView},
  computed: {
    ...mapStores(useAuthStore),
    ...mapStores(useInfoStore)
  },
  created() {
    useAuthStore().fetchUser()
  },
  setup() {
    const authStore = useAuthStore()
    const infoStore = useInfoStore()
    return { authStore, infoStore }
  },
  methods: {
    async logout() {
      await this.authStore.logout()
      this.$router.push({ name: 'acceuil' })
    }
  }
}
</script>


<template>
  <header class="bg-gray-900 py-4 text-center">
    <h1 class="text-3xl font-bold text-white"> Attendo </h1>
  </header>


  <nav class="flex items-center justify-between bg-white px-6 py-2 shadow-md mb-4">
    <ul class="flex gap-6 text-gray-700 text-sm">
      <li><RouterLink :to="{name: 'acceuil'}">Acceuil</RouterLink></li>
      <li><RouterLink to="/acceuil/sessions">Sessions</RouterLink></li>
      <li><RouterLink to="/acceuil/informations">A propos</RouterLink></li>
    </ul>
    <button v-if="!authStore.user" @click="authStore.login" class="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 transition">Connexion avec Google</button>
    <button v-else @click="logout" class="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 transition">Se déconnecter</button>

  </nav>
  <RouterView/>
</template>
