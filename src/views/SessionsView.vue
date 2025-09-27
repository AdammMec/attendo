<script>
import TableView from '../components/TableView.vue'
import { getSessions, addSession } from '../service/listSessionService'
import Breadcrumb from '../components/BreadcrumbView.vue'

export default {
  components: {
    TableView,
    Breadcrumb
  },
  data() {
    return {
      headers: ['Sessions'],
      attributes: ['label'],
      sessions: [],
      newSessionLabel: ''
    }
  },
  mounted() {
    this.loadSessions()
  },
  methods: {
    async loadSessions() {
      this.sessions = await getSessions()
    },
    async handleAddSession() {
      if (!this.newSessionLabel.trim()) return

      await addSession(this.newSessionLabel.trim())
      this.newSessionLabel = ''
      this.sessions = await getSessions()
    }
  }
}
</script>

<template>
  <Breadcrumb/>
  <div>
    <h2 class="text-xl font-bold mb-4 pl-55">Liste des sessions</h2>
    <TableView :headers="headers" :items="sessions" :attributes="attributes" baseRoute="/acceuil/sessions/session" attributName="?session" />
  </div>

  <div class="pt-10">
    <h2 class="text-xl font-bold mb-4 pl-55">Ajouter une session</h2>
    <div class="mb-4 flex gap-2 px-60">
      <input
        v-model="newSessionLabel"
        type="text"
        placeholder="Nom de la session"
        class="border border-gray-300 rounded px-4 py-2 flex-1"
      />
      <button @click="handleAddSession" class="bg-gray-200 text-black px-4 py-2 rounded hover:bg-gray-300 transition">
        Ajouter
      </button>
    </div>
  </div>

</template>
