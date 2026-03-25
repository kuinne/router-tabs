<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">订单管理</h2>
      <div class="header-actions">
        <a-button>导出</a-button>
        <a-button type="primary">
          <plus-outlined /> 新建订单
        </a-button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <a-row :gutter="12" style="margin-bottom: 16px;">
      <a-col :span="6" v-for="stat in orderStats" :key="stat.label">
        <div class="mini-stat">
          <div class="mini-stat-value" :style="{ color: stat.color }">{{ stat.value }}</div>
          <div class="mini-stat-label">{{ stat.label }}</div>
        </div>
      </a-col>
    </a-row>

    <a-table
      :dataSource="orders"
      :columns="columns"
      :pagination="{ pageSize: 8, showTotal: t => `共 ${t} 条` }"
      row-key="id"
      size="middle"
      :scroll="{ x: 800 }"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'orderId'">
          <span style="color: var(--theme-color); cursor: pointer;">#{{ record.orderId }}</span>
        </template>
        <template v-if="column.key === 'status'">
          <a-tag :color="statusColors[record.status]">{{ statusNames[record.status] }}</a-tag>
        </template>
        <template v-if="column.key === 'amount'">
          <span style="color: #fa8c16; font-weight: 600;">¥ {{ record.amount.toFixed(2) }}</span>
        </template>
        <template v-if="column.key === 'action'">
          <a-space>
            <a>查看</a>
            <a-divider type="vertical" />
            <a>处理</a>
          </a-space>
        </template>
      </template>
    </a-table>
  </div>
</template>

<script setup lang="ts">
import { PlusOutlined } from '@ant-design/icons-vue'

defineOptions({ name: 'OrderList' })

const orderStats = [
  { label: '待处理', value: 23, color: '#fa8c16' },
  { label: '进行中', value: 156, color: '#1677ff' },
  { label: '已完成', value: 2341, color: '#52c41a' },
  { label: '已取消', value: 48, color: '#ff4d4f' }
]

const statusColors: Record<string, string> = {
  pending: 'orange',
  processing: 'blue',
  completed: 'green',
  cancelled: 'red'
}

const statusNames: Record<string, string> = {
  pending: '待处理',
  processing: '处理中',
  completed: '已完成',
  cancelled: '已取消'
}

const columns = [
  { title: '订单号', key: 'orderId', dataIndex: 'orderId', width: 120 },
  { title: '用户', dataIndex: 'user', key: 'user', width: 100 },
  { title: '商品', dataIndex: 'product', key: 'product', width: 160 },
  { title: '金额', key: 'amount', dataIndex: 'amount', width: 110 },
  { title: '状态', key: 'status', dataIndex: 'status', width: 100 },
  { title: '下单时间', dataIndex: 'time', key: 'time', width: 160 },
  { title: '操作', key: 'action', width: 100, fixed: 'right' }
]

const orders = [
  { id: 1, orderId: 'ORD20240325001', user: '张三', product: 'MacBook Pro 16寸', amount: 19999, status: 'completed', time: '2024-03-25 09:12' },
  { id: 2, orderId: 'ORD20240325002', user: '李四', product: 'iPhone 15 Pro', amount: 8999, status: 'processing', time: '2024-03-25 10:34' },
  { id: 3, orderId: 'ORD20240325003', user: '王五', product: 'AirPods Pro', amount: 1799, status: 'pending', time: '2024-03-25 11:05' },
  { id: 4, orderId: 'ORD20240324001', user: '赵六', product: 'iPad Air', amount: 5999, status: 'completed', time: '2024-03-24 14:20' },
  { id: 5, orderId: 'ORD20240324002', user: '陈七', product: 'Apple Watch S9', amount: 3299, status: 'completed', time: '2024-03-24 15:40' },
  { id: 6, orderId: 'ORD20240324003', user: '黄八', product: 'Mac Mini M3', amount: 5999, status: 'cancelled', time: '2024-03-24 16:10' },
  { id: 7, orderId: 'ORD20240323001', user: '周九', product: 'Magic Keyboard', amount: 979, status: 'completed', time: '2024-03-23 09:30' },
  { id: 8, orderId: 'ORD20240323002', user: '吴十', product: 'HomePod mini', amount: 749, status: 'processing', time: '2024-03-23 11:15' },
  { id: 9, orderId: 'ORD20240322001', user: '郑一', product: 'Apple TV 4K', amount: 1099, status: 'completed', time: '2024-03-22 14:50' }
]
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
  margin: 0;
  color: rgba(0, 0, 0, 0.85);
}

.header-actions {
  display: flex;
  gap: 8px;
}

.mini-stat {
  background: #fff;
  border-radius: 8px;
  padding: 14px 16px;
  border: 1px solid #f0f0f0;
  text-align: center;
}

.mini-stat-value {
  font-size: 24px;
  font-weight: 700;
  line-height: 1;
}

.mini-stat-label {
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
  margin-top: 4px;
}
</style>
