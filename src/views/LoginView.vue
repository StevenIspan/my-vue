<script setup>
import { ref } from 'vue'
import api from '@/services/api'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const account = ref('')
const password = ref('')

async function login() {
    try {
        const data = {
            account: account.value,
            password: password.value
        }
        const resp = await api.post('/User/Login', data)
        console.log(resp)
        authStore.setAuth(resp.data)
        alert('登入成功')
        router.push({ name: 'home' })
    } catch {
        alert('帳號或密碼錯誤，請重新輸入')
    }
}

</script>

<template>
    <div class="col-md-4 my-5 m-auto">
        <h3 class="mb-4 fw-bold">登入</h3>

        <div class="mb-3">
            <label class="form-label">帳號</label>
            <input v-model="account" type="text" class="form-control" />
        </div>
        <div class="mb-3">
            <label class="form-label">密碼</label>
            <input v-model="password" type="password" class="form-control" />
        </div>

        <button @click="login" class="btn btn-primary w-100 py-2" type="button">登入</button>
    </div>
</template>

<style scoped></style>