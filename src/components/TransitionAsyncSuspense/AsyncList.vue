<!-- AsyncList.vue -->
<script setup>
import { ref, onMounted } from 'vue'

const items = ref([])

const fetchData = async () => {
  await new Promise(r => setTimeout(r, 1000))
  items.value = ['Vue', 'Nuxt', 'Vite', 'Pinia']
}

onMounted(fetchData)
</script>

<template>
  <TransitionGroup name="fade" tag="ul">
    <li v-for="(item, i) in items" :key="item">{{ item }}</li>
  </TransitionGroup>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: all 0.5s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
