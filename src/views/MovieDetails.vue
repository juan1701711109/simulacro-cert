<script setup>
import { defineAsyncComponent } from 'vue'

const Bug1 = defineAsyncComponent(() => import('../components/Bug1.vue'))
</script>

<template>
  <Suspense>
    <template #default>
      <Bug1 :movie="{ title: 'The Matrix' }" />
    </template>
    <template #fallback>
      <p>Loading...</p>
    </template>
  </Suspense>
</template>