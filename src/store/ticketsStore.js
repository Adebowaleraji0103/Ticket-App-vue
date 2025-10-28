import { defineStore } from 'pinia'

export const useTicketsStore = defineStore('tickets', {
  state: () => ({ tickets: [] }),
  actions: {
    load(){ try{ this.tickets = JSON.parse(localStorage.getItem('ticketapp_tickets') || '[]') }catch(e){ this.tickets = [] } },
    save(){ localStorage.setItem('ticketapp_tickets', JSON.stringify(this.tickets)) },
    create(ticket){ if(!ticket.title) throw new Error('Title required'); if(!['open','in_progress','closed'].includes(ticket.status)) throw new Error('Invalid status'); ticket.id = Date.now(); this.tickets.unshift(ticket); this.save(); return ticket },
    update(id, patch){ const i = this.tickets.findIndex(t=>t.id===id); if(i===-1) throw new Error('Ticket not found'); this.tickets[i] = { ...this.tickets[i], ...patch }; this.save(); return this.tickets[i] },
    remove(id){ this.tickets = this.tickets.filter(t=>t.id!==id); this.save() }
  }
})
