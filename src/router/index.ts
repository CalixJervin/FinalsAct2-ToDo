// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      redirect: '/today' 
    },
    {
      path: '/today',
      name: 'Today',

      component: () => import('../views/TodayView.vue') 
    },

    /*
    {
      path: '/upcoming',
      name: 'Upcoming',
      component: () => import('../views/UpcomingView.vue')
    },
    */

    {
      path: '/done',
      name: 'Done',
      component: () => import('../views/DoneView.vue')
    },

    /*
    {
      path: '/missed',
      name: 'Missed',
      component: () => import('../views/MissedView.vue')
    }
    */
  ]
})

export default router