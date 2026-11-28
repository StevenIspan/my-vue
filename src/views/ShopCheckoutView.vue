<script setup>
import { ref, watch, watchEffect, reactive } from 'vue'
import { useCartStore } from '@/stores/cart'
const cartStore = useCartStore()

//免運的提示文字
const shipMessage = ref('')
//運費
const shipFee = ref(0)
//九折提示文字
const discountMessage = ref('')
//折扣金額
const discountFee = ref(0)

/* watch(() => 監聽目標, (改變後的值, 改變前的值) => {
  //當目標發生變化後，做什麼事
}) */

watch(() => cartStore.total, (newVal, oldVal) => {
  //當目標發生變化後，做什麼事
  console.log('舊的合計金額=' + oldVal)
  console.log('新的合計金額=' + newVal)
  //運費
  if (newVal >= 1000) {
    shipMessage.value = '🎉 已達免運門檻，免收運費！'
    shipFee.value = 0
  } else {
    const fee = 1000 - newVal
    shipMessage.value = `🚚 運費 NT$ 60，差 $ ${fee} 元即可免運`
    shipFee.value = 60
  }

  //折扣
  if (newVal >= 2000) {
    const fee = Math.round(newVal * 0.1, 0)
    discountMessage.value = `已享折扣 ${fee} 元`
    discountFee.value = fee
  } else {
    const fee = 2000 - newVal
    discountMessage.value = `差 $ ${fee} 元，即可享 9 折優惠`
    discountFee.value = 0
  }
}, { immediate: true })

const totalAmount = ref(0)
watchEffect(() => {
  totalAmount.value = cartStore.total + shipFee.value - discountFee.value
})

const info = reactive({
  name: '',
  phone: '',
  address: ''
})

const done = ref(false)
watchEffect(() => {
  done.value = info.name != '' && info.phone != '' && info.address != ''
  /* if (info.name != '' && info.phone != '' && info.address != '') {
    done.value = true
  } else {
    done.value = false
  } */
})

</script>

<template>
  <h3 class="fw-bold mb-4">確認結帳</h3>

  <!-- 訂單明細 -->
  <div class="row g-4 mb-3">
    <div class="col-md-12">
      <div class="card">
        <div class="card-body">
          <h6 class="fw-bold mb-3">訂單明細</h6>
          <table class="table align-middle">
            <thead class="table-light">
              <tr>
                <th>#</th>
                <th>商品名稱</th>
                <th>數量</th>
                <th class="text-end">售價</th>
                <th class="text-end">小計</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in cartStore.items" :key="item.id">
                <td class="text-body-secondary small">{{ index + 1 }}</td>
                <td class="fw-semibold">{{ item.name }}</td>
                <td>
                  <div class="d-flex align-items-center gap-2">
                    <button @click="cartStore.reduceItem(item.id, -1)"
                      class="btn btn-outline-secondary btn-sm px-2 py-0">
                      －
                    </button>
                    <span style="min-width: 1.5rem" class="text-center">
                      {{ item.quantity }}
                    </span>
                    <button @click="cartStore.reduceItem(item.id, 1)"
                      class=" btn btn-outline-secondary btn-sm px-2 py-0">
                      ＋
                    </button>
                  </div>
                </td>
                <td class="text-end">NT$ {{ item.price }}</td>
                <td class="text-end">NT$ {{ item.price * item.quantity }}</td>
              </tr>
            </tbody>
          </table>

          <div class="d-flex justify-content-between mb-2">
            <span class="text-body-secondary">合計</span>
            <span>$ {{ cartStore.total }}</span>
          </div>
          <div class="d-flex justify-content-between mb-2">
            <span class="text-body-secondary">全館滿2000元，享9折優惠</span>
            <span class="text-danger">{{ discountMessage }}</span>
          </div>
          <div class="d-flex justify-content-between mb-2">
            <span class="text-body-secondary">運費</span>
            <span class="text-success">
              {{ shipMessage }}
            </span>
          </div>
          <hr />
          <div class="d-flex justify-content-between fw-bold fs-5">
            <span>應付金額</span>
            <span class="text-primary">$ {{ totalAmount }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- 收件資訊 -->
  <div class="col-md-12">
    <div class="card mb-3">
      <div class="card-body">
        <h6 class="fw-bold mb-3">收件資訊</h6>
        <div class="row g-2 mb-3">
          <div class="col-md-6">
            <label class="form-label">姓名</label>
            <input v-model="info.name" type="text" class="form-control" />
          </div>
          <div class="col-md-6">
            <label class="form-label">電話</label>
            <input v-model="info.phone" type="tel" class="form-control" />
          </div>
        </div>
        <div class="row g-2 mb-3">
          <div class="col-12">
            <label class="form-label">收件地址</label>
            <input v-model="info.address" type="text" class="form-control" />
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="col-md-12">
    <button :disabled="done == false" type="button" class="btn btn-primary w-100">
      確認送出訂單
    </button>
  </div>
</template>

<style scoped></style>