<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGoodsStore } from '../store/goods.js'
import { GButton, GInput, GTag, message } from 'teng-ui'

const router = useRouter()
const store = useGoodsStore()

const keyword = ref('')
const statusFilter = ref('all')
const page = ref(1)
const pageSize = 8

const filtered = computed(() => {
  let list = store.products
  const kw = keyword.value.trim().toLowerCase()
  if (kw) list = list.filter((p) => p.name.toLowerCase().includes(kw) || p.sku.toLowerCase().includes(kw))
  if (statusFilter.value !== 'all') list = list.filter((p) => p.status === statusFilter.value)
  return list
})

const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize)))
const paged = computed(() => {
  const start = (page.value - 1) * pageSize
  return filtered.value.slice(start, start + pageSize)
})

function doSearch() { page.value = 1 }
function reset() {
  keyword.value = ''
  statusFilter.value = 'all'
  page.value = 1
}

function edit(id) { router.push(`/goods/${id}/edit`) }
function create() { router.push('/goods/new') }

function toggleStatus(p) {
  store.toggle(p.id)
  message.success(p.status === 'on' ? `「${p.name}」已上架` : `「${p.name}」已下架`)
}

function del(p) {
  if (!confirm(`确定删除商品「${p.name}」吗？`)) return
  store.remove(p.id)
  message.warning(`已删除「${p.name}」`)
}

onMounted(() => { store.fetchAll() })
</script>

<template>
  <div class="page">
    <div class="page-title">商品管理</div>
    <div class="page-sub">共 {{ store.products.length }} 件商品，支持搜索、上下架与增删改。</div>

    <div class="toolbar">
      <GInput v-model="keyword" placeholder="搜索商品名称 / SKU" clearable style="width: 260px" @enter="doSearch" />
      <select v-model="statusFilter" class="filter-select" @change="doSearch">
        <option value="all">全部状态</option>
        <option value="on">在售</option>
        <option value="off">已下架</option>
      </select>
      <GButton @click="doSearch">搜索</GButton>
      <GButton @click="reset">重置</GButton>
      <div class="spacer"></div>
      <GButton type="primary" @click="create">＋ 新增商品</GButton>
    </div>

    <div class="card">
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>ID</th><th>商品名称</th><th>SKU</th><th>分类</th>
              <th>价格</th><th>库存</th><th>销量</th><th>状态</th><th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in paged" :key="p.id">
              <td class="muted">#{{ p.id }}</td>
              <td><b>{{ p.name }}</b></td>
              <td class="muted">{{ p.sku }}</td>
              <td><GTag size="small">{{ p.category }}</GTag></td>
              <td>¥{{ p.price }}</td>
              <td :class="{ 'danger-text': p.stock === 0 }">{{ p.stock }}</td>
              <td>{{ p.sales }}</td>
              <td>
                <GTag :type="p.status === 'on' ? 'success' : 'info'" size="small">
                  {{ p.status === 'on' ? '在售' : '已下架' }}
                </GTag>
              </td>
              <td>
                <div class="ops">
                  <a class="op" @click="toggleStatus(p)">{{ p.status === 'on' ? '下架' : '上架' }}</a>
                  <a class="op" @click="edit(p.id)">编辑</a>
                  <a class="op danger-text" @click="del(p)">删除</a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="!paged.length" class="empty">没有符合条件的商品</div>
      </div>

      <div class="pager">
        <span>第 {{ page }} / {{ totalPages }} 页 · 共 {{ filtered.length }} 条</span>
        <button class="btn-nav" :disabled="page <= 1" @click="page--">上一页</button>
        <button class="btn-nav" :disabled="page >= totalPages" @click="page++">下一页</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.filter-select {
  height: 40px; padding: 0 12px; border: 1px solid var(--tg-border); border-radius: 8px;
  font-family: inherit; font-size: 14px; color: var(--tg-text); background: #fff; outline: none;
}
.filter-select:focus { border-color: var(--tg-primary); }
.danger-text { color: var(--tg-danger); font-weight: 600; }
.ops { display: flex; gap: 12px; }
.op { color: var(--tg-primary); cursor: pointer; font-size: 13px; white-space: nowrap; }
.op:hover { text-decoration: underline; }
</style>