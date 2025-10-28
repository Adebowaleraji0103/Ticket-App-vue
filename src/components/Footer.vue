<template>
  <footer class="container-max py-6 text-center text-sm text-slate-400">
    © {{ year }} TicketApp — Built with Vue
  </footer>
</template>
<script setup>
const year = new Date().getFullYear()
</script>
