<script setup>
import { computed } from 'vue';
import { StarIcon as StarIconOutline } from "@heroicons/vue/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/vue/24/solid";

const props = defineProps({
  modelValue: {
    type: Number,
    required: true
  },
  count: {
    type: Number,
    required: true
  }
});

const emits = defineEmits({
  'update:modelValue': (value) => {
    // Solo permite números válidos
    return typeof value === 'number' && !isNaN(value);
  }
});

// const props = defineProps({
//   count: { type: Number, required: true }
// })
// const emits = defineEmits({
//   'update:modelValue': value => typeof value === 'number'
// })

const checkIsSolid = (rate) => {
  return rate <= props.modelValue;
}

const emitRate = (rate) => {
  if(isNaN(Number(rate))) return;

  emits('update:modelValue', Number(rate))
}

const checkIsPerfect = computed(() => props.modelValue === props.count)

const handleKey = (event) => {
  const key = event.key;

  if(key >= '1' && key <= '9') {
    if(key < props.count)
      emitRate(Number(key))
  }

  let currentRate = props?.modelValue ?? 0;
  if(key === 'ArrowUp' || key === 'ArrowRight') {
    currentRate = Math.min(currentRate + 1, props.count);
    emitRate(Number(currentRate))
  }

  if(key === 'ArrowDown' || key === 'ArrowLeft') {
    currentRate = Math.max(currentRate - 1, 1);
    emitRate(Number(currentRate))
  }
}
</script>
<template>
  <div autofocus tabindex="0" data-test="rating-wrapper" :class="{ 'perfect-rating' : checkIsPerfect}" @keyup="handleKey">
    <button v-for="rate in count" tabindex="-1" data-test="rating-button" :key="rate" @click="emitRate(rate)">
      <StarIconSolid v-if="checkIsSolid(rate)" data-test="solid-star" class="solid-star" />
      <StarIconOutline v-else data-test="outline-star" class="outline-star" />
    </button>
  </div>
</template>

<!-- 🧠 PARTE 4 — ATALLOS MENTALES DE EXAMEN
Qué pide el enunciado	Qué esperan ver
“Usa v-model”	update:modelValue emitido correctamente
“Debe cambiar con el teclado”	Manejo de @keyup y validación de event.key
“El valor debe validarse”	typeof o isNaN en el emit
“Debe mostrarse según la prop”	Render dinámico con v-if/v-else o v-for
“No debe romper al no tener valor”	Uso de valores por defecto o validaciones con ??
“Cuando la calificación es perfecta”	computed + clase condicional
“No remover data-test”	Mantener data-test intacto -->
