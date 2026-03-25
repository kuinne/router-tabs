<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">程序化关闭演示</h2>
      <a-tag color="purple" style="font-size: 13px;">closeTab API</a-tag>
    </div>

    <a-alert type="info" show-icon style="margin-bottom: 20px;">
      <template #message>功能说明</template>
      <template #description>
        <code>closeTab(path?)</code> 是暴露给业务页面使用的程序化关闭 API。
        可以在任意组件中调用，关闭当前页签或指定路径的页签，
        同样会触发目标页签注册的 <code>onBeforeTabClose</code> 守卫。
      </template>
    </a-alert>

    <!-- 关闭当前页签 -->
    <div class="demo-section">
      <div class="demo-section-title">关闭当前页签</div>
      <div class="demo-section-desc">调用 <code>closeTab()</code>（不传参数），关闭当前激活的页签</div>
      <a-button type="primary" danger @click="handleCloseCurrentTab" :loading="loading1">
        <close-outlined /> 关闭当前标签页
      </a-button>
      <div class="result-text" v-if="result1">{{ result1 }}</div>
    </div>

    <!-- 关闭指定路径 -->
    <div class="demo-section">
      <div class="demo-section-title">关闭指定路径的页签</div>
      <div class="demo-section-desc">调用 <code>closeTab(path)</code>，传入路由 path 关闭指定页签</div>
      <div class="input-row">
        <a-select v-model:value="targetPath" style="width: 220px;" placeholder="选择要关闭的页签">
          <a-select-option value="/dashboard">仪表板 (/dashboard)</a-select-option>
          <a-select-option value="/user/list">用户列表 (/user/list)</a-select-option>
          <a-select-option value="/order/list">订单列表 (/order/list)</a-select-option>
          <a-select-option value="/products">商品管理 (/products)</a-select-option>
          <a-select-option value="/settings">系统设置 (/settings)</a-select-option>
        </a-select>
        <a-button @click="handleCloseTargetTab" :loading="loading2" :disabled="!targetPath">
          <close-circle-outlined /> 关闭指定页签
        </a-button>
      </div>
      <div class="result-text" v-if="result2">{{ result2 }}</div>
    </div>

    <!-- 关闭全部 -->
    <div class="demo-section">
      <div class="demo-section-title">通过 EventBus 关闭全部</div>
      <div class="demo-section-desc">触发 <code>CLOSE_ALL_TAB</code> 事件，等效于点击工具栏的「关闭全部」按钮</div>
      <a-popconfirm
        title="确定关闭全部标签页吗？"
        ok-text="确定"
        cancel-text="取消"
        @confirm="handleCloseAll"
      >
        <a-button danger>
          <delete-outlined /> 关闭全部标签页
        </a-button>
      </a-popconfirm>
    </div>

    <!-- API 文档 -->
    <div class="demo-section">
      <div class="demo-section-title">完整 API 参考</div>
      <div class="code-block"><span class="kw">import</span> { closeTab } <span class="kw">from</span> <span class="str">'@/router-tabs/utils'</span>
<span class="kw">import</span> emitter <span class="kw">from</span> <span class="str">'@/event-bus'</span>
<span class="kw">import</span> { CLOSE_ALL_TAB } <span class="kw">from</span> <span class="str">'@/router-tabs/utils/config'</span>

<span class="cm">// 1. 关闭当前激活的页签</span>
<span class="kw">const</span> status = <span class="kw">await</span> <span class="fn">closeTab</span>()
<span class="cm">// status: 0 = 关闭成功, 1 = 页签不存在</span>

<span class="cm">// 2. 关闭指定路径的页签</span>
<span class="kw">const</span> status = <span class="kw">await</span> <span class="fn">closeTab</span>(<span class="str">'/dashboard'</span>)

<span class="cm">// 3. 触发关闭全部（通过 EventBus）</span>
emitter.<span class="fn">emit</span>(CLOSE_ALL_TAB, Symbol())</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { message } from 'ant-design-vue'
import { CloseOutlined, CloseCircleOutlined, DeleteOutlined } from '@ant-design/icons-vue'
import { closeTab } from '@/router-tabs/utils'
import emitter from '@/event-bus'
import { CLOSE_ALL_TAB } from '@/router-tabs/utils/config'

defineOptions({ name: 'CloseDemo' })

const loading1 = ref(false)
const loading2 = ref(false)
const result1 = ref('')
const result2 = ref('')
const targetPath = ref('/dashboard')

const handleCloseCurrentTab = async () => {
  loading1.value = true
  result1.value = ''
  try {
    const status = await closeTab()
    if (status === 0) {
      result1.value = '✅ 成功关闭当前页签'
    } else {
      result1.value = '⚠️ 当前页签不存在（可能已在首页）'
    }
  } catch (e: any) {
    result1.value = `❌ 错误：${e.message}`
  } finally {
    loading1.value = false
  }
}

const handleCloseTargetTab = async () => {
  if (!targetPath.value) return
  loading2.value = true
  result2.value = ''
  try {
    const status = await closeTab(targetPath.value)
    if (status === 0) {
      result2.value = `✅ 成功关闭页签：${targetPath.value}`
      message.success(`已关闭 ${targetPath.value}`)
    } else {
      result2.value = `⚠️ 页签 ${targetPath.value} 不存在（可能未打开）`
      message.warning('该页签尚未打开')
    }
  } catch (e: any) {
    result2.value = `❌ 错误：${e.message}`
  } finally {
    loading2.value = false
  }
}

const handleCloseAll = () => {
  emitter.emit(CLOSE_ALL_TAB, Symbol())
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

.result-text {
  margin-top: 12px;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.65);
  padding: 8px 12px;
  background: #f5f5f5;
  border-radius: 6px;
}

code {
  background: #f5f5f5;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 12px;
  color: #d73a49;
}
</style>
