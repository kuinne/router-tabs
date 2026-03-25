<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">关闭守卫演示</h2>
      <a-tag color="orange" style="font-size: 13px;">onBeforeTabClose</a-tag>
    </div>

    <a-alert type="info" show-icon style="margin-bottom: 20px;">
      <template #message>功能说明</template>
      <template #description>
        此页面通过 <code>onBeforeTabClose</code> 注册了关闭守卫。
        当表单有<strong>未保存的修改</strong>时，点击该页签的关闭按钮或「关闭全部」将触发确认弹窗，
        用户可以选择继续关闭或取消。
      </template>
    </a-alert>

    <div class="form-card">
      <div class="form-card-header">
        <span class="form-card-title">📝 编辑文章</span>
        <span v-if="isDirty" class="dirty-indicator">
          <exclamation-circle-outlined style="color: #fa8c16;" /> 有未保存的修改
        </span>
        <span v-else class="saved-indicator">
          <check-circle-outlined style="color: #52c41a;" /> 已保存
        </span>
      </div>

      <a-form :model="form" layout="vertical" style="margin-top: 16px;">
        <a-form-item label="文章标题">
          <a-input v-model:value="form.title" placeholder="请输入文章标题" size="large" />
        </a-form-item>
        <a-form-item label="文章摘要">
          <a-input v-model:value="form.summary" placeholder="请输入文章摘要" />
        </a-form-item>
        <a-form-item label="文章内容">
          <a-textarea
            v-model:value="form.content"
            placeholder="请输入文章内容..."
            :rows="6"
          />
        </a-form-item>
        <a-form-item label="标签">
          <a-input v-model:value="form.tags" placeholder="多个标签用逗号分隔" />
        </a-form-item>
      </a-form>

      <div class="form-footer">
        <a-button @click="resetForm">重置</a-button>
        <a-button type="primary" @click="saveForm" :loading="saving">
          <save-outlined /> 保存
        </a-button>
      </div>
    </div>

    <div class="code-section">
      <div class="code-section-title">核心代码</div>
      <div class="code-block">
        <span class="kw">import</span> { onBeforeTabClose } <span class="kw">from</span> <span class="str">'@/router-tabs/utils'</span>

<span class="cm">// 注册 tab 关闭守卫</span>
<span class="fn">onBeforeTabClose</span>((next, toHere) => {
  <span class="kw">if</span> (!isDirty.value) {
    next()  <span class="cm">// 没有修改，直接关闭</span>
    <span class="kw">return</span>
  }

  Modal.<span class="fn">confirm</span>({
    title: <span class="str">'提示'</span>,
    content: <span class="str">'您有未保存的修改，确定要关闭此标签页吗？'</span>,
    onOk: () => next(),      <span class="cm">// 用户确认 → 执行关闭</span>
    onCancel: () => toHere() <span class="cm">// 用户取消 → 留在当前页</span>
  })
})
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import { Modal, message } from 'ant-design-vue'
import {
  ExclamationCircleOutlined,
  CheckCircleOutlined,
  SaveOutlined
} from '@ant-design/icons-vue'
import { onBeforeTabClose } from '@/router-tabs/utils'

defineOptions({ name: 'GuardDemo' })

const saving = ref(false)
const isDirty = ref(false)

const form = reactive({
  title: '多页签系统使用指南',
  summary: '本文介绍中台多页签系统的各项功能...',
  content: '# 多页签系统\n\n多页签系统允许用户在同一个应用中同时打开多个页面，类似浏览器的标签页功能。',
  tags: '中台, 多页签, Vue'
})

// 保存初始值，用于检测是否有修改
const savedForm = { ...form }

watch(form, () => {
  isDirty.value = JSON.stringify(form) !== JSON.stringify(savedForm)
})

const saveForm = async () => {
  saving.value = true
  await new Promise(resolve => setTimeout(resolve, 800))
  saving.value = false
  Object.assign(savedForm, form)
  isDirty.value = false
  message.success('保存成功！')
}

const resetForm = () => {
  Object.assign(form, savedForm)
  isDirty.value = false
}

// 注册 tab 关闭守卫：有未保存修改时弹出确认框
onBeforeTabClose((next, toHere) => {
  if (!isDirty.value) {
    next()
    return
  }

  Modal.confirm({
    title: '有未保存的修改',
    content: '您对表单进行了修改但尚未保存，确定要关闭此标签页吗？',
    okText: '丢弃修改并关闭',
    cancelText: '继续编辑',
    okType: 'danger',
    onOk: () => next(),
    onCancel: () => toHere()
  })
})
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

.form-card {
  background: #fff;
  border-radius: 10px;
  padding: 20px 24px;
  border: 1px solid #f0f0f0;
  margin-bottom: 20px;
}

.form-card-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.form-card-title {
  font-size: 15px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.85);
  flex: 1;
}

.dirty-indicator,
.saved-indicator {
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.form-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #f5f5f5;
}

.code-section {
  background: #fff;
  border-radius: 10px;
  padding: 20px 24px;
  border: 1px solid #f0f0f0;
}

.code-section-title {
  font-size: 14px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.75);
  margin-bottom: 12px;
}

code {
  background: #f5f5f5;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 12px;
}
</style>
