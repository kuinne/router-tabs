<template>
  <div class="router-tabs">
    <!-- 多页签头部 -->
    <div v-if="multi" class="router-tabs__header">
      <div class="tab-list-container">
        <div ref="tabWrapRef" class="tab-list-wrap">
          <draggable
            ref="dragRef"
            class="tab-list-scroll"
            tag="ul"
            item-key="path"
            :list="tabs"
            @start="dragStart"
            @end="dragEnd"
          >
            <template #item="{ element: tab }">
              <li
                :key="tab.path"
                :class="['tab-item', { active: tab.path === tabActive, 'tab-item--fixed': tab.fixed }]"
                @click="tabChange(tab)"
                @contextmenu.prevent="openContextMenu($event, tab)"
              >
                <pushpin-outlined v-if="tab.fixed" class="tab-item-pin" />
                <span class="tab-item-name">{{ getTabDisplayName(tab) }}</span>
                <close-outlined v-if="!tab.fixed" class="tab-item-close" @click.stop="close(tab.path)" />
              </li>
            </template>
          </draggable>
        </div>

        <button class="tab-scroll-btn" :disabled="prevDisabled" @click="prevScroll" title="向左滚动">
          <left-outlined />
        </button>
        <button class="tab-scroll-btn" :disabled="nextDisabled" @click="nextScroll" title="向右滚动">
          <right-outlined />
        </button>
      </div>

      <div class="tab-action">
        <!-- 页签列表下拉 -->
        <a-dropdown v-model:open="dropdown.visible" :trigger="['click']" :disabled="!tabs.length">
          <button class="tab-action-item" :disabled="!tabs.length" title="页签列表">
            <unordered-list-outlined />
          </button>
          <template #overlay>
            <div class="tab-dropdown">
              <div
                v-for="tab in tabs"
                :key="tab.path"
                class="tab-dropdown-item"
                @click="dropdown.open(tab)"
              >
                <div class="tab-dropdown-item-name">
                  <file-outlined style="color: var(--theme-color); margin-right: 6px;" />
                  {{ getTabDisplayName(tab) }}
                </div>
                <pushpin-outlined v-if="tab.fixed" class="tab-dropdown-item-pin" />
                <close-outlined v-else class="tab-dropdown-item-close" @click.stop="dropdown.close(tab)" />
              </div>
            </div>
          </template>
        </a-dropdown>

        <!-- 关闭全部页签 -->
        <a-popconfirm
          title="确定关闭全部标签页吗？"
          ok-text="确定"
          cancel-text="取消"
          :disabled="tabs.every(t => t.fixed)"
          @confirm="closeAll()"
        >
          <button class="tab-action-item" :disabled="tabs.every(t => t.fixed)" title="关闭全部">
            <close-circle-outlined />
          </button>
        </a-popconfirm>

        <!-- 关闭其他页签 -->
        <button
          class="tab-action-item"
          :disabled="tabs.filter(t => !t.fixed).length <= (isTabFixed(tabActive) ? 0 : 1)"
          title="关闭其他"
          @click="closeOther"
        >
          <minus-circle-outlined />
        </button>

        <!-- 全屏 -->
        <button class="tab-action-item" @click="toggleFullScreen" title="全屏切换 (F11)">
          <fullscreen-exit-outlined v-if="isFullScreen" />
          <fullscreen-outlined v-else />
        </button>
      </div>
    </div>

    <!-- 页签右键菜单 -->
    <template v-if="contextMenu.visible">
      <div class="tab-context-menu-backdrop" @click="hideContextMenu" @contextmenu.prevent="hideContextMenu" />
      <ul class="tab-context-menu" :style="{ left: contextMenu.x + 'px', top: contextMenu.y + 'px' }">
        <li class="tab-context-menu-item" @click="handleContextRefresh">
          <reload-outlined />
          <span>刷新</span>
        </li>
        <li class="tab-context-menu-divider" />
        <li
          class="tab-context-menu-item"
          :class="{ disabled: isContextTabFixed }"
          @click="!isContextTabFixed && handleContextClose()"
        >
          <close-outlined />
          <span>关闭当前</span>
        </li>
        <li
          class="tab-context-menu-item"
          :class="{ disabled: tabs.filter(t => !t.fixed).length <= (contextMenu.tab && !isContextTabFixed ? 1 : 0) }"
          @click="tabs.filter(t => !t.fixed).length > (contextMenu.tab && !isContextTabFixed ? 1 : 0) && handleContextCloseOther()"
        >
          <minus-circle-outlined />
          <span>关闭其他</span>
        </li>
      </ul>
    </template>

    <!-- 内容区域 -->
    <div class="router-tabs__body">
      <div class="router-tab-pane">
        <t-crumb v-if="!notAddTabPath.includes($route.path)" :hidden="!crumb" />

        <div class="router-tab-pane__wrapper">
          <div class="main-container">
            <router-view>
              <template #default="{ Component, route }">
                <keep-alive :max="CACHE_MAX_LENGTH" :exclude="keepAliveExclude">
                  <component :is="Component" :key="tabRefreshKey[route.path] ? `${route.path}-${tabRefreshKey[route.path]}` : route.path" />
                </keep-alive>

                <!-- iframe 页面叠加渲染 -->
                <div
                  v-for="{ path, src } in openedIframeViews"
                  v-show="route.path === path"
                  :key="path"
                  class="iframe-view-container"
                >
                  <t-frame :src="src" />
                </div>
              </template>
            </router-view>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, toRef, KeepAlive } from 'vue'
import { RouterView } from 'vue-router'
import { Dropdown, Popconfirm } from 'ant-design-vue'
import Draggable from 'vuedraggable'
import {
  LeftOutlined,
  RightOutlined,
  CloseOutlined,
  UnorderedListOutlined,
  FileOutlined,
  CloseCircleOutlined,
  MinusCircleOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined,
  ReloadOutlined,
  PushpinOutlined
} from '@ant-design/icons-vue'
import Crumb from './components/Crumb.vue'
import Frame from './Frame.vue'
import tabList from './composables/tab-list'
import fullScreen from './composables/full-screen'
import iframeViewInit from './composables/iframe-view'
import { CACHE_MAX_LENGTH } from './utils'

export default defineComponent({
  name: 'RouterTabs',
  components: {
    RouterView,
    KeepAlive,
    ADropdown: Dropdown,
    APopconfirm: Popconfirm,
    Draggable,
    TCrumb: Crumb,
    TFrame: Frame,
    LeftOutlined,
    RightOutlined,
    CloseOutlined,
    UnorderedListOutlined,
    FileOutlined,
    CloseCircleOutlined,
    MinusCircleOutlined,
    FullscreenOutlined,
    FullscreenExitOutlined,
    ReloadOutlined,
    PushpinOutlined
  },
  props: {
    multi: { type: Boolean, default: true },
    crumb: { type: Boolean, default: true }
  },
  setup(props) {
    const multi = toRef(props, 'multi')

    return {
      ...fullScreen(),
      ...iframeViewInit(),
      ...tabList(multi),
      CACHE_MAX_LENGTH
    }
  }
})
</script>

<style scoped>
.router-tabs {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--content-bg);
}

/* 页签头部 */
.router-tabs__header {
  display: flex;
  height: 32px;
  background: #fff;
  border-bottom: 1px solid #e5e6e9;
  flex-shrink: 0;
}

/* 内容区 */
.router-tabs__body {
  flex: 1;
  height: 0;
  display: flex;
  flex-direction: column;
  padding: 12px 16px 16px;
  overflow: hidden;
}

/* 页签列表区域 */
.tab-list-container {
  flex: 1;
  width: 0;
  display: flex;
  align-items: stretch;
  margin-bottom: -1px;
  overflow: hidden;
}

.tab-list-wrap {
  flex: 1;
  width: 0;
  overflow: hidden;
}

.tab-list-scroll {
  display: inline-flex;
  flex-wrap: nowrap;
  list-style: none;
  margin: 0;
  padding: 0;
  transition: transform 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
}

/* 单个页签 */
.tab-item {
  position: relative;
  display: flex;
  align-items: center;
  height: 32px;
  padding: 0 36px 0 14px;
  border-right: 1px solid #e5e6e9;
  border-bottom: 1px solid #e5e6e9;
  background: #f7f7f8;
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.65);
  transition: color 0.15s, background 0.15s;
}

.tab-item:hover {
  color: var(--theme-color);
}

.tab-item.active {
  color: var(--theme-color);
  background: #fff;
  border-bottom-color: #fff;
  font-weight: 500;
}

.tab-item-name {
  line-height: 1;
}

.tab-item-close {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%) scale(0.85);
  font-size: 11px;
  color: rgba(0, 0, 0, 0.35);
  border-radius: 50%;
  padding: 2px;
  transition: color 0.15s, background 0.15s;
}

.tab-item-close:hover {
  color: rgba(0, 0, 0, 0.65);
  background: rgba(0, 0, 0, 0.08);
}

.tab-item--fixed {
  padding: 0 14px;
}

.tab-item-pin {
  font-size: 11px;
  color: var(--theme-color);
  margin-right: 5px;
  opacity: 0.75;
  transform: rotate(45deg);
}

/* 滚动按钮 */
.tab-scroll-btn {
  width: 28px;
  height: 32px;
  border: none;
  border-left: 1px solid #e5e6e9;
  background: transparent;
  cursor: pointer;
  color: rgba(0, 0, 0, 0.45);
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: color 0.15s;
}

.tab-scroll-btn:hover:not(:disabled) {
  color: var(--theme-color);
}

.tab-scroll-btn:disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.2);
}

/* 操作按钮组 */
.tab-action {
  display: flex;
  align-items: stretch;
  border-left: 1px solid #e5e6e9;
}

.tab-action-item {
  width: 32px;
  height: 32px;
  border: none;
  border-left: 1px solid #e5e6e9;
  background: transparent;
  cursor: pointer;
  color: rgba(0, 0, 0, 0.55);
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.15s, background 0.15s;
}

.tab-action-item:first-child {
  border-left: none;
}

.tab-action-item:hover:not(:disabled) {
  color: var(--theme-color);
  background: rgba(22, 119, 255, 0.06);
}

.tab-action-item:disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.2);
}

/* 下拉菜单 */
.tab-dropdown {
  min-width: 180px;
  max-height: 320px;
  overflow-y: auto;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 6px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12);
  padding: 4px 0;
}

.tab-dropdown-item {
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  cursor: pointer;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.65);
  transition: background 0.15s;
}

.tab-dropdown-item:hover {
  background: #f5f5f5;
}

.tab-dropdown-item-name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-right: 8px;
}

.tab-dropdown-item-close {
  font-size: 11px;
  color: rgba(0, 0, 0, 0.3);
  padding: 2px;
  border-radius: 50%;
  flex-shrink: 0;
}

.tab-dropdown-item-close:hover {
  color: rgba(0, 0, 0, 0.65);
  background: rgba(0, 0, 0, 0.06);
}

.tab-dropdown-item-pin {
  font-size: 11px;
  color: var(--theme-color);
  opacity: 0.6;
  flex-shrink: 0;
  transform: rotate(45deg);
}

/* 内容区 */
.router-tab-pane {
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.router-tab-pane__wrapper {
  flex: 1;
  height: 0;
  overflow: hidden;
}

.main-container {
  height: 100%;
  position: relative;
}

/* iframe 覆盖在 router-view 之上 */
.iframe-view-container {
  position: absolute;
  inset: 0;
  background: #fff;
}

/* 右键菜单 */
.tab-context-menu-backdrop {
  position: fixed;
  inset: 0;
  z-index: 999;
}

.tab-context-menu {
  position: fixed;
  z-index: 1000;
  list-style: none;
  margin: 0;
  padding: 4px 0;
  min-width: 140px;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 6px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12);
}

.tab-context-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.65);
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}

.tab-context-menu-item:hover:not(.disabled) {
  background: #f5f5f5;
  color: rgba(0, 0, 0, 0.88);
}

.tab-context-menu-item.disabled {
  color: rgba(0, 0, 0, 0.25);
  cursor: not-allowed;
}

.tab-context-menu-divider {
  height: 1px;
  background: #f0f0f0;
  margin: 4px 0;
}
</style>
