import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('admin-token') || '')
  const name = ref(localStorage.getItem('admin-name') || '')

  const isLogin = computed(() => !!token.value)

  function login(username, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username === 'admin' && password === '123456') {
          token.value = 'mock-token-' + Date.now()
          name.value = '管理员'
          localStorage.setItem('admin-token', token.value)
          localStorage.setItem('admin-name', name.value)
          resolve()
        } else {
          reject(new Error('账号或密码错误'))
        }
      }, 500)
    })
  }

  function logout() {
    token.value = ''
    name.value = ''
    localStorage.removeItem('admin-token')
    localStorage.removeItem('admin-name')
  }

  return { token, name, isLogin, login, logout }
})