<!-- UserView.vue -->
<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  id: Number
})
</script>

<template>
  <p>User ID: {{ id }}</p>
</template>

<!-- Original UserView.vue -->

<!-- UserView.vue -->
<!-- <script setup>
import { defineProps } from 'vue'

const props = defineProps({
  userId: Number
})
</script>

<template>
  <p>User ID: {{ userId }}</p>
</template> -->

<!-- La prop no se llama id, se llama userId -->

<!-- Si se quiere renombrar se puede así props: route => ({ userId: Number(route.params.id) }) -->
