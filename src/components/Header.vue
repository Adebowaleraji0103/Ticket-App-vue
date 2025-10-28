<template>
  <header class="container-max py-4 flex items-center justify-between">
    <div class="flex items-center gap-3">
      <router-link to="/" class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-slate-900 font-bold">TA</div>
        <div class="text-lg font-semibold hidden md:flex">TicketApp</div>
      </router-link>
    </div>
    <nav class="flex items-center gap-3">
      <template v-if="isAuthenticated">
        <router-link to="/dashboard" class="px-3 py-2 rounded-md hover:bg-slate-700">Dashboard</router-link>
        <router-link to="/tickets" class="px-3 py-2 rounded-md hover:bg-slate-700">Tickets</router-link>
        <button @click="doLogout" class="px-3 py-2 rounded-md bg-blue-600 hover:bg-blue-500 text-white">Logout</button>
      </template>
      <template v-else>
        <router-link to="/auth/login" class="px-3 py-2 rounded-md hover:bg-slate-700">Login</router-link>
        <router-link to="/auth/signup" class="px-3 py-2 rounded-md bg-blue-600 hover:bg-blue-500 text-white">Get Started</router-link>
      </template>
    </nav>
  </header>
</template>

<script setup>
import { useAuthStore } from '../store/authStore'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
const auth = useAuthStore()
auth.load()
const isAuthenticated = computed(()=>!!auth.user)
const router = useRouter()
function doLogout(){ auth.logout(); router.push('/auth/login') }
</script>
