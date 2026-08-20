import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/login', name: 'login', component: () => import('../views/Login.vue'), meta: { public: true, title: '登录' } },
  {
    path: '/',
    component: () => import('../layout/AdminLayout.vue'),
    children: [
      { path: '', redirect: '/dashboard' },
      { path: 'dashboard', name: 'dashboard', component: () => import('../views/Dashboard.vue'), meta: { title: '仪表盘' } },
      { path: 'goods', name: 'goods', component: () => import('../views/GoodsList.vue'), meta: { title: '商品管理' } },
      { path: 'goods/new', name: 'goods-new', component: () => import('../views/GoodsForm.vue'), meta: { title: '新增商品' } },
      { path: 'goods/:id/edit', name: 'goods-edit', component: () => import('../views/GoodsForm.vue'), meta: { title: '编辑商品' } },
      { path: 'orders', name: 'orders', component: () => import('../views/Orders.vue'), meta: { title: '订单管理' } },
    ],
  },
  { path: '/:pathMatch(.*)*', redirect: '/dashboard' },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

router.beforeEach((to) => {
  document.title = (to.meta.title ? to.meta.title + ' · ' : '') + '云商后台'
  const token = localStorage.getItem('admin-token')
  if (!to.meta.public && !token) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.name === 'login' && token) {
    return { path: '/dashboard' }
  }
})

export default router