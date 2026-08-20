<script setup>
import { ref, computed } from 'vue'
import { mockOrders, ORDER_STATUS } from '../data/mock.js'
import { GTag, GButton, message } from 'teng-ui'

const keyword = ref('')
const statusFilter = ref('all')
const page = ref(1)
const pageSize = 8

const filtered = computed(() => {
  let list = mockOrders
  const kw = keyword.value.trim().toLowerCase()
  if (kw) list = list.filter((o) => o.id.toLowerCase().includes(kw) || o.user.toLowerCase().includes(kw))
  if (statusFilter.value !== 'all') list = list.filter((o) => o.status === statusFilter.value)
  return list
})

const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize)))
const paged = computed(() => {
  const start = (page.value - 1) * pageSize
  return filtered.value.slice(start, start + pageSize)
})

const stat = computed(() => ({
  pending: mockOrders.filter((o) => o.status === 'pending').length,
  paid: mockOrders.filter((o) => o.status === 'paid').length,
  shipped: mockOrders.filter((o) => o.status === 'shipped').length,
  done: mockOrders.filter((o) => o.status === 'done').length,
}))

function ship(o) {
  if (o.status === 'paid') { o.status = 'shipped'; message.success(`订单 ${o.id} 已发货`) }
  else if (o.status === 'pending') { o.status = 'paid'; message.success(`订单 ${o.id} 已确认收款`) }
}

function statusInfo(status) {
  return ORDER_STATUS[status] || { text: status, tag: 'info' }
}

function doSearch() { page.value = 1 }
</script>

<template>
  <div class="page">
    <div class="page-title">订单管理</div>
    <div class="page-sub">共 {{ mockOrders.length }} 笔订单 · 待付款 {{ stat.pending }} · 待发货 {{ stat.paid }} · 运输中 {{ stat.shipped }} · 已完成 {{ stat.done }}</div>

    <div class="toolbar">
      <GInput v-model="keyword" placeholder="搜索订单号 / 买家" clearable style="width: 260px" @enter="doSearch" />
      <select v-model="statusFilter" class="filter-select" @change="doSearch">
        <option value="all">全部状态</option>
        <option value="pending">待付款</option>
        <option value="paid">已付款</option>
        <option value="shipped">已发货</option>
        <option value="done">已完成</option>
      </select>
      <GButton @click="doSearch">搜索</GButton>
    </div>

    <div class="card">
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr><th>订单号</th><th>买家</th><th>件数</th><th>金额</th><th>下单时间</th><th>状态</th><th>操作</th></tr>
          </thead>
          <tbody>
            <tr v-for="o in paged" :key="o.id">
              <td class="muted">{{ o.id }}</td>
              <td><b>{{ o.user }}</b></td>
              <td>{{ o.items }}</td>
              <td>¥{{ o.amount }}</td>
              <td class="muted">{{ o.time }}</td>
              <td><GTag :type="statusInfo(o.status).tag" size="small">{{ statusInfo(o.status).text }}</GTag></td>
              <td>
                <div class="ops">
                  <a v-if="o.status === 'pending' || o.status === 'paid'" class="op" @click="ship(o)">{{ o.status === 'pending' ? '确认收款' : '发货' }}</a>
                  <span v-else class="muted">—</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="!paged.length" class="empty">没有符合条件的订单</div>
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
.ops { display: flex; gap: 12px; }
.op { color: var(--tg-primary); cursor: pointer; font-size: 13px; white-space: nowrap; }
.op:hover { text-decoration: underline; }
</style>