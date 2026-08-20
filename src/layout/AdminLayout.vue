<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../store/user.js'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const menus = [
  { name: '仪表盘', path: '/dashboard', icon: '📊' },
  { name: '商品管理', path: '/goods', icon: '🛍️' },
  { name: '订单管理', path: '/orders', icon: '🧾' },
]

const activePath = computed(() => route.path)

function go(path) {
  router.push(path)
}

function logout() {
  userStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="admin">
    <aside class="sidebar">
      <div class="logo">
        <span class="logo-mark">云</span>
        <div class="logo-text">
          <b>云商后台</b>
          <small>CLOUD MALL · ADMIN</small>
        </div>
      </div>
      <nav class="menu">
        <a
          v-for="m in menus"
          :key="m.path"
          class="menu-item"
          :class="{ active: activePath.startsWith(m.path) }"
          @click="go(m.path)"
        >
          <span class="mi-icon">{{ m.icon }}</span>{{ m.name }}
        </a>
      </nav>
      <div class="sidebar-foot">v0.1.0 · 作品集项目</div>
    </aside>

    <div class="main">
      <header class="header">
        <div class="crumb">云商后台 / {{ route.meta.title || '' }}</div>
        <div class="header-right">
          <span class="avatar">👤</span>
          <span class="user-name">{{ userStore.name || '未登录' }}</span>
          <button class="logout-btn" @click="logout">退出</button>
        </div>
      </header>
      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.admin { display: flex; min-height: 100vh; }
.sidebar {
  width: var(--sidebar-w); background: var(--sidebar-bg); color: #fff;
  display: flex; flex-direction: column; position: sticky; top: 0; height: 100vh; flex-shrink: 0;
}
.logo { display: flex; align-items: center; gap: 12px; padding: 20px 22px; border-bottom: 1px solid rgba(255,255,255,0.08); }
.logo-mark {
  width: 38px; height: 38px; border-radius: 10px; display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, #c98b90, #d4af7a); color: #1c1d2a; font-weight: 800; font-size: 18px;
}
.logo-text b { display: block; font-size: 16px; letter-spacing: 1px; }
.logo-text small { font-size: 10px; color: rgba(255,255,255,0.4); letter-spacing: 2px; }
.menu { flex: 1; padding: 16px 12px; display: flex; flex-direction: column; gap: 4px; }
.menu-item {
  display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 10px;
  color: rgba(255,255,255,0.65); cursor: pointer; font-size: 14px; transition: all 0.2s;
}
.menu-item:hover { background: rgba(255,255,255,0.06); color: #fff; }
.menu-item.active { background: linear-gradient(135deg, rgba(201,139,144,0.35), rgba(212,175,122,0.2)); color: #fff; }
.mi-icon { width: 20px; text-align: center; }
.sidebar-foot { padding: 16px 22px; font-size: 11px; color: rgba(255,255,255,0.3); border-top: 1px solid rgba(255,255,255,0.08); }

.main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.header {
  height: var(--header-h); background: #fff; border-bottom: 1px solid var(--tg-border);
  display: flex; align-items: center; justify-content: space-between; padding: 0 26px; position: sticky; top: 0; z-index: 10;
}
.crumb { font-size: 13px; color: var(--tg-text-muted); }
.header-right { display: flex; align-items: center; gap: 12px; }
.avatar { font-size: 20px; }
.user-name { font-size: 14px; font-weight: 600; }
.logout-btn {
  border: 1px solid var(--tg-border); background: #fff; color: var(--tg-text);
  padding: 6px 16px; border-radius: 8px; cursor: pointer; font-size: 13px; transition: all 0.2s;
}
.logout-btn:hover { border-color: var(--tg-danger); color: var(--tg-danger); }
.content { padding: 26px; }

@media (max-width: 900px) {
  .sidebar { position: fixed; z-index: 20; transform: translateX(-100%); transition: transform 0.3s; }
  .admin.open .sidebar { transform: none; }
  .main { margin-left: 0; }
}
</style>