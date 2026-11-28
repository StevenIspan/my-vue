<script setup>
import { ref } from 'vue'
const amount = ref(null)
const submitted = ref(false)
</script>

<template>
    <div class="container col-md-6 py-5">
        <div class="text-center mb-4">
            <div style="font-size: 100px">💰</div>
            <h2 class="fw-bold">開店不容易，歡迎斗內</h2>
        </div>
        <div v-show="submitted == false" class="card border rounded p-4">
            <div class="mb-3">
                <label class="form-label fw-semibold">贊助金額（NT$）</label>
                <input v-model="amount" type="number" class="form-control" min="1" />
            </div>
            <div class="mb-3">
                <!-- 情緒價值的訊息 -->
                <span v-if="amount == null">
                    👀 輸入金額，看看會發生什麼事...
                </span>
                <span v-else-if="amount >= 1 && amount < 100">
                    😡 太小氣了！請給多一點
                </span>
                <span v-else-if="amount < 500">
                    😍 太感謝了！這杯咖啡超香的
                </span>
                <span v-else>🤑 謝謝乾爹！感激的痛哭流涕</span>
            </div>
            <button @click="submitted = true" type="button" class="btn btn-primary w-100">
                贊助
            </button>
        </div>
        <!-- 贊助成功後顯示 -->
        <div v-show="submitted == true" class="card border rounded p-4">
            <div class="text-center">
                <label style="font-size: 100px">🎊</label>
                <p class="fs-4 fw-bold">感謝你贊助的 {{ amount }} 元</p>
                <button @click="
                    submitted = false,
                    amount = null" type="button" class="btn btn-primary w-100">
                    再次贊助
                </button>
            </div>
        </div>
    </div>
</template>

<style scoped></style>