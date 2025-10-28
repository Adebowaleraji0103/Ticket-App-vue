<template>
  <main class="container-max px-4 py-8">
    <h2 class="text-2xl font-semibold">Tickets</h2>
    <div class="mt-6 grid lg:grid-cols-2 gap-6">
      <div class="space-y-4">
        <div v-if="tickets.length===0" class="bg-slate-800 rounded-2xl p-4 text-slate-300">No tickets yet</div>
        <TicketCard v-for="t in tickets" :key="t.id" :ticket="t" @edit="startEdit" @delete="handleDelete" />
      </div>
      <aside class="bg-slate-800 rounded-2xl p-4 shadow">
        <h3 class="font-semibold">{{ editing ? 'Edit Ticket' : 'Create Ticket' }}</h3>
        <form @submit.prevent="editing ? handleUpdate() : handleCreate()" class="mt-4 space-y-3">
          <div>
            <label class="block text-sm text-slate-300">Title</label>
            <input v-model="form.title" class="input-default mt-1" />
            <div v-if="errors.title" class="text-sm text-red-400 mt-1">{{ errors.title }}</div>
          </div>
          <div>
            <label class="block text-sm text-slate-300">Description</label>
            <textarea v-model="form.description" rows="4" class="input-default mt-1"></textarea>
          </div>
          <div>
            <label class="block text-sm text-slate-300">Status</label>
            <select v-model="form.status" class="input-default mt-1">
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>
            <div v-if="errors.status" class="text-sm text-red-400 mt-1">{{ errors.status }}</div>
          </div>
          <div class="flex items-center gap-2">
            <button class="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-500 text-white" type="submit">{{ editing ? 'Update' : 'Create' }}</button>
            <button v-if="editing" type="button" class="px-4 py-2 rounded-md border border-slate-700 text-slate-200" @click="cancelEdit">Cancel</button>
          </div>
        </form>
      </aside>
    </div>
  </main>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useTicketsStore } from '../../store/ticketsStore'
import TicketCard from '../../components/TicketCard.vue'

const ticketsStore = useTicketsStore()
ticketsStore.load()
const tickets = ticketsStore.tickets

const form = reactive({ title:'', description:'', status:'open' })
const errors = reactive({})
const editing = ref(null)

function validate(f){
  const e = {}
  if(!f.title || f.title.trim().length < 3) e.title = 'Title is required (min 3 chars)'
  if(!['open','in_progress','closed'].includes(f.status)) e.status = 'Invalid status'
  return e
}

async function handleCreate(){
  const e = validate(form); Object.assign(errors, e); if(Object.keys(e).length) return
  try{ ticketsStore.create({ title: form.title, description: form.description, status: form.status }); Object.assign(form, { title:'', description:'', status:'open' }) }catch(err){ alert(err.message) }
}

async function handleUpdate(){
  const e = validate(form); Object.assign(errors, e); if(Object.keys(e).length) return
  try{ ticketsStore.update(editing.value.id, { title: form.title, description: form.description, status: form.status }); editing.value = null; Object.assign(form, { title:'', description:'', status:'open' }) }catch(err){ alert(err.message) }
}

function startEdit(t){
  editing.value = t
  form.title = t.title; form.description = t.description || ''; form.status = t.status
}

function cancelEdit(){ editing.value = null; Object.assign(form, { title:'', description:'', status:'open' }) }

function handleDelete(t){ if(confirm('Delete ticket?')){ ticketsStore.remove(t.id) } }
</script>
