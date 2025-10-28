<template>
  <div v-if="visible" class="fixed right-4 top-4 bg-slate-800 border border-slate-700 text-slate-100 px-4 py-2 rounded-md shadow">
    {{ message }}
  </div>
</template>
<script setup>
import { ref } from 'vue'
const props = defineProps({ message: String, duration: { type: Number, default: 3000 } })
const visible = ref(true)
const message = props.message
setTimeout(()=> visible.value = false, props.duration)
</script>
