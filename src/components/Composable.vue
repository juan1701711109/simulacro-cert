<!-- import { ref, onMounted } from "vue";

export function useFetch(url) {
  const data = ref(null);
  const error = ref(null);

  onMounted(async () => {
    try {
      const res = await fetch(url);
      data.value = await res.json();
    } catch (e) {
      error.value = e;
    }
  });

  return { data, error };
} -->

<!-- PROPS DINAMICOS
 
{
  path: '/search',
  name: 'search',
  component: SearchResults,
  props: (route) => ({
    term: route.query.q,
    page: Number(route.query.page) || 1
  })
}
  
<script setup>
defineProps(['term', 'page'])
</script>

<template>
  <h2>Searching for "{{ term }}" (page {{ page }})</h2>
</template>


import { createRouter, createWebHistory } from 'vue-router'
import MovieDetail from '@/components/MovieDetail.vue'

const routes = [
  {
    path: '/movie/:id',
    name: 'movie-detail',
    component: MovieDetail,
    props: true // ✅ convierte route.params en props
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
  
<script setup>
defineProps(['id']) // 👈 se recibe como prop normal
</script>

<template>
  <h2>Movie ID: {{ id }}</h2>
</template>


{
  path: '/about',
  component: About,
  props: { company: 'VueFlix', version: 3 }
}


<script setup>
defineProps(['company', 'version'])
</script>

<template>
  <p>{{ company }} - Version {{ version }}</p>
</template>
-->