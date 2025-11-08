// directives/clickOutside.js
import { useClickOutside } from '../composables/useClickOutside.js'

export default {
  mounted(el, binding) {
    const handler = binding.value
    const elRef = { value: el }
    useClickOutside(elRef, handler)
  }
}
