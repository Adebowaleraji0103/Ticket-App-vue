import { createRouter, createWebHistory } from 'vue-router'
import Landing from '../pages/Landing.vue'
import Login from '../pages/Auth/Login.vue'
import Signup from '../pages/Auth/Signup.vue'
import Dashboard from '../pages/Dashboard.vue'
import TicketManager from '../pages/Tickets/TicketManager.vue'

const routes = [
  { path: '/', component: Landing },
  { path: '/auth/login', component: Login },
  { path: '/auth/signup', component: Signup },
  { path: '/dashboard', component: Dashboard, meta:{ requiresAuth:true } },
  { path: '/tickets', component: TicketManager, meta:{ requiresAuth:true } },
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach((to, from, next) => {
  const sess = localStorage.getItem('ticketapp_session')
  if(to.meta.requiresAuth && !sess) return next('/auth/login')
  next()
})

export default router
