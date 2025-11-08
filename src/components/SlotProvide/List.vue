<!-- List.vue -->
<script setup>
import { inject } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    required: true
  }
})

const user = inject('user')
</script>

<template>
  <div class="list">
    <p><strong>Usuario actual:</strong> {{ user.name }}</p>
    <div v-for="(item, i) in items" :key="i">
      <slot name="item" :item="item" />
    </div>
  </div>
</template>
