// useClickOutside.js
import { onMounted, onBeforeUnmount } from 'vue'

export function useClickOutside(elRef, callback) {
  const handleClick = (e) => {
    if (elRef.value && !elRef.value.contains(e.target)) {
      callback(e)
    }
  }

  onMounted(() => document.addEventListener('click', handleClick))
  onBeforeUnmount(() => document.removeEventListener('click', handleClick))
}
