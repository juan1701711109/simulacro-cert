<!-- Modal.vue -->
<script setup>
import { ref } from 'vue'
import clickOutside from './directives/clickOutside.js'

const isOpen = ref(true)
const closeModal = () => (isOpen.value = false)
</script>

<template>
  <div v-if="isOpen" class="backdrop">
    <div v-click-outside="closeModal" class="modal">
      <p>Haz clic fuera para cerrar</p>
    </div>
  </div>
</template>

<style scoped>
.backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.4); }
.modal { margin: 10% auto; background: white; padding: 20px; width: 300px; }
</style>
