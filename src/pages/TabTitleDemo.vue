<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">动态页签标题</h2>
      <a-tag color="blue" style="font-size: 13px;">useTabTitle API</a-tag>
    </div>

    <a-alert type="info" show-icon style="margin-bottom: 20px;">
      <template #message>功能说明</template>
      <template #description>
        <code>useTabTitle(title)</code> 可动态修改当前页签的标题和面包屑，
        支持静态字符串和响应式 Ref / Computed。
        标题会持久化到 localStorage，刷新页面后自动恢复；关闭页签时自动清除。
      </template>
    </a-alert>

    <!-- 实时输入绑定 -->
    <div class="demo-section">
      <div class="demo-section-title">实时绑定输入</div>
      <div class="demo-section-desc">
        标题与输入框双向绑定，修改输入内容后页签标题和面包屑同步更新
      </div>
      <div class="input-row">
        <a-input
          v-model:value="customTitle"
          placeholder="输入自定义标题…"
          style="width: 260px;"
          allow-clear
          @clear="handleReset"
        />
        <a-button type="primary" @click="handleApply" :disabled="!customTitle.trim()">
          <check-outlined /> 应用
        </a-button>
        <a-button @click="handleReset">
          <reload-outlined /> 重置为默认
        </a-button>
      </div>
      <div class="result-text" v-if="statusMsg">{{ statusMsg }}</div>
    </div>

    <!-- 预设标题快速切换 -->
    <div class="demo-section">
      <div class="demo-section-title">预设标题</div>
      <div class="demo-section-desc">点击按钮快速切换为预设的标题</div>
      <div class="preset-list">
        <a-button
          v-for="preset in presets"
          :key="preset"
          :type="activeTitle === preset ? 'primary' : 'default'"
          @click="applyPreset(preset)"
        >
          {{ preset }}
        </a-button>
      </div>
    </div>

    <!-- 当前状态 -->
    <div class="demo-section">
      <div class="demo-section-title">当前状态</div>
      <a-descriptions :column="1" bordered size="small">
        <a-descriptions-item label="页签显示标题">
          <span style="color: var(--theme-color); font-weight: 600;">{{ activeTitle || menuName }}</span>
          <a-tag v-if="activeTitle" color="blue" style="margin-left: 8px;">自定义</a-tag>
          <a-tag v-else color="default" style="margin-left: 8px;">默认</a-tag>
        </a-descriptions-item>
        <a-descriptions-item label="菜单原始名称">{{ menuName }}</a-descriptions-item>
        <a-descriptions-item label="localStorage 缓存">
          <code>{{ cachePreview }}</code>
        </a-descriptions-item>
      </a-descriptions>
    </div>

    <!-- API 参考 -->
    <div class="demo-section">
      <div class="demo-section-title">API 参考</div>
      <div class="code-block">
<span class="kw">import</span> { useTabTitle, resetTabTitle } <span class="kw">from</span> <span class="str">'@/router-tabs/utils'</span>

<span class="cm">// 1. 静态标题</span>
<span class="fn">useTabTitle</span>(<span class="str">'自定义标题'</span>)

<span class="cm">// 2. 响应式标题（推荐，与数据联动）</span>
<span class="kw">const</span> userName = <span class="fn">computed</span>(() => route.query.name)
<span class="fn">useTabTitle</span>(<span class="fn">computed</span>(() => <span class="str">`</span><span class="kw">${</span>userName.value<span class="kw">}</span><span class="str"> 的详情`</span>))

<span class="cm">// 3. 重置为菜单默认名称</span>
<span class="fn">resetTabTitle</span>(route.path)</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { CheckOutlined, ReloadOutlined } from '@ant-design/icons-vue'
import { useTabTitle, resetTabTitle } from '@/router-tabs/utils'
import { titleMap } from '@/router-tabs/utils/tab-title-store'
import { getMenuByPath } from '@/menu-data'

defineOptions({ name: 'TabTitleDemo' })

const route = useRoute()
const customTitle = ref('')
const statusMsg = ref('')

const presets = ['🚀 动态标题演示', '🎨 自定义名称', '📋 工作台', '⚙️ 配置中心']

const setTitle = useTabTitle()

// 当前生效的自定义标题
const activeTitle = computed(() => titleMap[route.path] || '')

// 菜单原始名称
const menuName = computed(() => getMenuByPath(route.path)?.name || '')

// localStorage 预览
const cachePreview = computed(() => {
  const val = titleMap[route.path]
  return val ? `"${route.path}": "${val}"` : '（无缓存）'
})

// 应用输入框中的标题
const handleApply = () => {
  const title = customTitle.value.trim()
  if (!title) return
  setTitle(title)
  statusMsg.value = `✅ 已将标题修改为：${title}`
}

// 应用预设标题
const applyPreset = (preset: string) => {
  customTitle.value = preset
  setTitle(preset)
  statusMsg.value = `✅ 已将标题修改为：${preset}`
}

// 重置为默认菜单名
const handleReset = () => {
  customTitle.value = ''
  resetTabTitle(route.path)
  statusMsg.value = '↩️ 已重置为菜单默认标题'
}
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

.input-row {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}

.preset-list {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.result-text {
  margin-top: 12px;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.65);
  padding: 8px 12px;
  background: #f5f5f5;
  border-radius: 6px;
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

.code-block :deep(.kw) { color: #cba6f7; }
.code-block :deep(.fn) { color: #89b4fa; }
.code-block :deep(.str) { color: #a6e3a1; }
.code-block :deep(.cm) { color: #6c7086; font-style: italic; }

code {
  background: #f5f5f5;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 12px;
  color: #d73a49;
}
</style>
