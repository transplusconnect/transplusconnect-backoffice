import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      children: [
        {
          path:'',
          name:'analytics',
          component: ()=>import('../components/Analytics/AnalyticsComponent.vue')
        }
      ]
    },
    {
      path:'/login',
      name:'login',
      component: ()=>import('../views/Loginview.vue'),
    },
  ],
})

export default router
