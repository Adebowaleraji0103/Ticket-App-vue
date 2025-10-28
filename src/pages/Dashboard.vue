<template>
  <main class="container-max px-4 py-8">
    <h2 class="text-2xl font-semibold">Dashboard</h2>
    <div class="mt-6 grid sm:grid-cols-3 gap-6">
      <div class="bg-slate-800 rounded-2xl p-6 shadow">
        <div class="text-sm text-slate-300">Total tickets</div>
        <div class="mt-2 text-3xl font-bold">{{ stats.total }}</div>
      </div>
      <div class="bg-slate-800 rounded-2xl p-6 shadow">
        <div class="text-sm text-slate-300">Open tickets</div>
        <div class="mt-2 text-3xl font-bold text-green-400">{{ stats.open }}</div>
      </div>
      <div class="bg-slate-800 rounded-2xl p-6 shadow">
        <div class="text-sm text-slate-300">Resolved tickets</div>
        <div class="mt-2 text-3xl font-bold text-gray-300">{{ stats.closed }}</div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { useTicketsStore } from '../store/ticketsStore'

const ticketsStore = useTicketsStore()
const stats = reactive({ total:0, open:0, closed:0 })

onMounted(()=>{
  ticketsStore.load()
  const ts = ticketsStore.tickets
  stats.total = ts.length
  stats.open = ts.filter(t=>t.status==='open').length
  stats.closed = ts.filter(t=>t.status==='closed').length
})
</script>
