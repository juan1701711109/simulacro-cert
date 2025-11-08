<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  selectedUser: Object
})

const userData = ref(null)

watch(() => props.selectedUser, (newUser) => {
  if (newUser) userData.value = newUser
}, { immediate: true })
// El error era acá no tenía el () => en el watch así se observan datos de objetos profundos, el immediate opcional
</script>

<template>
  {{ props.selectedUser }}
  <div v-if="userData">
    <h2>{{ userData.name }}</h2>
  </div>
</template>
