import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/layout/index.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          component: () => import('@/pages/Home.vue'),
          meta: { _componentName: 'Home' }
        },
        {
          path: 'dashboard',
          component: () => import('@/pages/Dashboard.vue'),
          meta: { _componentName: 'Dashboard' }
        },
        {
          path: 'user/list',
          component: () => import('@/pages/UserList.vue'),
          meta: { _componentName: 'UserList' }
        },
        {
          path: 'user/detail',
          component: () => import('@/pages/UserDetail.vue'),
          meta: { _componentName: 'UserDetail' }
        },
        {
          path: 'order/list',
          component: () => import('@/pages/OrderList.vue'),
          meta: { _componentName: 'OrderList' }
        },
        {
          path: 'products',
          component: () => import('@/pages/Products.vue'),
          meta: { _componentName: 'Products' }
        },
        {
          path: 'demo/guard',
          component: () => import('@/pages/GuardDemo.vue'),
          meta: { _componentName: 'GuardDemo' }
        },
        {
          path: 'demo/close',
          component: () => import('@/pages/CloseDemo.vue'),
          meta: { _componentName: 'CloseDemo' }
        },
        {
          path: 'demo/iframe',
          component: () => import('@/pages/IframeDemo.vue'),
          meta: { _componentName: 'IframeDemo' }
        },
        {
          path: 'settings',
          component: () => import('@/pages/Settings.vue'),
          meta: { _componentName: 'Settings' }
        }
      ]
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})

export default router
