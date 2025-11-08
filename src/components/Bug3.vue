<template>
  <div class="card">
    <slot name="content" :content="content" />
  </div>
</template>
<script setup>
import { ref } from 'vue';

const content = ref({ name: 'John Doe' })
</script>

<!-- Original bug 3 -->
<!-- <template>
  <div class="card">
    <slot name="content" />
  </div>
</template> -->

<!-- No se estaba enviando el contenido al slot -->