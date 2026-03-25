<template>
  <div class="router-tabs">
    <div
      v-if="multi"
      class="router-tabs__header"
    >
      <div class="tab-list-container">
        <div
          ref="tabWrapRef"
          class="tab-list-wrap"
        >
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
                :class="{
                  'tab-item': true,
                  'active': tab.path === tabActive
                }"
                @click="tabChange(tab)"
              >
                <span class="tab-item-name">
                  {{ tab.name }}
                </span>

                <CloseOutlined
                  class="tab-item-close"
                  @click.stop="close(tab.path)"
                />
              </li>
            </template>
          </draggable>
        </div>

        <button
          class="tab-prev"
          :disabled="prevDisabled"
          @click="prevScroll"
        >
          <LeftOutlined />
        </button>
        <button
          class="tab-prev"
          :disabled="nextDisabled"
          @click="nextScroll"
        >
          <RightOutlined />
        </button>
      </div>

      <div class="tab-action">
        <!-- tab 下拉列表 -->
        <a-dropdown
          v-model:visible="dropdown.visible"
          :trigger="['click']"
          :disabled="!tabs.length"
        >
          <button
            class="tab-action-item"
            :disabled="!tabs.length"
          >
            <t-icon type="yeqian" />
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
                  <t-icon type="wenjian" />

                  {{ tab.name }}
                </div>

                <t-icon
                  type="guanbicuowuquxiao"
                  @click.stop="dropdown.close(tab)"
                />
              </div>
            </div>
          </template>
        </a-dropdown>

        <!-- 关闭全部页签 -->
        <button
          class="tab-action-item"
          :disabled="!tabs.length"
          @click="closeAll"
        >
          <t-icon type="guanbicuowuquxiao" />
        </button>

        <!-- 全屏 -->
        <button
          class="tab-action-item"
          @click="toggleFullScreen"
        >
          <t-icon :type="isFullScreen ? 'fullscreen-exit' : 'fullscreen'" />
        </button>
      </div>
    </div>

    <div class="router-tabs__body">
      <div class="router-tab-pane">
        <t-crumb
          v-if="!notAddTabPath.includes($route.path)"
          :hidden="!crumb"
        />

        <div class="router-tab-pane__wrapper">
          <div
            v-show="showMainRouterView"
            class="main-container"
          >
            <router-view>
              <template #default="{ Component, route }">
                <keep-alive
                  :max="CACHE_MAX_LENGTH"
                  :exclude="keepAliveExclude"
                >
                  <component :is="Component" />
                </keep-alive>

                <!-- iframe页 -->
                <div
                  v-for="{ path, src } in openedIframeViews"
                  v-show="route.path === path"
                  :key="path"
                  class="iframe-view-container"
                >
                  <Iframe :src="src" />
                </div>
              </template>
            </router-view>
          </div>

          <!--仅主应用需要添加 用于子应用缓存-->
          <template v-if="IS_MAIN_APP">
            <div
              v-for="app in subApps"
              v-show="activeSubAppKey === app.activeRule"
              :id="app.container"
              :key="app.entryKey"
              class="micro-container"
            />
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
  import { defineComponent, toRef, KeepAlive } from 'vue'
  import { RouterView } from 'vue-router'
  import { Dropdown } from 'ant-design-vue'
  import Draggable from 'vuedraggable'
  import { LeftOutlined, RightOutlined, CloseOutlined } from '@ant-design/icons-vue'
  import Crumb from './components/crumb.vue'
  import Icon from '../../../../components/icon'
  import { IS_MAIN_APP } from '../../../../utils/sub-app'
  import tabList from './composables/tab-list'
  import fullScreen from './composables/full-screen'
  import microApp from './composables/micro-app'
  import iframeViewInit from './composables/iframe-view'
  import { CACHE_MAX_LENGTH } from './utils'
  import Iframe from '../../../../pages/Frame.vue'

  export default defineComponent({
    name: 'router-tabs',
    components: {
      RouterView,
      KeepAlive,

      ADropdown: Dropdown,
      TIcon: Icon,
      TCrumb: Crumb,
      Draggable,

      // icon
      LeftOutlined,
      RightOutlined,
      CloseOutlined,

      Iframe
    },
    props: {
      multi: { type: Boolean, default: false },
      crumb: { type: Boolean, default: true }
    },
    setup(props) {
      const multi = toRef(props, 'multi')

      return {
        ...fullScreen(),
        ...microApp(),
        ...iframeViewInit(),
        ...tabList(multi),

        IS_MAIN_APP,
        CACHE_MAX_LENGTH
      }
    }
  })
</script>

<style lang="less">
  // 全屏隐藏头部和菜单栏
  body.is-full-screen {
    .t-header,
    .menu-top {
      display: none;
    }
  }
</style>
<style lang="less" scoped>
  @router-tabs-size: 28px;

  .router-tabs {
    display: flex;
    flex-direction: column;
    height: 100%;

    // tab 头部区域
    &__header {
      display: flex;
      height: @router-tabs-size;
      border-bottom: 1px solid @border-color-base;
    }

    // tab 内容区域
    &__body {
      flex: 1;
      height: 0;
      position: relative;
      padding: 10px 20px 20px;
      display: flex;
      flex-direction: column;
      overflow-y: hidden;
    }
  }

  /* 页签列表 */
  .tab-list-container {
    flex: 1;
    width: 0;
    display: flex;
    margin-bottom: -1px;
  }

  .tab-list-wrap {
    flex: 1;
    width: 0;
    overflow: hidden;
  }

  .tab-list-scroll {
    display: inline-flex;
    flex-wrap: nowrap;
    margin-bottom: 0;
    padding-left: 0;
    list-style: none;
    transition: transform 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);
  }

  .tab-item {
    position: relative;
    height: @router-tabs-size;
    line-height: @router-tabs-size - 2px;
    padding-left: 16px;
    padding-right: 50px;
    border-right: 1px solid @border-color-base;
    border-bottom: 1px solid @border-color-base;
    background: #f7f7f8;
    cursor: pointer;

    &:hover {
      color: #7d9bd4;
    }

    &.active {
      color: var(--theme-color);
      background: #fff;
      border-color: #e5e6e9;
      border-bottom-color: #fff;
    }

    &-name {
      white-space: nowrap;
    }

    &-close {
      position: absolute;
      top: -2px;
      right: 0;
      width: 32px;
      height: 32px;
      padding: 8px;
      transform: scale(0.5);
      font-size: 16px;
      background: #e5e6e9;
      border-radius: @border-radius-base;
      color: rgba(0, 0, 0, 0.85);
    }
  }

  /* 页签栏 按钮 */
  .tab-action-item {
    width: @router-tabs-size;
    height: @router-tabs-size;
    border: none;
    border-left: 1px solid @border-color-base;
    background-color: transparent;
    cursor: pointer;

    &[disabled] {
      cursor: not-allowed;
    }
  }

  .tab-prev,
  .tab-next {
    .tab-action-item;

    &[disabled] {
      box-shadow: inset 0 5px 20px 0 #f5f5f5;
    }

    .anticon {
      transform: scale(0.83333333);
    }
  }

  .tab-prev {
    // 当可滚动时，遮挡 最后一个 tab 的右边框
    position: relative;
    margin-left: -1px;
  }

  .tab-action .tab-action-item {
    &[disabled] {
      color: fade(#000, 25%);
    }
  }

  // tab dropdown 列表
  .tab-dropdown {
    .global-box;

    width: 174px;
    max-height: 320px;
    overflow: auto;
    padding: 10px 0;

    &-item {
      height: 30px;
      display: flex;
      align-items: center;
      padding: 0 10px;
      cursor: pointer;

      &:hover {
        background: #f0f1f3;
      }

      &-name {
        flex: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;

        .anticon {
          color: var(--theme-color);
          margin-right: 5px;
        }
      }
    }
  }

  // 内容区域
  .router-tab-pane {
    flex: 1;
    height: 0;
    display: flex;
    flex-direction: column;

    &__wrapper {
      flex: 1;
      height: 0;
      overflow-y: auto;
    }

    .main-container,
    .micro-container {
      height: 100%;
    }

    .iframe-view-container {
      height: 100%;
      width: 100%;
    }
  }
</style>
