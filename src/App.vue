<script setup>
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import hello from 'canvas-confetti'
hello()

const title = import.meta.env.VITE_APP_TITLE

const authStore = useAuthStore()
const router = useRouter()
function logout() {
  authStore.clearAuth()
  alert('已登出')
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="container">
    <header class="border-bottom lh-1 py-3">
      <div class="row flex-nowrap justify-content-between align-items-center">
        <div class="col-3 pt-1"><img src="/favicon.ico" alt="Logo" /></div>
        <div class="col-6 text-center">
          <h1 class="fw-bold">
            {{ title }}
          </h1>
        </div>
        <div class="col-3 d-flex justify-content-end align-items-center">
          <!-- <a class="me-2" href="#">XXX</a> -->
          <template v-if="!authStore.isLoggedIn">
            <RouterLink :to="{ name: 'regist' }" class="me-2">
              會員註冊
            </RouterLink>
            <RouterLink :to="{ name: 'login' }" class="me-2">
              登入
            </RouterLink>
          </template>
          <template v-else>
            <a href="#" @click="logout">登出</a>
            {{ authStore.name }} 你好
          </template>
        </div>
      </div>
    </header>
    <div class="nav-scroller py-1 mb-3 border-bottom">
      <nav class="nav nav-underline">
        <!-- <RouterLink to="/home"
      class="nav-item nav-link link-body-emphasis" >
        首頁
      </RouterLink> -->
        <RouterLink :to="{ name: 'home' }" class="nav-item nav-link link-body-emphasis">
          首頁
        </RouterLink>
        <RouterLink :to="{ name: 'about' }" class="nav-item nav-link link-body-emphasis">
          關於我們
        </RouterLink>

        <RouterLink :to="{ name: 'donate' }" class="nav-item nav-link link-body-emphasis">
          贊助我
        </RouterLink>

        <!-- <RouterLink :to="{ name: 'shop' }" class="nav-item nav-link link-body-emphasis">
          線上購物
        </RouterLink>
        <RouterLink :to="{ name: 'product' }" class="nav-item nav-link link-body-emphasis">
          商品資訊
        </RouterLink> -->

        <RouterLink :to="{ name: 'shop2' }" class="nav-item nav-link link-body-emphasis">
          線上購物2
        </RouterLink>
        <!-- <RouterLink :to="{ name: 'product2', params: { id: 1 } }" class="nav-item nav-link link-body-emphasis">
          商品資訊2
        </RouterLink> -->

        <template v-if="authStore.isLoggedIn && !authStore.isAdmin">
          <RouterLink :to="{ name: 'cart' }" class="nav-item nav-link link-body-emphasis">
            購物車
          </RouterLink>
          <RouterLink :to="{ name: 'checkout' }" class="nav-item nav-link link-body-emphasis">
            結帳
          </RouterLink>
          <RouterLink :to="{ name: 'order' }" class="nav-item nav-link link-body-emphasis">
            訂單紀錄
          </RouterLink>
        </template>

        <RouterLink v-if="authStore.isLoggedIn && authStore.isAdmin" :to="{ name: 'admin-product2' }"
          class="nav-item nav-link link-body-emphasis">
          商品管理
        </RouterLink>
      </nav>
    </div>
    <div class="py-3">
      <!--頁面內容預留區-->
      <!-- <RouterView></RouterView> -->
      <RouterView />
    </div>
  </div>
  <div class="container">
    <footer class="py-3 my-4">
      <p class="text-center text-body-secondary">
        © 2026 Vue.js {{ title }}
      </p>
    </footer>
  </div>
</template>

<style scoped></style>
