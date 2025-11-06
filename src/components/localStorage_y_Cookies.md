# 🗂️ Uso de localStorage y Cookies en JavaScript/Vue

## 1. 🗃️ localStorage

### 📘 Qué es
`localStorage` guarda datos **localmente en el navegador** sin fecha de expiración.  
Permanece incluso si cierras el navegador o apagas el computador.

### 📍Características:
- Almacena **pares clave–valor**.
- Solo acepta **strings**, pero puedes guardar objetos usando `JSON.stringify` y `JSON.parse`.
- Es **por dominio** (cada sitio tiene su propio espacio).

---

### ✅ Ejemplo básico:

```js
// Guardar un valor
localStorage.setItem('theme', 'dark')

// Leer un valor
const theme = localStorage.getItem('theme')

// Eliminar un valor
localStorage.removeItem('theme')

// Borrar todo el almacenamiento
localStorage.clear()
```

---

### 💡 Guardar un objeto

```js
const user = { name: 'Juan', loggedIn: true }
localStorage.setItem('user', JSON.stringify(user))

const savedUser = JSON.parse(localStorage.getItem('user'))
console.log(savedUser.name) // "Juan"
```

---

### 🧩 Ejemplo típico en Vue — guardar si el usuario aceptó un aviso (disclaimer):

```vue
<script setup>
import { ref, onMounted } from 'vue'

const showDisclaimer = ref(false)

onMounted(() => {
  const accepted = localStorage.getItem('acceptedDisclaimer')
  showDisclaimer.value = !accepted
})

const acceptDisclaimer = () => {
  localStorage.setItem('acceptedDisclaimer', 'true')
  showDisclaimer.value = false
}
</script>

<template>
  <div v-if="showDisclaimer" class="disclaimer">
    <p>Este sitio usa cookies para mejorar la experiencia.</p>
    <button @click="acceptDisclaimer">Aceptar</button>
  </div>
</template>
```

---

## 2. 🍪 Cookies

### 📘 Qué son
Las **cookies** se almacenan también en el navegador, pero se envían al servidor con cada petición HTTP.  
Puedes establecer **fecha de expiración**, **dominio**, **ruta**, etc.

---

### ✅ Ejemplo básico en JavaScript puro

```js
// Crear cookie (expira en 7 días)
document.cookie = "username=Juan; max-age=" + 7*24*60*60

// Leer todas las cookies
console.log(document.cookie) // "username=Juan; theme=dark"

// Borrar cookie (expira inmediatamente)
document.cookie = "username=; max-age=0"
```

---

### 💡 Leer una cookie específica

```js
function getCookie(name) {
  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)
  if (parts.length === 2) return parts.pop().split(';').shift()
}
```

---

### 🧩 Ejemplo en Vue — guardar preferencia de idioma en cookie:

```vue
<script setup>
import { ref, onMounted } from 'vue'

const language = ref('es')

onMounted(() => {
  const savedLang = getCookie('lang')
  if (savedLang) language.value = savedLang
})

function setLanguage(lang) {
  document.cookie = `lang=${lang}; max-age=${30*24*60*60}` // 30 días
  language.value = lang
}

function getCookie(name) {
  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)
  if (parts.length === 2) return parts.pop().split(';').shift()
}
</script>

<template>
  <div>
    <p>Idioma actual: {{ language }}</p>
    <button @click="setLanguage('es')">Español</button>
    <button @click="setLanguage('en')">Inglés</button>
  </div>
</template>
```

---

## ⚖️ Comparación rápida

| Característica | localStorage | Cookies |
|----------------|--------------|----------|
| Límite de tamaño | ~5–10 MB | ~4 KB |
| Expiración | No expira automáticamente | Puedes definir expiración |
| Enviado al servidor | ❌ No | ✅ Sí, con cada request |
| Seguridad | Solo cliente | Potencialmente menos segura |
| Ideal para... | Preferencias, flags, datos locales | Sesiones, autenticación, idioma |
