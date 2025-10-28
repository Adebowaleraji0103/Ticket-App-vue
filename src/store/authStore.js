import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({ user: null }),
  actions: {
    load() {
      try { const raw = localStorage.getItem('ticketapp_session'); if(raw) this.user = JSON.parse(raw).user || { email: JSON.parse(raw).email } } catch(e){ this.user = null }
    },
    signup({ name, email, password }){
      const USERS = JSON.parse(localStorage.getItem('ticketapp_users') || '[]')
      if(USERS.some(u=>u.email===email)) throw new Error('User already exists')
      USERS.push({ id: Date.now(), name, email, password })
      localStorage.setItem('ticketapp_users', JSON.stringify(USERS))
      const payload = { token: Math.random().toString(36).slice(2), user:{ email } }
      localStorage.setItem('ticketapp_session', JSON.stringify(payload))
      this.user = payload.user
      return payload
    },
    login({ email, password }){
      const USERS = JSON.parse(localStorage.getItem('ticketapp_users') || '[]')
      const u = USERS.find(x=>x.email===email && x.password===password)
      if(!u) throw new Error('Invalid credentials')
      const payload = { token: Math.random().toString(36).slice(2), user:{ email } }
      localStorage.setItem('ticketapp_session', JSON.stringify(payload))
      this.user = payload.user
      return payload
    },
    logout(){ localStorage.removeItem('ticketapp_session'); this.user = null }
  }
})
