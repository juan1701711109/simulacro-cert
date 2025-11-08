<script setup>
import { reactive, computed } from 'vue'

const props = defineProps({
  movie: {
    type: Object,
    required: true
  }
})

const form = reactive(props.movie)

const title = computed({
  get: () => form.title, //Parece que el error era acá no tenía el () =>
  set: (value) => {
    form.title = value
  }
})
</script>

<template>
  Holii
  <input v-model="title" placeholder="Movie title" />
  <p>{{ form.title }}</p>
</template>
