<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">固定页签</h2>
      <a-tag color="blue" style="font-size: 13px;">meta.affix</a-tag>
    </div>

    <a-alert type="info" show-icon style="margin-bottom: 20px;">
      <template #message>功能说明</template>
      <template #description>
        在菜单/路由配置中声明 <code>affix: true</code>，该页签将在应用启动时自动打开并始终保持固定，
        用户无法通过任何方式关闭它（关闭按钮、右键菜单、关闭全部、关闭其他均无效）。
        这是业界主流后台框架（如 vue-element-admin）的标准做法。
      </template>
    </a-alert>

    <!-- 当前固定页签状态 -->
    <div class="demo-section">
      <div class="demo-section-title">当前已固定的页签</div>
      <div class="demo-section-desc">以下页签在路由配置中声明了 <code>affix: true</code>，应用启动时自动加载，不可关闭。</div>
      <div v-if="affixPages.length === 0" class="empty-tip">暂无固定页签</div>
      <div v-else class="affix-list">
        <div v-for="item in affixPages" :key="item.path" class="affix-item">
          <pushpin-outlined class="affix-icon" />
          <div class="affix-info">
            <span class="affix-name">{{ item.name }}</span>
            <span class="affix-path">{{ item.path }}</span>
          </div>
          <a-tag color="blue">已固定</a-tag>
        </div>
      </div>
    </div>

    <!-- 效果说明 -->
    <div class="demo-section">
      <div class="demo-section-title">固定后的行为</div>
      <a-descriptions :column="1" bordered size="small">
        <a-descriptions-item label="启动时自动打开">✅ 无需用户手动导航，应用初始化时预加载</a-descriptions-item>
        <a-descriptions-item label="页签关闭按钮">不显示 × 按钮，改为显示图钉图标</a-descriptions-item>
        <a-descriptions-item label="右键「关闭当前」">置灰禁用</a-descriptions-item>
        <a-descriptions-item label="「关闭全部」">仅关闭非固定页签；若仅剩固定页签，按钮禁用</a-descriptions-item>
        <a-descriptions-item label="「关闭其他」">仅关闭非固定的其他页签</a-descriptions-item>
        <a-descriptions-item label="下拉列表">显示图钉图标，不显示关闭按钮</a-descriptions-item>
      </a-descriptions>
    </div>

    <!-- API 参考 -->
    <div class="demo-section">
      <div class="demo-section-title">配置方式</div>
      <div class="demo-section-desc">在菜单数据中为需要固定的项目添加 <code>affix: true</code> 即可，无需任何其他代码。</div>
      <div class="code-block">
<span class="cm">// src/menu-data.ts</span>
<span class="kw">export const</span> menuTree: MenuItem[] = [
  {
    id: <span class="str">'dashboard'</span>,
    name: <span class="str">'仪表板'</span>,
    path: <span class="str">'/dashboard'</span>,
    component: <span class="str">'Dashboard'</span>,
    <span class="hl">affix: true</span>   <span class="cm">// 👈 声明为固定页签</span>
  },
  <span class="cm">// 其他菜单项...</span>
]</div>

      <div class="demo-section-desc" style="margin-top: 16px;">若使用标准 Vue Router 路由配置，在路由 meta 中添加 <code>_affix: true</code>：</div>
      <div class="code-block">
<span class="cm">// src/router/index.ts</span>
{
  path: <span class="str">'/dashboard'</span>,
  component: Dashboard,
  meta: {
    _componentName: <span class="str">'Dashboard'</span>,
    <span class="hl">_affix: true</span>   <span class="cm">// 👈 路由 meta 方式</span>
  }
}</div>
    </div>

    <!-- 与业界对比 -->
    <div class="demo-section">
      <div class="demo-section-title">与业界方案对比</div>
      <a-table
        :data-source="compareData"
        :columns="compareColumns"
        :pagination="false"
        size="small"
        bordered
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { PushpinOutlined } from '@ant-design/icons-vue'
import { menuTree } from '@/menu-data'
import router from '@/router'

defineOptions({ name: 'FixedTabDemo' })

// 从路由表中收集所有声明了 _affix 的路由，用于展示当前固定状态
const affixPages = computed(() => {
  const routes = router.getRoutes().filter(r => r.meta?._affix && r.path !== '/')
  return routes.map(r => {
    const findName = (items: typeof menuTree): string => {
      for (const item of items) {
        if (item.path === r.path) return item.name
        if (item.children) {
          const found = findName(item.children)
          if (found) return found
        }
      }
      return r.path
    }
    return { path: r.path, name: findName(menuTree) }
  })
})

const compareData = [
  { key: '1', framework: 'vue-element-admin', approach: 'route meta: affix: true', preload: '✅ 自动预加载', config: '路由定义处声明' },
  { key: '2', framework: 'Ruoyi Vue', approach: 'route meta: affix: true', preload: '✅ 自动预加载', config: '路由定义处声明' },
  { key: '3', framework: '本项目', approach: 'menu/route meta: affix: true', preload: '✅ 自动预加载', config: '菜单数据处声明' },
]

const compareColumns = [
  { title: '框架', dataIndex: 'framework', key: 'framework' },
  { title: '配置方式', dataIndex: 'approach', key: 'approach' },
  { title: '是否自动预加载', dataIndex: 'preload', key: 'preload' },
  { title: '配置位置', dataIndex: 'config', key: 'config' },
]
</script>

<style scoped>
.page-container {
  height: 100%;
  overflow-y: auto;
  max-width: 800px;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.page-title {
  font-size: 18px;
  font-weight: 700;
  margin: 0;
  color: rgba(0, 0, 0, 0.85);
}

.demo-section {
  background: #fff;
  border-radius: 10px;
  padding: 20px 24px;
  border: 1px solid #f0f0f0;
  margin-bottom: 16px;
}

.demo-section-title {
  font-size: 15px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.85);
  margin-bottom: 6px;
}

.demo-section-desc {
  font-size: 13px;
  color: rgba(0, 0, 0, 0.45);
  margin-bottom: 14px;
}

.empty-tip {
  font-size: 13px;
  color: rgba(0, 0, 0, 0.35);
  padding: 8px 0;
}

.affix-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.affix-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border: 1px solid #e0eeff;
  background: #f0f6ff;
  border-radius: 8px;
}

.affix-icon {
  font-size: 15px;
  color: var(--theme-color);
  flex-shrink: 0;
}

.affix-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.affix-name {
  font-size: 14px;
  color: rgba(0, 0, 0, 0.85);
  font-weight: 500;
}

.affix-path {
  font-size: 12px;
  color: rgba(0, 0, 0, 0.4);
  font-family: 'JetBrains Mono', Consolas, monospace;
}

.code-block {
  background: #1e1e2e;
  border-radius: 8px;
  padding: 16px 20px;
  font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace;
  font-size: 13px;
  line-height: 1.8;
  color: #cdd6f4;
  white-space: pre;
  overflow-x: auto;
}

.code-block :deep(.kw)  { color: #cba6f7; }
.code-block :deep(.str) { color: #a6e3a1; }
.code-block :deep(.cm)  { color: #6c7086; font-style: italic; }
.code-block :deep(.hl)  { color: #f9e2af; font-weight: 600; }

code {
  background: #f5f5f5;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 12px;
  color: #d73a49;
}
</style>
