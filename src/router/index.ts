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
        },
        {
          path:'driver-validation',
          name:'driver-validation',
          component: ()=>import('../components/Driver_validation/DriverValidationComponent.vue'),
        },
        {
          path:'driver-validation/:id',
          name:'driver-validation-details',
          component:()=>import('../components/Driver_validation/DriverDetails.vue'),
        },
        {
          path:'users',
          name:'user-management',
          component:()=>import('../components/user_management/UserManagementComponent.vue')
        },
        {
          path:'users/:id',
          name:'driver-details',
          component:()=>import('../components/user_management/UserDetailsComponent.vue')
        },
        {
          path:'payments',
          name:'payments',
          component:()=>import('../components/payments/PaymentsComponent.vue')
        },
        {
          path:'orders',
          name:'orders',
          component:()=>import('../components/order_management/order_management.vue')
        },
        {
          path:'reviews',
          name:'reviews',
          component:()=>import('../components/reviews/ReviewComponent.vue')
        },
        {
          path:'promotions',
          name:'promotions',
          component:()=>import('../components/promotions/PromotionsManagement.vue')
        },
        {
          path:'access',
          name:'access',
          component:()=>import('../components/access_control/AccessControlManagement.vue')
        },
        {
          path:'notifications',
          name:'notifications',
          component:()=>import('../components/notifications/NotificationsManagement.vue')
        }
      ]
    },
    {
      path:'/login',
      name:'login',
      component: ()=>import('../views/LoginView.vue'),
    },
  ],
})

export default router
