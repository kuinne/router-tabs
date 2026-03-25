<template>
  <div class="home-page">
    <div class="home-hero">
      <div class="home-hero-icon">⚡</div>
      <h1 class="home-hero-title">多页签功能演示系统</h1>
      <p class="home-hero-desc">
        一个完整的中台项目，展示 router-tabs 多页签组件的所有核心功能
      </p>
    </div>

    <a-row :gutter="[16, 16]" class="feature-grid">
      <a-col :xs="24" :sm="12" :md="8" v-for="feature in features" :key="feature.title">
        <div class="feature-card" @click="$router.push(feature.path)">
          <div class="feature-card-icon">{{ feature.icon }}</div>
          <div class="feature-card-body">
            <div class="feature-card-title">{{ feature.title }}</div>
            <div class="feature-card-desc">{{ feature.desc }}</div>
          </div>
          <right-outlined class="feature-card-arrow" />
        </div>
      </a-col>
    </a-row>

    <div class="tips-section">
      <a-alert type="info" show-icon>
        <template #message>使用提示</template>
        <template #description>
          <ul class="tips-list">
            <li>点击左侧菜单导航到各功能页面，页签会自动添加</li>
            <li>页签支持<strong>拖拽排序</strong>，超出宽度时可左右滚动</li>
            <li>点击右上角「多页签模式」开关可切换单/多页签模式</li>
            <li>刷新页面后，已打开的标签会从 <code>sessionStorage</code> 自动恢复</li>
            <li>按 <kbd>F11</kbd> 或点击全屏按钮可切换全屏模式</li>
          </ul>
        </template>
      </a-alert>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RightOutlined } from '@ant-design/icons-vue'

defineOptions({ name: 'Home' })

const features = [
  {
    icon: '📊',
    title: '仪表板',
    desc: '数据统计面板，Keep-alive 缓存演示',
    path: '/dashboard'
  },
  {
    icon: '👥',
    title: '用户列表',
    desc: '数据表格，点击进入详情页',
    path: '/user/list'
  },
  {
    icon: '🛒',
    title: '订单管理',
    desc: '订单数据表格展示',
    path: '/order/list'
  },
  {
    icon: '🛡️',
    title: '关闭守卫演示',
    desc: '表单有未保存内容时阻止关闭',
    path: '/demo/guard'
  },
  {
    icon: '⚙️',
    title: '程序化关闭',
    desc: '使用 closeTab() API 关闭指定标签',
    path: '/demo/close'
  },
  {
    icon: '🌐',
    title: 'iframe 页面',
    desc: '外部页面嵌入，切换标签保留状态',
    path: '/demo/iframe'
  }
]
</script>

<style scoped>
.home-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px 0;
}

.home-hero {
  text-align: center;
  padding: 32px 0 28px;
}

.home-hero-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.home-hero-title {
  font-size: 26px;
  font-weight: 700;
  color: rgba(0, 0, 0, 0.85);
  margin: 0 0 10px;
}

.home-hero-desc {
  font-size: 15px;
  color: rgba(0, 0, 0, 0.45);
  margin: 0;
}

.feature-grid {
  margin-bottom: 24px;
}

.feature-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  cursor: pointer;
  transition: box-shadow 0.2s, border-color 0.2s, transform 0.15s;
}

.feature-card:hover {
  border-color: var(--theme-color);
  box-shadow: 0 2px 12px rgba(22, 119, 255, 0.12);
  transform: translateY(-2px);
}

.feature-card-icon {
  font-size: 28px;
  flex-shrink: 0;
}

.feature-card-body {
  flex: 1;
  min-width: 0;
}

.feature-card-title {
  font-size: 14px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.85);
  margin-bottom: 3px;
}

.feature-card-desc {
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
}

.feature-card-arrow {
  font-size: 12px;
  color: rgba(0, 0, 0, 0.25);
  flex-shrink: 0;
}

.tips-section {
  margin-top: 8px;
}

.tips-list {
  margin: 6px 0 0;
  padding-left: 20px;
  font-size: 13px;
  line-height: 2;
}

.tips-list strong {
  color: rgba(0, 0, 0, 0.85);
}

.tips-list code {
  background: #f5f5f5;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 12px;
}

kbd {
  background: #f0f0f0;
  border: 1px solid #d9d9d9;
  border-radius: 3px;
  padding: 1px 5px;
  font-size: 12px;
}
</style>
