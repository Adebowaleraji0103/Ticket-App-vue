<template>
  <article class="bg-slate-800 rounded-2xl p-4 shadow flex justify-between items-start">
    <div>
      <div class="flex items-center gap-3">
        <h4 class="font-semibold">{{ ticket.title }}</h4>
        <span :class="statusClass" class="text-xs px-3 py-1 rounded-full">{{ ticket.status.replace('_',' ') }}</span>
      </div>
      <p v-if="ticket.description" class="text-slate-300 mt-2">{{ ticket.description }}</p>
    </div>
    <div class="flex flex-col gap-2">
      <button @click="$emit('edit', ticket)" class="px-3 py-1 rounded-md border border-slate-700 text-sm">Edit</button>
      <button @click="$emit('delete', ticket)" class="px-3 py-1 rounded-md bg-red-600 hover:bg-red-500 text-white text-sm">Delete</button>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ ticket: Object })
const statusClass = computed(()=> {
  if(props.ticket.status === 'open') return 'bg-green-700/10 text-green-300'
  if(props.ticket.status === 'in_progress') return 'bg-amber-600/10 text-amber-300'
  return 'bg-gray-600/10 text-gray-300'
})
</script>
