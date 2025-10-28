<template>
  <main class="container-max px-4 py-8">
    <div class="max-w-lg mx-auto bg-slate-800 rounded-2xl p-6 shadow">
      <h2 class="text-2xl font-semibold">Login</h2>
      <form class="mt-4 space-y-4" @submit.prevent="handleSubmit" aria-label="login form">
        <div>
          <label class="block text-sm text-slate-300">Email</label>
          <input v-model="email" class="input-default mt-1" aria-label="email"/>
        </div>
        <div>
          <label class="block text-sm text-slate-300">Password</label>
          <input type="password" v-model="password" class="input-default mt-1" aria-label="password"/>
        </div>
        <div v-if="error" class="text-sm text-red-400">{{ error }}</div>
        <div class="flex items-center justify-between">
          <button class="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-500 text-white">Login</button>
          <router-link to="/auth/signup" class="text-sm text-slate-300 hover:underline">Create account</router-link>
        </div>
      </form>
      <Toast v-if="toastMsg" :message="toastMsg" :duration="2000" />
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../../store/authStore'
import Toast from '../../components/Toast.vue'

const auth = useAuthStore()
auth.load()
const router = useRouter()
const route = useRoute()

const email = ref('')
const password = ref('')
const error = ref('')
const toastMsg = ref('')

async function handleSubmit(){
  error.value = ''
  try{
    await auth.login({ email: email.value, password: password.value })
    toastMsg.value = 'Logged in'
    const to = route.query?.from || '/dashboard'
    setTimeout(()=> router.push(to), 400)
  }catch(e){
    error.value = e.message || 'Failed to login'
    toastMsg.value = error.value
  }
}
</script>
