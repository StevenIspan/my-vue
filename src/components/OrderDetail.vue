<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
    id: { type: String, required: true },
    status: { type: String },
    date: { type: String },
    total: { type: Number },
    items: { type: Array },
    invoice: { type: String }
})

const emit = defineEmits(["showDetail", "showInvoice", "事件3"])
function viewDetail() {
    alert('請父層打開modal')
    //emit('showDetail', 資料1, 資料2, 資料3...)
    //emit('showDetail', { 屬性1: 值1, 屬性2: 值2 ...})
    emit('showDetail', props.id)
}

function viewInvoice() {
    emit('showInvoice', props.id)
}

</script>

<template>
    <div class="card mb-3">
        <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <span class="badge me-2" :class="{
                        'bg-success': props.status == '已完成',
                        'bg-secondary': props.status == '處理中',
                        'bg-danger': props.status == '已取消',
                    }">
                        {{ props.status }}
                    </span>
                    <small class="text-body-secondary">
                        訂單編號：{{ props.id }}
                    </small>
                </div>
                <small class="text-body-secondary">{{ props.date }}</small>
            </div>
            <div class="mb-2 small">
                <div v-for="p in props.items" class="d-flex justify-content-between">
                    <span>{{ p.name }} x{{ p.qty }}</span>
                    <span>NT$ {{ p.price }}</span>
                </div>
            </div>
            <hr class="my-2" />
            <div class="d-flex justify-content-between align-items-center">
                <span class="fw-bold">合計 NT$ {{ props.total }}</span>
                <div>
                    <button v-if="props.invoice != null" @click="viewInvoice" type="button"
                        class="btn btn-sm btn-outline-primary me-1">
                        發票
                    </button>
                    <button @click="viewDetail()" type="button" class="btn btn-sm btn-outline-primary">
                        查看詳情
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped></style>