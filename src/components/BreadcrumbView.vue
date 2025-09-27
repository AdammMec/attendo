<script setup>
import { computed } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'

const router = useRouter()
const route = useRoute()

// Fonction pour construire le fil d’ariane en remontant les parents
function buildBreadcrumbs(route, routesMap) {
  const crumbs = []

  let current = route
  while (current) {
    if (current.meta?.breadcrumb) {
      const query = current.meta?.breadcrumbQuery?.(route) || {} // On prends les query qu'on a dit qu'on voulait garder dans le fichier routes.js

      const to = {
        name: current.name,
        params: route.params, // Si j'avais laissé les références dynamique c'est peut-être avec ça que ça aurait marché
        query: query,
        hash: route.hash
      } // On reconstruit l'objet to des router-link, parce que sinon j'arrivais pas à récupérer les arguments du lien
      crumbs.unshift({
        name: current.meta.breadcrumb,
        to
      })
    }
    if (current.meta?.breadcrumbParent) {
      current = routesMap.get(current.meta.breadcrumbParent)
    } else {
      break
    }
  }
  return crumbs
}

const routesMap = new Map(router.getRoutes().map(r => [r.name, r]))

const breadcrumbs = computed(() => buildBreadcrumbs(route, routesMap))
</script>

<template>
  <nav class="text-sm text-gray-600 px-6 py-2 mb-4" aria-label="breadcrumb">
    <ol class="list-none p-0 inline-flex space-x-1">
      <li v-for="(crumb, index) in breadcrumbs" :key="crumb.path" class="inline-flex items-center">
        <RouterLink :to="crumb.to" class="hover:underline">
          {{ crumb.name }}
        </RouterLink>
        <span v-if="index < breadcrumbs.length - 1" class="mx-2 text-gray-400">›</span>
      </li>
    </ol>
  </nav>
</template>
