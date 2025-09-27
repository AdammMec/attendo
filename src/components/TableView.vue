<template>
  <div class="px-60">
  <table class="min-w-full border-collapse border border-gray-300">
    <thead>
      <tr class="bg-black text-white uppercase">
        <th
          v-for="(header, index) in headers"  :key="index" class="border border-gray-300 px-4 py-2 text-left">
          {{ header }}
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(item, idx) in items" :key="idx" class="even:bg-gray-50">
        <td v-for="(attr, colIdx) in attributes" :key="attr"  class="border border-gray-300 px-4 py-2">
          <template v-if="colIdx === 0 && baseRoute"><router-link :to="`${baseRoute}${attributName}=${item[attr]}`" class="text-blue-600 hover:underline">{{ item[attr] }}</router-link></template>
          <template v-else>{{ item[attr] }}</template>
        </td>
      </tr>
    </tbody>
  </table>
</div>

</template>

<script setup>
defineProps({
  headers: {
    type: Array,
    required: true,
  },
  items: {
    type: Array,
    required: true,
  },
  attributes: {
    type: Array,
    required: true,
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
</script>
