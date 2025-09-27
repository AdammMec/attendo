<script>
  import Breadcrumb from '../components/BreadcrumbView.vue'

  export default {
  components: {
    Breadcrumb
  }
}
</script>


<template>
  <Breadcrumb />
  <div class="max-w-3xl mx-auto p-6 bg-white rounded-md shadow-md">

    <section class="mb-8">
      <h1 class="text-3xl font-bold mb-4 border-b border-gray-300 pb-2">Auteur</h1>
      <h2 class="text-xl font-semibold mb-1">Nom :</h2>
      <p class="mb-3 text-gray-700">Adam Mechiche</p>
      <h2 class="text-xl font-semibold mb-1">Matricule :</h2>
      <p class="mb-3 text-gray-700">62588</p>
    </section>

    <section class="mb-8">
      <h1 class="text-3xl font-bold mb-4 border-b border-gray-300 pb-2">Année scolaire</h1>
      <p class="text-gray-700 text-lg">2024-2025</p>
    </section>

    <section>
      <h1 class="text-3xl font-bold mb-4 border-b border-gray-300 pb-2">Technologies utilisées</h1>
      <ul class="list-disc list-inside space-y-1 text-gray-700 text-lg">
        <li>Pinia</li>
        <li>Supabase</li>
        <li>Vue</li>
        <li>Vue Router</li>
        <li>npm</li>
      </ul>
    </section>
  </div>
</template>
