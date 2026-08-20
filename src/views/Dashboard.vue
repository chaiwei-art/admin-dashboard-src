<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import Chart from 'chart.js/auto'
import { useGoodsStore } from '../store/goods.js'
import { mockOrders, mockTrend, mockCategory } from '../data/mock.js'
import StatCard from '../components/StatCard.vue'

const goodsStore = useGoodsStore()
const trendChart = ref(null)
const pieChart = ref(null)
let trendInstance = null
let pieInstance = null

const statCards = computed(() => [
  { label: '在售商品', value: goodsStore.onCount + ' / ' + goodsStore.products.length, icon: '🛍️', color: '#c98b90', sub: '上架 / 全部' },
  { label: '累计销量', value: goodsStore.totalSales.toLocaleString(), icon: '📈', color: '#67c23a', sub: '件商品已售出' },
  { label: '商品库存', value: goodsStore.totalStock.toLocaleString(), icon: '📦', color: '#e6a23c', sub: '当前可用库存' },
  { label: '订单总数', value: mockOrders.length + ' 笔', icon: '🧾', color: '#f56c6c', sub: '近 7 天' },
])

const recentOrders = computed(() => mockOrders.slice(0, 6))

onMounted(async () => {
  await goodsStore.fetchAll()

  trendInstance = new Chart(trendChart.value, {
    type: 'line',
    data: {
      labels: mockTrend.map((t) => t.label),
      datasets: [{
        label: '销售额（元）',
        data: mockTrend.map((t) => t.value),
        borderColor: '#c98b90',
        backgroundColor: 'rgba(201,139,144,0.12)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: '#c98b90',
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { grid: { color: 'rgba(0,0,0,0.05)' } } },
    },
  })

  pieInstance = new Chart(pieChart.value, {
    type: 'doughnut',
    data: {
      labels: mockCategory.map((c) => c.label),
      datasets: [{
        data: mockCategory.map((c) => c.value),
        backgroundColor: ['#c98b90', '#d4af7a', '#8fb3c9', '#a8c9a8', '#c9a8c9'],
        borderWidth: 0,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true } } },
    },
  })
})

onUnmounted(() => {
  if (trendInstance) trendInstance.destroy()
  if (pieInstance) pieInstance.destroy()
})
</script>

<template>
  <div class="page">
    <div class="page-title">仪表盘</div>
    <div class="page-sub">欢迎回来，以下是店铺近期的经营概览。</div>

    <div class="stats">
      <StatCard v-for="c in statCards" :key="c.label" v-bind="c" />
    </div>

    <div class="charts">
      <div class="card chart-box chart-wide">
        <h3 class="chart-title">近 7 天销售趋势</h3>
        <div class="chart-body"><canvas ref="trendChart"></canvas></div>
      </div>
      <div class="card chart-box">
        <h3 class="chart-title">商品品类占比</h3>
        <div class="chart-body"><canvas ref="pieChart"></canvas></div>
      </div>
    </div>

    <div class="card">
      <h3 class="chart-title">最新订单</h3>
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr><th>订单号</th><th>买家</th><th>件数</th><th>金额</th><th>时间</th></tr>
          </thead>
          <tbody>
            <tr v-for="o in recentOrders" :key="o.id">
              <td>{{ o.id }}</td><td>{{ o.user }}</td><td>{{ o.items }}</td>
              <td>¥{{ o.amount }}</td><td class="muted">{{ o.time }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; margin-bottom: 22px; }
.charts { display: grid; grid-template-columns: 2fr 1fr; gap: 18px; margin-bottom: 22px; }
.chart-box { padding: 20px; }
.chart-title { font-size: 15px; font-weight: 600; margin-bottom: 16px; }
.chart-body { height: 260px; position: relative; }
@media (max-width: 1100px) {
  .stats { grid-template-columns: repeat(2, 1fr); }
  .charts { grid-template-columns: 1fr; }
}
</style>