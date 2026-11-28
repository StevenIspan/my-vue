<script setup>
import { ref, onMounted, reactive } from 'vue'
const showModal = ref(false)

import AppModal from '@/components/AppModal.vue';
import axios from 'axios'

//取得全部商品
const products = ref([])
async function getAllProducts() {
    const resp = await axios.get('https://localhost:7193/api/Product')
    console.log(resp)
    console.log(resp.data)
    products.value = resp.data
}

//新增商品
const form = reactive({
    name: "",
    imageUrl: "",
    category: "",
    price: 0,
    stock: 0,
    desc: "",
})

function reset() {
    editId.value = null
    form.name = ""
    form.imageUrl = ""
    form.category = ""
    form.price = 0
    form.stock = 0
    form.desc = ""
}

async function save() {
    if (editId.value == null) {
        await axios.post('https://localhost:7193/api/Product', form)
    } else {
        await axios.put('https://localhost:7193/api/Product/' + editId.value, form)
    }
    showModal.value = false
    getAllProducts()
}

//編輯的商品 id
const editId = ref(null)
async function editProduct(pid) {
    const resp = await axios.get('https://localhost:7193/api/Product/' + pid)
    //resp.data.id
    //editId.value = pid
    editId.value = resp.data.id
    form.name = resp.data.name
    form.imageUrl = resp.data.imageUrl
    form.category = resp.data.category
    form.price = resp.data.price
    form.stock = resp.data.stock
    form.desc = resp.data.desc
    showModal.value = true
}

/* async function updateProduct() {
    await axios.put('https://localhost:7193/api/Product/' + editId.value, form)
} */

async function deleteProduct(pid, name) {
    if (confirm(`確定要刪除${name}嗎?`)) {
        const resp = await axios.delete('https://localhost:7193/api/Product/' + pid)
        getAllProducts()
        alert(resp.data.message)
    }
}

onMounted(() => {
    getAllProducts()
})

</script>

<template>
    <h3 class="fw-bold mb-4">商品管理</h3>

    <div class="mb-4">
        <button @click="showModal = true, reset()" type="button" class="btn btn-success" data-bs-toggle="modal"
            data-bs-target="#staticBackdrop">
            新增
        </button>
    </div>

    <div class="card mb-4">
        <div class="card-header d-flex justify-content-between align-items-center">
            <span class="fw-semibold">商品列表</span>
            <span>共 {{ products.length }} 筆</span>
        </div>
        <div class="card-body p-0">
            <table class="table mb-0 align-middle">
                <thead class="table-light">
                    <tr>
                        <th>#</th>
                        <th>圖</th>
                        <th>商品名稱</th>
                        <th>分類</th>
                        <th class="text-end">售價</th>
                        <th class="text-center">庫存</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(p, index) in products">
                        <td class="text-body-secondary small">
                            {{ index + 1 }}
                        </td>
                        <td><img :src="'https://localhost:7193/' + p.imageUrl" class="img-thumbnail" width="100" /></td>
                        <td class="fw-semibold">{{ p.name }}</td>
                        <td>
                            <span class="badge text-bg-light text-dark border">{{ p.category }}</span>
                        </td>
                        <td class="text-end">NT$ {{ p.price }}</td>
                        <td class="text-center">{{ p.stock }}</td>
                        <td class="text-end">
                            <button @click="editProduct(p.id)" type="button"
                                class="btn btn-sm btn-outline-primary me-1">
                                編輯
                            </button>
                            <button @click="deleteProduct(p.id, p.name)" type="button"
                                class="btn btn-sm btn-outline-danger">
                                刪除
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <AppModal :show="showModal" @close="showModal = false">
        <template #header>
            <h5 class="fw-bold mb-0">{{ editId == null ? '新增' : '編輯' }}商品</h5>
        </template>
        <template #footer>
            <button type="button" class="btn btn-secondary" @click="showModal = false">
                取消
            </button>
            <button @click="save" type="button" class="btn btn-primary">儲存</button>
        </template>
        <div class="mb-3">
            <label class="form-label">商品名稱</label>
            <input v-model="form.name" type="text" class="form-control" />
        </div>
        <div class="mb-3">
            <label class="form-label">圖片網址</label>
            <input v-model="form.imageUrl" type="text" class="form-control" />
        </div>
        <div class="mb-3">
            <label class="form-label">分類</label>
            <select class="form-select" v-model="form.category">
                <option value="">請選擇分類</option>
                <option value="零食">零食</option>
                <option value="糕點">糕點</option>
                <option value="飲料">飲料</option>
            </select>
        </div>
        <div class="row g-2 mb-3">
            <div class="col">
                <label class="form-label">售價（NT$）</label>
                <input v-model="form.price" type="number" class="form-control" placeholder="0" min="0" />
            </div>
            <div class="col">
                <label class="form-label">庫存數量</label>
                <input v-model="form.stock" type="number" class="form-control" placeholder="0" min="0" />
            </div>
        </div>
        <div class="mb-4">
            <label class="form-label">商品描述</label>
            <textarea v-model="form.desc" class="form-control" rows="3" placeholder="請輸入商品描述"></textarea>
        </div>
    </AppModal>

</template>

<style scoped></style>