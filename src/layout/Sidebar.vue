<template>
  <div class="sidebar">
    <div class="sidebar-logo">
      <span class="sidebar-logo-icon">⚡</span>
      <span class="sidebar-logo-text">中台系统</span>
    </div>

    <a-menu
      v-model:selectedKeys="selectedKeys"
      v-model:openKeys="openKeys"
      mode="inline"
      theme="dark"
      :inline-collapsed="false"
      style="border-right: none; background: transparent;"
      @click="handleMenuClick"
    >
      <a-menu-item key="/dashboard">
        <template #icon><dashboard-outlined /></template>
        仪表板
      </a-menu-item>

      <a-sub-menu key="user">
        <template #icon><team-outlined /></template>
        <template #title>用户管理</template>
        <a-menu-item key="/user/list">用户列表</a-menu-item>
        <a-menu-item key="/user/detail">用户详情</a-menu-item>
      </a-sub-menu>

      <a-sub-menu key="order">
        <template #icon><shopping-outlined /></template>
        <template #title>订单管理</template>
        <a-menu-item key="/order/list">订单列表</a-menu-item>
      </a-sub-menu>

      <a-menu-item key="/products">
        <template #icon><shop-outlined /></template>
        商品管理
      </a-menu-item>

      <a-sub-menu key="demo">
        <template #icon><experiment-outlined /></template>
        <template #title>功能演示</template>
        <a-menu-item key="/demo/guard">关闭守卫</a-menu-item>
        <a-menu-item key="/demo/close">程序化关闭</a-menu-item>
        <a-menu-item key="/demo/iframe">iframe 页面</a-menu-item>
        <a-menu-item key="/demo/tab-title">动态页签标题</a-menu-item>
        <a-menu-item key="/demo/fixed-tab">固定页签</a-menu-item>
      </a-sub-menu>

      <a-menu-item key="/settings">
        <template #icon><setting-outlined /></template>
        系统设置
      </a-menu-item>
    </a-menu>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  DashboardOutlined,
  TeamOutlined,
  ShoppingOutlined,
  ShopOutlined,
  ExperimentOutlined,
  SettingOutlined
} from '@ant-design/icons-vue'

const route = useRoute()
const router = useRouter()

const selectedKeys = computed(() => [route.path])

// 根据当前路由展开对应的子菜单
const getOpenKeysByPath = (path: string): string[] => {
  if (path.startsWith('/user')) return ['user']
  if (path.startsWith('/order')) return ['order']
  if (path.startsWith('/demo')) return ['demo']
  return []
}

const openKeys = ref<string[]>(getOpenKeysByPath(route.path))

watch(() => route.path, (path) => {
  const keys = getOpenKeysByPath(path)
  keys.forEach(key => {
    if (!openKeys.value.includes(key)) {
      openKeys.value.push(key)
    }
  })
})

const handleMenuClick = ({ key }: { key: string }) => {
  router.push(key)
}
</script>

<style scoped>
.sidebar {
  width: 220px;
  height: 100%;
  background: #001529;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  overflow-y: auto;
  overflow-x: hidden;
}

.sidebar-logo {
  height: 48px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  gap: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  flex-shrink: 0;
}

.sidebar-logo-icon {
  font-size: 20px;
}

.sidebar-logo-text {
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  white-space: nowrap;
}
</style>
