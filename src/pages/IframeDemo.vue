<template>
  <div class="iframe-placeholder">
    <div class="placeholder-content">
      <div class="placeholder-icon">🌐</div>
      <div class="placeholder-text">iframe 内容加载中...</div>
      <div class="placeholder-desc">外部页面将覆盖显示在此区域</div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'IframeDemo' })
</script>

<style scoped>
.iframe-placeholder {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fafafa;
}

.placeholder-content {
  text-align: center;
  color: rgba(0, 0, 0, 0.25);
}

.placeholder-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.placeholder-text {
  font-size: 16px;
  margin-bottom: 6px;
}

.placeholder-desc {
  font-size: 13px;
}
</style>
