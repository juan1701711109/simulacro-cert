<!-- Normales -->

<!-- <script setup>
</script>

<template>
  <div class="card">
    <h3 class="card-title">Título de la tarjeta</h3>
    <div class="card-body">
      <!-- Aquí el padre puede poner cualquier contenido -->
      <!-- <slot></slot>
    </div>
  </div>
</template> -->

<!-- <script setup>
import Card from './Card.vue'
</script>

<template>
  <Card>
    <p>Este texto se inyecta dentro del slot del hijo.</p>
    <button>Acción</button>
  </Card>
</template> -->

<!-- Named Slots -->

<!-- <template>
  <div class="modal">
    <header class="modal-header">
      <!-- Slot con nombre "header" -->
      <!-- <slot name="header">Encabezado por defecto</slot>
    </header>

    <main class="modal-body">
      <slot>Contenido principal</slot>
    </main>

    <footer class="modal-footer">
      <!-- Slot con nombre "footer" -->
      <!-- <slot name="footer">
        <button>Cerrar</button>
      </slot>
    </footer>
  </div>
</template> -->

<!-- <template>
  <Modal>
    <template #header>
      <h2>Confirmar eliminación</h2>
    </template>

    ¿Estás seguro de que deseas eliminar este elemento?

    <template #footer>
      <button>Cancelar</button>
      <button class="danger">Eliminar</button>
    </template>
  </Modal>
</template> -->

<!-- Scoped Slots -->

<!-- <script setup>
const users = [
  { id: 1, name: 'Alice', role: 'Admin' },
  { id: 2, name: 'Bob', role: 'Editor' },
  { id: 3, name: 'Carol', role: 'Viewer' }
]
</script>

<template>
  <ul>
    <!-- Cada slot recibe props con los datos -->
    <!-- <li v-for="user in users" :key="user.id">
      <slot :user="user">
        <!-- Contenido por defecto si el padre no define el slot -->
        <!-- {{ user.name }} ({{ user.role }})
      </slot>
    </li>
  </ul>
</template> -->

<!-- <script setup>
import UserList from './UserList.vue'
</script>

<template>
  <UserList>
    <!-- Aquí usamos la prop "user" que viene del hijo -->
    <!-- <template #default="{ user }">
      <strong>{{ user.name }}</strong> — <em>{{ user.role }}</em>
    </template>
  </UserList>
</template> -->

