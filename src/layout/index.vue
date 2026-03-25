<template>
  <div class="layout">
    <layout-header class="layout-header" />

    <div class="layout-body">
      <layout-sidebar class="layout-sider" />

      <div class="layout-content">
        <router-tabs :multi="multiTab" :crumb="showCrumb" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import LayoutHeader from './Header.vue'
import LayoutSidebar from './Sidebar.vue'
import RouterTabs from '@/router-tabs/index.vue'
import { multiTab, showCrumb } from '@/useAppConfig'
</script>

<style scoped>
.layout {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.layout-header {
  flex-shrink: 0;
}

.layout-body {
  flex: 1;
  height: 0;
  display: flex;
  overflow: hidden;
}

.layout-sider {
  flex-shrink: 0;
}

.layout-content {
  flex: 1;
  width: 0;
  overflow: hidden;
}
</style>
