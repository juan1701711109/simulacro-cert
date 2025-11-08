<!-- Dashboard.vue -->
<script setup>
import { provide } from 'vue'
import List from './List.vue'

const user = { name: 'Juan', role: 'admin' }
const items = ['Vue', 'React', 'Svelte']

// Proveer el user a los hijos
provide('user', user)
</script>

<template>
  <h2>Dashboard</h2>
  <List :items="items">
    <template #item="{ item }">
      <p>
        {{ item }}
        <button>Acción para {{ user.name }}</button>
      </p>
    </template>
  </List>
</template>
