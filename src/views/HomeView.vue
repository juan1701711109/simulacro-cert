<script setup lang="ts">
// import Bug1 from '../components/Bug1.vue'
// import Bug2 from '../components/Bug2.vue'
import Bug3 from '../components/Bug3.vue'
import { ref } from 'vue'

const selectedUser = ref({ name: 'John Doe' })

const changeUser = () => {
  selectedUser.value = { name: 'Jane Doe' }
}
</script>

<template>
  <main>
    <!-- <Bug1 :movie="{ title: 'The Matrix' }" /> -->
     <!-- <button @click="changeUser">change user</button>
    <Bug2 :selectedUser="selectedUser" /> -->
    <!-- <Bug3>
      originalmente estaba así v-slot:content="{ content }" usaba el slot por defecto
      <template v-slot:content="{ content }">
        <p>{{ content.name }}</p>
      </template>
    </Bug3> -->
  </main>
</template>
