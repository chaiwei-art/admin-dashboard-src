<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '../store/user.js'
import { GInput, GButton, message } from 'teng-ui'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const username = ref('admin')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function submit() {
  if (!username.value.trim()) { error.value = '请输入账号'; return }
  if (!password.value) { error.value = '请输入密码'; return }
  loading.value = true
  error.value = ''
  try {
    await userStore.login(username.value.trim(), password.value)
    message.success('欢迎回来，管理员')
    router.push(route.query.redirect || '/dashboard')
  } catch (e) {
    error.value = e.message
    message.error(e.message)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-head">
        <div class="mark">云</div>
        <h1>云商后台管理系统</h1>
        <p>CLOUD MALL ADMIN CONSOLE</p>
      </div>

      <form class="login-form" @submit.prevent="submit">
        <label>账号</label>
        <GInput v-model="username" placeholder="请输入账号" size="large" />
        <label>密码</label>
        <GInput v-model="password" type="password" placeholder="请输入密码" size="large" @enter="submit" />

        <p v-if="error" class="login-error">{{ error }}</p>

        <GButton type="primary" size="large" block :loading="loading" @click="submit">
          {{ loading ? '登录中…' : '登 录' }}
        </GButton>

        <div class="login-tip">
          <div>演示账号：<b>admin</b>　密码：<b>123456</b></div>
          <div class="muted">登录态保存在 localStorage，刷新不丢失</div>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh; display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, #1c1d2a 0%, #2d2f45 100%);
  padding: 20px;
}
.login-card { width: 100%; max-width: 400px; }
.login-head { text-align: center; margin-bottom: 30px; color: #fff; }
.mark {
  width: 60px; height: 60px; border-radius: 18px; margin: 0 auto 16px;
  display: flex; align-items: center; justify-content: center; font-size: 30px; font-weight: 800; color: #1c1d2a;
  background: linear-gradient(135deg, #c98b90, #d4af7a); box-shadow: 0 12px 30px rgba(201,139,144,0.4);
}
.login-head h1 { font-size: 22px; letter-spacing: 1px; }
.login-head p { font-size: 11px; letter-spacing: 3px; color: rgba(255,255,255,0.4); margin-top: 8px; }
.login-form { background: #fff; border-radius: 18px; padding: 30px 28px; box-shadow: 0 30px 80px rgba(0,0,0,0.35); }
.login-form label { display: block; font-size: 13px; font-weight: 600; margin: 4px 0 10px; }
.login-form .g-input { width: 100%; }
.login-form .g-btn { margin-top: 8px; }
.login-error { color: var(--tg-danger); font-size: 13px; margin: 8px 0; }
.login-tip { margin-top: 22px; text-align: center; font-size: 12px; color: var(--tg-text-muted); line-height: 2; }
.login-tip b { color: var(--tg-primary); }
</style>