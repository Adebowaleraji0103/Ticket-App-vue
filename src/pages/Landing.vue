<template>
  <main class="container-max px-4 py-8">
    <section class="relative rounded-2xl overflow-hidden bg-gradient-to-b from-slate-800 to-slate-900 p-8">
      <div class="absolute -top-16 -right-16 w-48 h-48 opacity-80 pointer-events-none">
        <img src="/src/assets/circle-dark.svg" alt="decorative circle" class="w-full h-full"/>
      </div>

      <div class="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <h1 class="text-3xl sm:text-4xl font-extrabold">TicketApp — Track & Resolve</h1>
          <p class="mt-4 text-slate-300 max-w-xl">Manage issues, track progress, and resolve tickets — a simple, dark-themed ticket manager with authentication and full CRUD.</p>
          <div class="mt-6 flex gap-3">
            <router-link to="/auth/login" class="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-500 text-white">Login</router-link>
            <router-link to="/auth/signup" class="px-4 py-2 rounded-md border border-slate-700 hover:bg-slate-800 text-slate-200">Get Started</router-link>
          </div>
        </div>
        <div class="hidden lg:block">
          <div class="rounded-xl bg-slate-800 p-6 shadow-lg">
            <h3 class="font-semibold">Features</h3>
            <ul class="mt-3 space-y-2 text-slate-300">
              <li>• Protected routes with simulated auth</li>
              <li>• Create, update, delete tickets</li>
              <li>• Responsive and accessible</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="absolute left-0 right-0 bottom-0 pointer-events-none z-0">
        <img src="/src/assets/wave-dark.svg" alt="wave" class="w-full h-28 object-cover"/>
      </div>
    </section>

    <section class="mt-8 grid md:grid-cols-3 gap-6 relative z-10">
      <div class="rounded-2xl bg-slate-800 p-5 shadow">
        <h4 class="font-semibold">Fast setup</h4>
        <p class="text-slate-300 mt-2">Zero backend required — runs in the browser.</p>
      </div>
      <div class="rounded-2xl bg-slate-800 p-5 shadow">
        <h4 class="font-semibold">Secure simulation</h4>
        <p class="text-slate-300 mt-2">Session token in localStorage, protected routes and logout.</p>
      </div>
      <div class="rounded-2xl bg-slate-800 p-5 shadow">
        <h4 class="font-semibold">Accessible</h4>
        <p class="text-slate-300 mt-2">Semantic markup and visible focus states.</p>
      </div>
    </section>
  </main>
</template>
<script setup>
// Landing page purely presentational
</script>
