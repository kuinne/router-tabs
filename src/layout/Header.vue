<template>
  <div class="layout-header">
    <div class="header-left">
      <span class="header-title">多页签演示系统</span>
    </div>

    <div class="header-center">
      <div class="feature-tag">
        <span class="feature-tag-dot" />
        刷新页面后标签会自动恢复
      </div>
    </div>

    <div class="header-right">
      <div class="switch-item">
        <span class="switch-label">多页签模式</span>
        <a-switch
          v-model:checked="multiTab"
          checked-children="开"
          un-checked-children="关"
          size="small"
        />
      </div>

      <a-divider type="vertical" style="height: 20px; margin: 0 8px;" />

      <div class="switch-item">
        <span class="switch-label">面包屑</span>
        <a-switch
          v-model:checked="showCrumb"
          checked-children="开"
          un-checked-children="关"
          size="small"
        />
      </div>

      <a-divider type="vertical" style="height: 20px; margin: 0 8px;" />

      <div class="user-info">
        <a-avatar :size="28" style="background: #1677ff; font-size: 12px;">管</a-avatar>
        <span class="user-name">管理员</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { multiTab, showCrumb } from '@/useAppConfig'
</script>

<style scoped>
.layout-header {
  height: 48px;
  background: #fff;
  border-bottom: 1px solid #e8e8e8;
  display: flex;
  align-items: center;
  padding: 0 20px;
  gap: 12px;
  flex-shrink: 0;
  z-index: 100;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-title {
  font-size: 15px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.85);
}

.header-center {
  flex: 1;
  display: flex;
  justify-content: center;
}

.feature-tag {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
  background: #f5f5f5;
  padding: 2px 10px;
  border-radius: 20px;
}

.feature-tag-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #52c41a;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.header-right {
  display: flex;
  align-items: center;
  gap: 4px;
}

.switch-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.switch-label {
  font-size: 13px;
  color: rgba(0, 0, 0, 0.65);
  white-space: nowrap;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: background 0.2s;
}

.user-info:hover {
  background: #f5f5f5;
}

.user-name {
  font-size: 13px;
  color: rgba(0, 0, 0, 0.65);
}
</style>
