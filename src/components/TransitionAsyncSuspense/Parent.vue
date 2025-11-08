<!-- Parent.vue -->
<script setup>
import AsyncList from './AsyncList.vue'
</script>

<template>
  <Suspense>
    <template #default>
      <AsyncList />
    </template>
    <template #fallback>
      <p>Cargando datos...</p>
    </template>
  </Suspense>
</template>
