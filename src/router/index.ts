import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import Layout from '@/layout/index.vue'
import { menuTree, type MenuItem } from '@/menu-data'

const pageModules = import.meta.glob('@/pages/*.vue')

function getPageComponent(componentName: string) {
  const key = `/src/pages/${componentName}.vue`
  return pageModules[key]
}

function buildRoutesFromMenu(items: MenuItem[]): RouteRecordRaw[] {
  const routes: RouteRecordRaw[] = []
  for (const item of items) {
    if (item.path && item.component) {
      routes.push({
        path: item.path.replace(/^\//, ''),
        component: getPageComponent(item.component),
        meta: { _componentName: item.component }
      })
    }
    if (item.children) {
      routes.push(...buildRoutesFromMenu(item.children))
    }
  }
  return routes
}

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
        ...buildRoutesFromMenu(menuTree)
      ]
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})

export default router
