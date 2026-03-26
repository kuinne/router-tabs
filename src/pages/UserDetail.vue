<template>
  <div class="page-container">
    <div class="page-header">
      <a-button type="link" style="padding: 0;" @click="$router.push('/user/list')">
        <arrow-left-outlined /> 返回用户列表
      </a-button>
    </div>

    <div class="detail-card">
      <div class="user-profile">
        <a-avatar :size="72" :style="{ background: '#1677ff', fontSize: '28px' }">
          {{ userName[0] || '？' }}
        </a-avatar>
        <div class="user-profile-info">
          <h2 class="user-name">{{ userName || '未知用户' }}</h2>
          <div class="user-meta">
            <a-tag color="blue">管理员</a-tag>
            <a-badge status="success" text="账号正常" />
          </div>
        </div>
      </div>

      <a-divider />

      <a-descriptions :column="2" bordered size="middle">
        <a-descriptions-item label="用户 ID">{{ userId }}</a-descriptions-item>
        <a-descriptions-item label="用户名">{{ userName }}</a-descriptions-item>
        <a-descriptions-item label="邮箱">{{ userName.toLowerCase().replace(' ', '') }}@example.com</a-descriptions-item>
        <a-descriptions-item label="角色">管理员</a-descriptions-item>
        <a-descriptions-item label="注册时间">2024-01-15 09:30:00</a-descriptions-item>
        <a-descriptions-item label="最后登录">2024-03-25 14:22:11</a-descriptions-item>
        <a-descriptions-item label="所属部门">技术部</a-descriptions-item>
        <a-descriptions-item label="账号状态">
          <a-badge status="success" text="正常" />
        </a-descriptions-item>
      </a-descriptions>
    </div>

    <a-alert
      type="warning"
      show-icon
      style="margin-top: 16px;"
    >
      <template #message>页签更新演示</template>
      <template #description>
        同一个路由路径 <code>/user/detail</code> 只会对应一个页签。
        点击列表中不同用户的「详情」时，页签名称不变但页面内容会刷新（同 path 不同 query 共享同一页签）。
        当前用户 ID：<strong>{{ userId }}</strong>
      </template>
    </a-alert>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeftOutlined } from '@ant-design/icons-vue'
import { useTabTitle } from '@/router-tabs/utils'

defineOptions({ name: 'UserDetail' })

const route = useRoute()
const userId = computed(() => route.query.id || '1')
const userName = computed(() => String(route.query.name))
// 设置页签标题
const setTitle = useTabTitle()
setTitle(computed(() => userName.value ? `${userName.value} - 用户详情` : ''))
</script>

<style scoped>
.page-container {
  height: 100%;
  overflow-y: auto;
  max-width: 800px;
}

.page-header {
  margin-bottom: 16px;
}

.detail-card {
  background: #fff;
  border-radius: 10px;
  padding: 24px;
  border: 1px solid #f0f0f0;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 4px;
}

.user-profile-info {
  flex: 1;
}

.user-name {
  font-size: 20px;
  font-weight: 700;
  margin: 0 0 8px;
  color: rgba(0, 0, 0, 0.85);
}

.user-meta {
  display: flex;
  align-items: center;
  gap: 10px;
}

code {
  background: #f5f5f5;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 12px;
}
</style>
