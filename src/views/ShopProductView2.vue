<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router';
import { useCartStore } from '@/stores/cart'

const chooseQty = ref(1)

function addCart() {
  const cartStore = useCartStore()
  const data = {
    id: findProdcut.value.id,
    name: findProdcut.value.name,
    price: findProdcut.value.price,
    quantity: chooseQty.value
  }
  cartStore.addItem(data)
  alert('已加入購物車')
}

const products = ref([
  {
    id: 1,
    name: "古早味麥芽餅",
    price: 35,
    categoryId: "零食",
    desc: "用傳統配方製作，香脆餅皮包覆濃郁麥芽糖，勾起童年的甜蜜記憶。",
    tags: ["人氣", "古早味"],
    stock: 28,
  },
  {
    id: 2,
    name: "手工鳳梨酥",
    price: 25,
    categoryId: "糕點",
    desc: "嚴選新鮮鳳梨熬製內餡，外皮酥脆、甜中帶酸，伴手禮首選。",
    tags: ["特價", "手工"],
    stock: 5,
  },
  {
    id: 3,
    name: "黑糖珍珠奶茶",
    price: 65,
    categoryId: "飲料",
    desc: "自製黑糖珍珠 Q 彈有嚼勁，搭配鮮奶茶香氣濃醇。",
    tags: ["人氣", "新品", "熱銷"],
    stock: 0,
  },
  {
    id: 4,
    name: "原味米餅",
    price: 20,
    categoryId: "零食",
    desc: "天然米穀製作，無添加香精，輕鬆享受健康好滋味。",
    tags: ["特價", "無添加"],
    stock: 52,
  },
  {
    id: 5,
    name: "檸檬塔",
    price: 45,
    categoryId: "糕點",
    desc: "法式塔皮搭配手工檸檬凝乳，酸甜平衡，每口都是幸福。",
    tags: ["季節限定"],
    stock: 8,
  },
  {
    id: 6,
    name: "烏龍綠茶",
    price: 28,
    categoryId: "飲料",
    desc: "高山烏龍茶葉冷泡 8 小時，清爽回甘，無糖無咖啡因。",
    tags: ["特價", "無糖"],
    stock: 0,
  },
  {
    id: 7,
    name: "花生牛奶糖",
    price: 22,
    categoryId: "零食",
    desc: "濃郁花生香氣融合牛奶香甜，入口即化，是辦公室必備的解嘴饞零食。",
    tags: ["經典", "人氣"],
    stock: 36,
  },
  {
    id: 8,
    name: "鳳梨豆瓣醬",
    price: 60,
    categoryId: "零食",
    desc: "選用在地新鮮鳳梨與豆瓣混合醃製，酸鹹香辣完美平衡，下飯超對味。",
    tags: ["特色", "下飯"],
    stock: 0,
  },
])

const route = useRoute()

const findProdcut = ref({
  id: null,
  name: null,
  price: null,
  categoryId: null,
  desc: null,
  tags: [],
  stock: 0,
})
onMounted(() => {
  const id = route.params.id
  const product = products.value.find(p => p.id == id)
  if (product != null) {
    //alert('找到商品' + product.id)
    findProdcut.value = product
  } else {
    alert('找不到')
  }
})


</script>

<template>
  <h3 class="fw-bold mb-3">商品資訊2</h3>

  <div class="row g-4">
    <!-- 商品圖片 -->
    <!-- <div class="col-md-5">
      <div class="bg-light rounded d-flex align-items-center justify-content-center" style="height: 300px">
        <div>
          <div style="font-size: 100px">🧋</div>
          <div class="text-center">商品圖片</div>
        </div>
      </div>
    </div> -->

    <!-- 商品資訊 -->
    <div class="col-md-7">
      <div class="mb-2">
        <span v-for="tag in findProdcut.tags" class="badge text-bg-primary me-1">{{ tag }}</span>
      </div>
      <h4 class="fw-bold mb-1">{{ findProdcut.name }}</h4>
      <div class="fs-4 fw-bold text-primary mb-2">
        NT$ {{ findProdcut.price }}
      </div>
      <p class="text-body-secondary mb-4">
        {{ findProdcut.desc }}
      </p>

      <!-- 數量選擇 -->

      <!-- 佔位元素標籤 -->
      <template v-if="findProdcut.stock > 0">
        <div class="d-flex align-items-center gap-3 mb-4">
          <label class="form-label mb-0 fw-semibold">數量</label>
          <select v-model="chooseQty" class="form-select" style="width: 100px">
            <option v-for="i in 10" :value="i">{{ i }}</option>
          </select>
        </div>
        <button @click="addCart()" type="button" class="btn btn-primary px-5">
          加入購物車
        </button>
      </template>

      <button v-else type="button" class="btn btn-secondary px-5" disabled>
        已售完
      </button>
    </div>
  </div>
</template>

<style scoped></style>