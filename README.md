# TicketApp — Vue + Tailwind (Dark)

This is a Vue 3 + Vite + TailwindCSS implementation of the TicketApp, matching the React version design exactly (permanently dark theme).

## Quick start (npm)

```bash
npm install
npm run dev
```

Open the URL shown by Vite (usually `http://localhost:5173`).

## Features
- Landing page with wave and decorative circle
- Signup and Login (localStorage-based)
- Protected Dashboard and Ticket Manager routes
- Ticket CRUD (persisted in localStorage under `ticketapp_tickets`)
- Session stored in localStorage under `ticketapp_session`
- Permanent dark theme and Tailwind styling
- Fully commented components and stores

## GitHub
To push to GitHub:

```bash
git init
git add .
git commit -m "Initial commit - TicketApp Vue Tailwind"
git branch -M main
git remote add origin https://github.com/<your-username>/ticketapp-vue-tailwind.git
git push -u origin main
```
