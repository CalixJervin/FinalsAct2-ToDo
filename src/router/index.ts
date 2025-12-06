// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'

// 1. Define your routes
// We map a URL (like /today) to a Component
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      // For now, let's just redirect home to "today"
      redirect: '/today' 
    },
    {
      path: '/today',
      name: 'Today',
      // lazy-loading: only loads this file when you visit the page
      component: () => import('../views/TodayView.vue') 
    },
    {
      path: '/upcoming',
      name: 'Upcoming',
      component: () => import('../views/UpcomingView.vue')
    },
    {
      path: '/done',
      name: 'Done',
      component: () => import('../views/DoneView.vue')
    },
    {
      path: '/missed',
      name: 'Missed',
      component: () => import('../views/MissedView.vue')
    }
  ]
})

export default router