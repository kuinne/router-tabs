<template>
  <div class="menu-crumbs" :class="{ hidden }">
    <span class="menu-crumb__home" @click="toHome">首页</span>

    <template v-for="(item, index) in crumbList" :key="item.id">
      <span class="menu-crumb__split">›</span>
      <span
        class="menu-crumb__path"
        :class="{ active: index === crumbList.length - 1 }"
      >
        {{ item.name }}
      </span>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { findMenuPathByLeafPath } from '@/menu-data'
import { titleMap } from '../utils/tab-title-store'

defineProps<{ hidden?: boolean }>()

const route = useRoute()
const router = useRouter()

// 用 computed 代替 watch + ref，titleMap 变化时自动重新计算
const crumbList = computed(() => {
  const list = findMenuPathByLeafPath(route.fullPath)
  const customTitle = titleMap[route.path]
  if (customTitle && list.length > 0) {
    const last = list[list.length - 1]
    return [...list.slice(0, -1), { ...last, name: customTitle }]
  }
  return list
})

const toHome = () => router.push('/')
</script>

<style scoped>
.menu-crumbs {
  margin-bottom: 12px;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px;
}

.menu-crumbs.hidden {
  visibility: hidden;
}

.menu-crumb__home {
  color: rgba(0, 0, 0, 0.45);
  cursor: pointer;
  transition: color 0.2s;
}

.menu-crumb__home:hover {
  color: var(--theme-color);
}

.menu-crumb__split {
  margin: 0 4px;
  color: rgba(0, 0, 0, 0.3);
}

.menu-crumb__path {
  color: rgba(0, 0, 0, 0.45);
}

.menu-crumb__path.active {
  color: var(--theme-color);
  font-weight: 500;
}
</style>
