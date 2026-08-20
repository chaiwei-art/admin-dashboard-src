<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useGoodsStore } from '../store/goods.js'
import { GButton, GInput, GTag, message } from 'teng-ui'

const route = useRoute()
const router = useRouter()
const store = useGoodsStore()

const isEdit = computed(() => route.params.id !== undefined)
const categories = ['周边', '应援', '文具', '服饰', '家居']

const form = ref({
  name: '',
  sku: '',
  price: '',
  stock: '',
  category: '周边',
  status: 'on',
})

const errors = ref({})
const submitting = ref(false)

function validate() {
  const e = {}
  if (!form.value.name.trim()) e.name = '请输入商品名称'
  else if (form.value.name.trim().length < 2) e.name = '商品名称至少 2 个字'
  if (!form.value.sku.trim()) e.sku = '请输入 SKU 编码'
  const price = Number(form.value.price)
  if (form.value.price === '' || isNaN(price) || price < 0) e.price = '价格必须是非负数字'
  const stock = Number(form.value.stock)
  if (form.value.stock === '' || isNaN(stock) || stock < 0 || !Number.isInteger(stock)) e.stock = '库存必须是非负整数'
  errors.value = e
  return Object.keys(e).length === 0
}

function fieldError(key) {
  return errors.value[key] || ''
}

function submit() {
  if (!validate()) { message.error('请检查表单中的错误项'); return }
  submitting.value = true
  const data = {
    name: form.value.name.trim(),
    sku: form.value.sku.trim().toUpperCase(),
    price: Number(form.value.price),
    stock: Number(form.value.stock),
    category: form.value.category,
    status: form.value.status,
  }
  setTimeout(() => {
    if (isEdit.value) {
      store.update(Number(route.params.id), data)
      message.success('商品已更新')
    } else {
      store.create(data)
      message.success('商品已创建')
    }
    submitting.value = false
    router.push('/goods')
  }, 400)
}

onMounted(() => {
  if (isEdit.value) {
    const p = store.products.find((x) => x.id === Number(route.params.id))
    if (p) {
      form.value = { name: p.name, sku: p.sku, price: String(p.price), stock: String(p.stock), category: p.category, status: p.status }
    } else {
      message.error('商品不存在')
      router.push('/goods')
    }
  } else {
    store.fetchAll()
  }
})
</script>

<template>
  <div class="page">
    <div class="page-title">{{ isEdit ? '编辑商品' : '新增商品' }}</div>
    <div class="page-sub">{{ isEdit ? '修改商品信息，保存后立即生效。' : '填写商品信息，创建后上架即可售出。' }}</div>

    <div class="card form-card">
      <div class="form-grid">
        <div class="form-item">
          <label>商品名称 *</label>
          <GInput v-model="form.name" placeholder="如：腾光会限定手机壳" maxlength="40" />
          <span v-if="fieldError('name')" class="err">{{ fieldError('name') }}</span>
        </div>

        <div class="form-item">
          <label>SKU 编码 *</label>
          <GInput v-model="form.sku" placeholder="如：TG-P01" maxlength="16" />
          <span v-if="fieldError('sku')" class="err">{{ fieldError('sku') }}</span>
        </div>

        <div class="form-item">
          <label>销售价格（元）*</label>
          <GInput v-model="form.price" placeholder="如：39" />
          <span v-if="fieldError('price')" class="err">{{ fieldError('price') }}</span>
        </div>

        <div class="form-item">
          <label>库存数量 *</label>
          <GInput v-model="form.stock" placeholder="如：100" />
          <span v-if="fieldError('stock')" class="err">{{ fieldError('stock') }}</span>
        </div>

        <div class="form-item">
          <label>商品分类</label>
          <select v-model="form.category" class="select">
            <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
          </select>
        </div>

        <div class="form-item">
          <label>上架状态</label>
          <select v-model="form.status" class="select">
            <option value="on">在售</option>
            <option value="off">暂不售卖</option>
          </select>
        </div>
      </div>

      <div class="form-actions">
        <GButton type="primary" :loading="submitting" @click="submit">{{ isEdit ? '保存修改' : '创建商品' }}</GButton>
        <GButton @click="router.push('/goods')">返回列表</GButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.form-card { max-width: 760px; }
.select {
  height: 40px; padding: 0 12px; border: 1px solid var(--tg-border); border-radius: 8px;
  font-family: inherit; font-size: 14px; color: var(--tg-text); background: #fff; outline: none;
}
.select:focus { border-color: var(--tg-primary); }
.err { font-size: 12px; color: var(--tg-danger); }
.form-actions { display: flex; gap: 14px; margin-top: 28px; }
</style>