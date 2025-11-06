<script setup>
import { computed } from 'vue';
import { StarIcon as StarIconOutline } from "@heroicons/vue/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/vue/24/solid";

const props = defineProps(['modelValue', 'count'])

// Otra forma de definir las props
// const props = defineProps({
//   modelValue: Number,
//   count: { type: Number, default: 5 }
// });
const emits = defineEmits(['update:modelValue'])

// Otra forma de definir los emits
// const emits = defineEmits({
//   'update:modelValue': (value) => typeof value === 'number'
// })

const emitRate = (rate) => {
  const newRate = Number(rate);
  if(isNaN(newRate)) return;
  emits('update:modelValue', newRate);
}

const handleKeys = (event) => {
  const key = event.key;
  
  if(key >= '1' && key <= '9') {
    if(key > props.count) return;
    emitRate(key)
  }

  let currentKey = props.modelValue ?? 0;
  if(key === 'ArrowUp' || key === 'ArrowRight') {
    currentKey = Math.min(currentKey + 1, props.count)
    emitRate(currentKey)
  }

  if(key === 'ArrowDown' || key === 'ArrowLeft') {
    currentKey = Math.max(currentKey - 1, 1)
    emitRate(currentKey)
  }
}

const isPerfectRating = computed(() => {
  return props.modelValue === props.count;
})
</script>
<template>
  <div autofocus tabindex="0" data-test="rating-wrapper" @keyup="handleKeys" :class="{ 'perfect-rating' : isPerfectRating }">
    <button v-for="rate in count" tabindex="-1" data-test="rating-button" @click="emitRate(rate)">
      <StarIconSolid v-if="rate <= modelValue" data-test="solid-star" class="solid-star" />
      <StarIconOutline v-else data-test="outline-star" class="outline-star" />
    </button>
  </div>
</template>
