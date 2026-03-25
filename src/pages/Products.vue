<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">商品管理</h2>
      <a-button type="primary">
        <plus-outlined /> 添加商品
      </a-button>
    </div>

    <div class="filter-bar">
      <a-input-search placeholder="搜索商品名称..." style="width: 240px;" />
      <a-select style="width: 130px;" default-value="">
        <a-select-option value="">全部分类</a-select-option>
        <a-select-option value="computer">电脑</a-select-option>
        <a-select-option value="phone">手机</a-select-option>
        <a-select-option value="audio">音频</a-select-option>
      </a-select>
      <a-radio-group default-value="grid" button-style="solid" size="small">
        <a-radio-button value="grid">⊞ 网格</a-radio-button>
        <a-radio-button value="list">☰ 列表</a-radio-button>
      </a-radio-group>
    </div>

    <a-row :gutter="[16, 16]">
      <a-col :xs="24" :sm="12" :md="8" :lg="6" v-for="product in products" :key="product.id">
        <div class="product-card">
          <div class="product-image" :style="{ background: product.bgColor }">
            <span class="product-emoji">{{ product.emoji }}</span>
            <div class="product-badge" v-if="product.isNew">NEW</div>
          </div>
          <div class="product-info">
            <div class="product-name">{{ product.name }}</div>
            <div class="product-sku">SKU: {{ product.sku }}</div>
            <div class="product-footer">
              <span class="product-price">¥{{ product.price.toLocaleString() }}</span>
              <a-tag :color="product.stock > 0 ? 'green' : 'red'" size="small">
                {{ product.stock > 0 ? `库存 ${product.stock}` : '已售罄' }}
              </a-tag>
            </div>
          </div>
          <div class="product-actions">
            <a-button size="small">编辑</a-button>
            <a-button size="small" danger>下架</a-button>
          </div>
        </div>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { PlusOutlined } from '@ant-design/icons-vue'

defineOptions({ name: 'Products' })

const products = [
  { id: 1, name: 'MacBook Pro 16"', sku: 'MBP16-M3MAX-96', price: 29999, stock: 15, emoji: '💻', bgColor: '#e8f4ff', isNew: true },
  { id: 2, name: 'iPhone 15 Pro Max', sku: 'IP15PM-256-TIT', price: 11999, stock: 42, emoji: '📱', bgColor: '#f6ffed', isNew: true },
  { id: 3, name: 'AirPods Pro 2', sku: 'APP2-USB-C', price: 1799, stock: 88, emoji: '🎧', bgColor: '#fff7e6', isNew: false },
  { id: 4, name: 'iPad Pro 13"', sku: 'IPADPRO13-M4-1T', price: 12999, stock: 20, emoji: '📟', bgColor: '#f9f0ff', isNew: true },
  { id: 5, name: 'Apple Watch Ultra 2', sku: 'AWU2-49MM-TIT', price: 6499, stock: 33, emoji: '⌚', bgColor: '#e6fffb', isNew: false },
  { id: 6, name: 'Mac Mini M4', sku: 'MMINI-M4-16-256', price: 4499, stock: 0, emoji: '🖥️', bgColor: '#fafafa', isNew: true },
  { id: 7, name: 'Magic Keyboard', sku: 'MK-TOUCH-ID', price: 979, stock: 120, emoji: '⌨️', bgColor: '#fff2e8', isNew: false },
  { id: 8, name: 'HomePod mini', sku: 'HPM-YELLOW', price: 749, stock: 55, emoji: '🔊', bgColor: '#feffe6', isNew: false }
]
</script>

<style scoped>
.page-container {
  height: 100%;
  overflow-y: auto;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.page-title {
  font-size: 18px;
  font-weight: 700;
  margin: 0;
  color: rgba(0, 0, 0, 0.85);
}

.filter-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
  flex-wrap: wrap;
  align-items: center;
}

.product-card {
  background: #fff;
  border-radius: 10px;
  border: 1px solid #f0f0f0;
  overflow: hidden;
  transition: box-shadow 0.2s, transform 0.2s;
}

.product-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.product-image {
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.product-emoji {
  font-size: 48px;
}

.product-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: #ff4d4f;
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
}

.product-info {
  padding: 12px 14px 8px;
}

.product-name {
  font-size: 14px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.85);
  margin-bottom: 3px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.product-sku {
  font-size: 11px;
  color: rgba(0, 0, 0, 0.35);
  margin-bottom: 8px;
}

.product-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.product-price {
  font-size: 16px;
  font-weight: 700;
  color: #fa8c16;
}

.product-actions {
  display: flex;
  gap: 8px;
  padding: 8px 14px 12px;
}
</style>
