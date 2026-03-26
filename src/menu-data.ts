export interface MenuItem {
  id: string
  name: string
  path?: string
  icon?: string
  children?: MenuItem[]
  target?: 'iframe'
  url?: string
  /** 对应 src/pages/ 下的组件文件名（不含 .vue），用于动态生成路由 */
  component?: string
  /** 固定页签：为 true 时该页签不可被关闭，且应用启动时自动打开 */
  affix?: boolean
}

export const menuTree: MenuItem[] = [
  {
    id: 'dashboard',
    name: '仪表板',
    path: '/dashboard',
    icon: 'DashboardOutlined',
    component: 'Dashboard',
    affix: true
  },
  {
    id: 'user',
    name: '用户管理',
    icon: 'TeamOutlined',
    children: [
      { id: 'user-list', name: '用户列表', path: '/user/list', component: 'UserList' },
      { id: 'user-detail', name: '用户详情', path: '/user/detail', component: 'UserDetail' }
    ]
  },
  {
    id: 'order',
    name: '订单管理',
    icon: 'ShoppingOutlined',
    children: [
      { id: 'order-list', name: '订单列表', path: '/order/list', component: 'OrderList' }
    ]
  },
  {
    id: 'products',
    name: '商品管理',
    path: '/products',
    icon: 'ShopOutlined',
    component: 'Products'
  },
  {
    id: 'demo',
    name: '功能演示',
    icon: 'ExperimentOutlined',
    children: [
      { id: 'demo-guard', name: '关闭守卫', path: '/demo/guard', component: 'GuardDemo' },
      { id: 'demo-close', name: '程序化关闭', path: '/demo/close', component: 'CloseDemo' },
      { id: 'demo-tab-title', name: '动态页签标题', path: '/demo/tab-title', component: 'TabTitleDemo' },
      { id: 'demo-fixed-tab', name: '固定页签', path: '/demo/fixed-tab', component: 'FixedTabDemo' },
      {
        id: 'demo-iframe',
        name: 'iframe 页面',
        path: '/demo/iframe',
        target: 'iframe',
        url: '/iframe-demo.html',
        component: 'IframeDemo'
      }
    ]
  },
  {
    id: 'settings',
    name: '系统设置',
    path: '/settings',
    icon: 'SettingOutlined',
    component: 'Settings'
  }
]

// 根据路径快速查找菜单项（扁平化 Map）
const menuPathMap = new Map<string, MenuItem>()

function buildMenuMap(items: MenuItem[]) {
  items.forEach(item => {
    if (item.path) {
      menuPathMap.set(item.path, item)
    }
    if (item.children) {
      buildMenuMap(item.children)
    }
  })
}

buildMenuMap(menuTree)

export function getMenuByPath(path: string): MenuItem | null {
  // 忽略 query 参数
  const pathname = path.split('?')[0]
  return menuPathMap.get(pathname) || null
}

// 从根到目标叶节点的完整路径（用于面包屑）
export function findMenuPathByLeafPath(fullPath: string): MenuItem[] {
  const path = fullPath.split('?')[0]

  function dfs(items: MenuItem[], currentPath: MenuItem[]): MenuItem[] | null {
    for (const item of items) {
      const newPath = [...currentPath, item]
      if (item.path === path) {
        return newPath
      }
      if (item.children) {
        const result = dfs(item.children, newPath)
        if (result) return result
      }
    }
    return null
  }

  return dfs(menuTree, []) || []
}

// 获取所有 iframe 类型菜单项
export function getIframeMenus(): MenuItem[] {
  const result: MenuItem[] = []

  function collect(items: MenuItem[]) {
    items.forEach(item => {
      if (item.target === 'iframe' && item.path && item.url) {
        result.push(item)
      }
      if (item.children) collect(item.children)
    })
  }

  collect(menuTree)
  return result
}
