<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">系统设置</h2>
    </div>

    <a-row :gutter="16">
      <a-col :xs="24" :md="12">
        <div class="settings-card">
          <div class="settings-card-title">🎨 界面设置</div>
          <a-form :model="uiSettings" layout="vertical">
            <a-form-item label="主题色">
              <div class="color-options">
                <div
                  v-for="color in themeColors"
                  :key="color.value"
                  class="color-dot"
                  :style="{ background: color.value }"
                  :class="{ active: uiSettings.themeColor === color.value }"
                  @click="uiSettings.themeColor = color.value"
                  :title="color.name"
                />
              </div>
            </a-form-item>
            <a-form-item label="标签最大数量">
              <a-slider v-model:value="uiSettings.maxTabs" :min="5" :max="20" :marks="{ 5: '5', 10: '10', 15: '15', 20: '20' }" />
            </a-form-item>
            <a-form-item label="语言">
              <a-select v-model:value="uiSettings.language" style="width: 200px;">
                <a-select-option value="zh-CN">简体中文</a-select-option>
                <a-select-option value="en-US">English</a-select-option>
                <a-select-option value="zh-TW">繁體中文</a-select-option>
              </a-select>
            </a-form-item>
            <a-form-item label="字体大小">
              <a-radio-group v-model:value="uiSettings.fontSize">
                <a-radio-button value="small">小</a-radio-button>
                <a-radio-button value="medium">中</a-radio-button>
                <a-radio-button value="large">大</a-radio-button>
              </a-radio-group>
            </a-form-item>
          </a-form>
        </div>
      </a-col>

      <a-col :xs="24" :md="12">
        <div class="settings-card">
          <div class="settings-card-title">🔔 通知设置</div>
          <a-form :model="notifySettings" layout="vertical">
            <a-form-item label="系统消息通知">
              <a-switch v-model:checked="notifySettings.system" />
            </a-form-item>
            <a-form-item label="订单更新通知">
              <a-switch v-model:checked="notifySettings.order" />
            </a-form-item>
            <a-form-item label="用户注册通知">
              <a-switch v-model:checked="notifySettings.user" />
            </a-form-item>
            <a-form-item label="通知声音">
              <a-switch v-model:checked="notifySettings.sound" />
            </a-form-item>
            <a-form-item label="桌面推送">
              <a-switch v-model:checked="notifySettings.desktop" />
            </a-form-item>
          </a-form>
        </div>

        <div class="settings-card" style="margin-top: 16px;">
          <div class="settings-card-title">🔐 安全设置</div>
          <a-form layout="vertical">
            <a-form-item label="双因素认证">
              <a-switch :checked="false" />
            </a-form-item>
            <a-form-item label="登录通知">
              <a-switch :checked="true" />
            </a-form-item>
            <a-form-item>
              <a-button type="primary" ghost block>修改密码</a-button>
            </a-form-item>
          </a-form>
        </div>
      </a-col>
    </a-row>

    <div class="settings-footer">
      <a-button @click="handleReset">恢复默认</a-button>
      <a-button type="primary" @click="handleSave" :loading="saving">保存设置</a-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { message } from 'ant-design-vue'

defineOptions({ name: 'Settings' })

const saving = ref(false)

const themeColors = [
  { name: '拂晓蓝', value: '#1677ff' },
  { name: '薄暮红', value: '#f5222d' },
  { name: '极光绿', value: '#52c41a' },
  { name: '日暮橙', value: '#fa8c16' },
  { name: '酱紫', value: '#722ed1' },
  { name: '明青', value: '#13c2c2' }
]

const uiSettings = reactive({
  themeColor: '#1677ff',
  maxTabs: 20,
  language: 'zh-CN',
  fontSize: 'medium'
})

const notifySettings = reactive({
  system: true,
  order: true,
  user: false,
  sound: true,
  desktop: false
})

const handleSave = async () => {
  saving.value = true
  await new Promise(r => setTimeout(r, 600))
  saving.value = false
  message.success('设置已保存')
}

const handleReset = () => {
  uiSettings.themeColor = '#1677ff'
  uiSettings.maxTabs = 20
  uiSettings.language = 'zh-CN'
  uiSettings.fontSize = 'medium'
  notifySettings.system = true
  notifySettings.order = true
  notifySettings.user = false
  notifySettings.sound = true
  notifySettings.desktop = false
  message.info('已恢复默认设置')
}
</script>

<style scoped>
.page-container {
  height: 100%;
  overflow-y: auto;
  max-width: 900px;
}

.page-header {
  margin-bottom: 20px;
}

.page-title {
  font-size: 18px;
  font-weight: 700;
  margin: 0;
  color: rgba(0, 0, 0, 0.85);
}

.settings-card {
  background: #fff;
  border-radius: 10px;
  padding: 20px 24px;
  border: 1px solid #f0f0f0;
}

.settings-card-title {
  font-size: 15px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.85);
  margin-bottom: 18px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f5f5f5;
}

.color-options {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.color-dot {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid transparent;
  transition: transform 0.2s, border-color 0.2s;
}

.color-dot:hover {
  transform: scale(1.2);
}

.color-dot.active {
  border-color: rgba(0, 0, 0, 0.3);
  transform: scale(1.15);
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.1);
}

.settings-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}
</style>
