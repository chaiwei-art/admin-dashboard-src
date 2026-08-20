import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { mockProducts, mockApi } from '../data/mock.js'

export const useGoodsStore = defineStore('goods', () => {
  const products = ref([])
  const loading = ref(false)

  const totalSales = computed(() => products.value.reduce((s, p) => s + p.sales, 0))
  const totalStock = computed(() => products.value.reduce((s, p) => s + p.stock, 0))
  const onCount = computed(() => products.value.filter((p) => p.status === 'on').length)

  async function fetchAll() {
    loading.value = true
    products.value = await mockApi(mockProducts, 500)
    loading.value = false
  }

  function create(data) {
    const maxId = products.value.reduce((m, p) => Math.max(m, p.id), 0)
    products.value.unshift({ id: maxId + 1, sales: 0, status: 'on', createAt: new Date().toISOString().slice(0, 10), ...data })
  }

  function update(id, data) {
    const idx = products.value.findIndex((p) => p.id === id)
    if (idx > -1) products.value[idx] = { ...products.value[idx], ...data }
  }

  function remove(id) {
    products.value = products.value.filter((p) => p.id !== id)
  }

  function toggle(id) {
    const p = products.value.find((x) => x.id === id)
    if (p) p.status = p.status === 'on' ? 'off' : 'on'
  }

  return { products, loading, totalSales, totalStock, onCount, fetchAll, create, update, remove, toggle }
})