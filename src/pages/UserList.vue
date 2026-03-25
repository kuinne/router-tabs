<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">用户列表</h2>
      <a-button type="primary">
        <template #icon><plus-outlined /></template>
        新增用户
      </a-button>
    </div>

    <div class="search-bar">
      <a-input-search
        v-model:value="searchText"
        placeholder="搜索用户名或邮箱..."
        style="width: 280px;"
        @search="handleSearch"
      />
      <a-select v-model:value="roleFilter" style="width: 140px;" placeholder="筛选角色">
        <a-select-option value="">全部角色</a-select-option>
        <a-select-option value="admin">管理员</a-select-option>
        <a-select-option value="editor">编辑</a-select-option>
        <a-select-option value="viewer">访客</a-select-option>
      </a-select>
      <a-button @click="handleReset">重置</a-button>
    </div>

    <a-table
      :dataSource="filteredUsers"
      :columns="columns"
      :pagination="{ pageSize: 8, showSizeChanger: false, showTotal: total => `共 ${total} 条` }"
      row-key="id"
      size="middle"
      :scroll="{ x: 700 }"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'name'">
          <div class="user-name-cell">
            <a-avatar :size="32" :style="{ background: record.avatarColor, fontSize: '13px' }">
              {{ record.name[0] }}
            </a-avatar>
            <span>{{ record.name }}</span>
          </div>
        </template>
        <template v-if="column.key === 'role'">
          <a-tag :color="roleColors[record.role]">{{ roleNames[record.role] }}</a-tag>
        </template>
        <template v-if="column.key === 'status'">
          <a-badge :status="record.status === 'active' ? 'success' : 'error'" :text="record.status === 'active' ? '正常' : '禁用'" />
        </template>
        <template v-if="column.key === 'action'">
          <a-space>
            <a @click="viewDetail(record)">详情</a>
            <a-divider type="vertical" />
            <a style="color: #ff4d4f;">删除</a>
          </a-space>
        </template>
      </template>
    </a-table>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { PlusOutlined } from '@ant-design/icons-vue'

defineOptions({ name: 'UserList' })

const router = useRouter()

const searchText = ref('')
const roleFilter = ref('')

interface User {
  id: number
  name: string
  email: string
  role: string
  status: string
  createTime: string
  avatarColor: string
}

const users: User[] = [
  { id: 1, name: '张伟', email: 'zhangwei@example.com', role: 'admin', status: 'active', createTime: '2024-01-15', avatarColor: '#1677ff' },
  { id: 2, name: '李静', email: 'lijing@example.com', role: 'editor', status: 'active', createTime: '2024-01-20', avatarColor: '#52c41a' },
  { id: 3, name: '王磊', email: 'wanglei@example.com', role: 'viewer', status: 'inactive', createTime: '2024-02-01', avatarColor: '#fa8c16' },
  { id: 4, name: '陈梅', email: 'chenmei@example.com', role: 'editor', status: 'active', createTime: '2024-02-10', avatarColor: '#722ed1' },
  { id: 5, name: '刘洋', email: 'liuyang@example.com', role: 'viewer', status: 'active', createTime: '2024-02-15', avatarColor: '#eb2f96' },
  { id: 6, name: '赵鑫', email: 'zhaoxin@example.com', role: 'admin', status: 'active', createTime: '2024-02-20', avatarColor: '#13c2c2' },
  { id: 7, name: '黄华', email: 'huanghua@example.com', role: 'editor', status: 'inactive', createTime: '2024-03-01', avatarColor: '#a0d911' },
  { id: 8, name: '周敏', email: 'zhoumin@example.com', role: 'viewer', status: 'active', createTime: '2024-03-05', avatarColor: '#ff7a45' },
  { id: 9, name: '吴健', email: 'wujian@example.com', role: 'editor', status: 'active', createTime: '2024-03-10', avatarColor: '#1677ff' },
  { id: 10, name: '孙丽', email: 'sunli@example.com', role: 'viewer', status: 'active', createTime: '2024-03-12', avatarColor: '#52c41a' },
  { id: 11, name: '朱峰', email: 'zhufeng@example.com', role: 'admin', status: 'active', createTime: '2024-03-15', avatarColor: '#fa8c16' },
  { id: 12, name: '胡慧', email: 'huhui@example.com', role: 'viewer', status: 'inactive', createTime: '2024-03-20', avatarColor: '#722ed1' }
]

const roleColors: Record<string, string> = {
  admin: 'blue',
  editor: 'green',
  viewer: 'default'
}

const roleNames: Record<string, string> = {
  admin: '管理员',
  editor: '编辑',
  viewer: '访客'
}

const columns = [
  { title: '用户', key: 'name', dataIndex: 'name', width: 150 },
  { title: '邮箱', dataIndex: 'email', key: 'email', width: 220 },
  { title: '角色', key: 'role', dataIndex: 'role', width: 100 },
  { title: '状态', key: 'status', dataIndex: 'status', width: 90 },
  { title: '注册时间', dataIndex: 'createTime', key: 'createTime', width: 120 },
  { title: '操作', key: 'action', width: 100, fixed: 'right' }
]

const filteredUsers = computed(() => {
  return users.filter(u => {
    const matchSearch = !searchText.value ||
      u.name.includes(searchText.value) ||
      u.email.includes(searchText.value)
    const matchRole = !roleFilter.value || u.role === roleFilter.value
    return matchSearch && matchRole
  })
})

const handleSearch = () => {}
const handleReset = () => {
  searchText.value = ''
  roleFilter.value = ''
}

const viewDetail = (user: User) => {
  router.push({ path: '/user/detail', query: { id: user.id, name: user.name } })
}
</script>

<style scoped>
.page-container {
  height: 100%;
  overflow-y: auto;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.page-title {
  font-size: 18px;
  font-weight: 700;
  color: rgba(0, 0, 0, 0.85);
  margin: 0;
}

.search-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.user-name-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>
