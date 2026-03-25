<template>
  <div class="dashboard-page">
    <div class="page-header">
      <h2 class="page-title">仪表板</h2>
      <span class="page-subtitle">欢迎回来，管理员 👋</span>
    </div>

    <!-- KPI 统计卡片 -->
    <a-row :gutter="[16, 16]" class="stat-row">
      <a-col :xs="12" :sm="6" v-for="stat in stats" :key="stat.label">
        <div class="stat-card" :style="{ '--stat-color': stat.color }">
          <div class="stat-icon">{{ stat.icon }}</div>
          <div class="stat-body">
            <div class="stat-value">
              <a-statistic :value="stat.value" :value-style="{ color: stat.color, fontSize: '24px', fontWeight: 700 }">
                <template #suffix v-if="stat.suffix">{{ stat.suffix }}</template>
              </a-statistic>
            </div>
            <div class="stat-label">{{ stat.label }}</div>
            <div class="stat-trend" :class="stat.trend > 0 ? 'up' : 'down'">
              {{ stat.trend > 0 ? '↑' : '↓' }} {{ Math.abs(stat.trend) }}% 较昨日
            </div>
          </div>
        </div>
      </a-col>
    </a-row>

    <a-row :gutter="16" style="margin-top: 16px;">
      <!-- 简易图表 -->
      <a-col :xs="24" :md="14">
        <div class="panel">
          <div class="panel-header">
            <span class="panel-title">近7日订单趋势</span>
            <span class="panel-desc">每日新增订单量</span>
          </div>
          <div class="chart-area">
            <div class="chart-bars">
              <div
                v-for="(bar, i) in chartData"
                :key="i"
                class="chart-bar-wrap"
              >
                <div class="chart-bar" :style="{ height: bar.height + '%' }" :title="bar.value + ' 单'" />
                <div class="chart-label">{{ bar.day }}</div>
              </div>
            </div>
          </div>
        </div>
      </a-col>

      <!-- 最近活动 -->
      <a-col :xs="24" :md="10">
        <div class="panel">
          <div class="panel-header">
            <span class="panel-title">最近活动</span>
          </div>
          <div class="activity-list">
            <div v-for="item in activities" :key="item.id" class="activity-item">
              <a-avatar :size="32" :style="{ background: item.color, fontSize: '13px', flexShrink: 0 }">
                {{ item.avatar }}
              </a-avatar>
              <div class="activity-content">
                <div class="activity-text">{{ item.text }}</div>
                <div class="activity-time">{{ item.time }}</div>
              </div>
            </div>
          </div>
        </div>
      </a-col>
    </a-row>

    <div class="cache-tip">
      <info-circle-outlined style="color: #1677ff;" />
      此页面已开启 Keep-alive 缓存，切换到其他页签后再回来，页面状态不会丢失。
      <strong>计数器验证：{{ visitCount }} 次访问（不会重置）</strong>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { InfoCircleOutlined } from '@ant-design/icons-vue'

defineOptions({ name: 'Dashboard' })

const visitCount = ref(0)
onMounted(() => {
  visitCount.value++
})

const stats = [
  { icon: '👥', label: '总用户数', value: 12846, trend: 5.2, color: '#1677ff', suffix: '' },
  { icon: '🛒', label: '今日订单', value: 386, trend: -2.1, color: '#52c41a', suffix: '' },
  { icon: '📦', label: '商品数量', value: 2340, trend: 1.8, color: '#fa8c16', suffix: '' },
  { icon: '💰', label: '月营收(万)', value: 84.6, trend: 12.3, color: '#722ed1', suffix: '' }
]

const chartData = [
  { day: '周一', value: 210, height: 55 },
  { day: '周二', value: 280, height: 72 },
  { day: '周三', value: 195, height: 50 },
  { day: '周四', value: 350, height: 90 },
  { day: '周五', value: 320, height: 82 },
  { day: '周六', value: 386, height: 100 },
  { day: '周日', value: 260, height: 67 }
]

const activities = [
  { id: 1, avatar: '张', color: '#1677ff', text: '张三 创建了新订单 #20240325', time: '2分钟前' },
  { id: 2, avatar: '李', color: '#52c41a', text: '李四 更新了用户资料', time: '15分钟前' },
  { id: 3, avatar: '王', color: '#fa8c16', text: '王五 添加了10件新商品', time: '1小时前' },
  { id: 4, avatar: '赵', color: '#722ed1', text: '赵六 导出了销售报表', time: '3小时前' },
  { id: 5, avatar: '陈', color: '#eb2f96', text: '陈七 完成了系统配置', time: '昨天 16:30' }
]
</script>

<style scoped>
.dashboard-page {
  height: 100%;
  overflow-y: auto;
}

.page-header {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 20px;
}

.page-title {
  font-size: 20px;
  font-weight: 700;
  color: rgba(0, 0, 0, 0.85);
  margin: 0;
}

.page-subtitle {
  font-size: 14px;
  color: rgba(0, 0, 0, 0.45);
}

.stat-card {
  background: #fff;
  border-radius: 10px;
  padding: 20px;
  display: flex;
  gap: 16px;
  align-items: flex-start;
  border: 1px solid #f0f0f0;
  transition: box-shadow 0.2s;
}

.stat-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.stat-icon {
  font-size: 28px;
  line-height: 1;
  margin-top: 4px;
}

.stat-body {
  flex: 1;
}

.stat-label {
  font-size: 13px;
  color: rgba(0, 0, 0, 0.45);
  margin-top: 2px;
}

.stat-trend {
  font-size: 12px;
  margin-top: 4px;
}

.stat-trend.up {
  color: #52c41a;
}

.stat-trend.down {
  color: #ff4d4f;
}

.panel {
  background: #fff;
  border-radius: 10px;
  border: 1px solid #f0f0f0;
  height: 240px;
  display: flex;
  flex-direction: column;
}

.panel-header {
  padding: 16px 20px 12px;
  border-bottom: 1px solid #f5f5f5;
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.panel-title {
  font-size: 15px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.85);
}

.panel-desc {
  font-size: 12px;
  color: rgba(0, 0, 0, 0.35);
}

.chart-area {
  flex: 1;
  padding: 16px 20px 12px;
  display: flex;
  align-items: flex-end;
}

.chart-bars {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  width: 100%;
  height: 100%;
}

.chart-bar-wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  justify-content: flex-end;
  gap: 4px;
}

.chart-bar {
  width: 100%;
  background: linear-gradient(180deg, #4096ff, #1677ff);
  border-radius: 4px 4px 0 0;
  min-height: 4px;
  transition: height 0.5s ease;
  cursor: pointer;
}

.chart-bar:hover {
  background: linear-gradient(180deg, #69b1ff, #4096ff);
}

.chart-label {
  font-size: 11px;
  color: rgba(0, 0, 0, 0.35);
  white-space: nowrap;
}

.activity-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px 16px;
}

.activity-item {
  display: flex;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid #fafafa;
}

.activity-item:last-child {
  border-bottom: none;
}

.activity-content {
  flex: 1;
  min-width: 0;
}

.activity-text {
  font-size: 13px;
  color: rgba(0, 0, 0, 0.75);
  line-height: 1.4;
}

.activity-time {
  font-size: 11px;
  color: rgba(0, 0, 0, 0.35);
  margin-top: 2px;
}

.cache-tip {
  margin-top: 16px;
  padding: 12px 16px;
  background: #e6f4ff;
  border: 1px solid #91caff;
  border-radius: 8px;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.65);
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
