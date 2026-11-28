import {
    defineStore
} from 'pinia'
import {
    computed,
    ref
} from 'vue'

export const useCartStore = defineStore('cart', () => {
    // 變數、方法、計算屬性...

    //存放購物車的商品清單
    const items = ref([])
    //{ id, name, price, quantity }

    //商品加入購物車
    function addItem(p) {
        const index = items.value.findIndex(i => i.id == p.id)
        if (index >= 0) {
            //若商品已存在（id 相同），則增加數量
            //錯誤1 items.quantity += p.quantity 
            //錯誤2 items[index].value.quantity += p.quantity
            items.value[index].quantity += p.quantity
        } else {
            //新增商品到陣列中
            items.value.push(p)
        }
    }

    //移除商品
    function deleteItem(pid) {
        const index = items.value.findIndex(i => i.id == pid)
        if (index >= 0) {
            //陣列中有找到商品
            items.value.splice(index, 1)
        } else {
            //陣列中找不到商品
        }
    }

    function removeItem(pid) {
        if (confirm('確定要刪除此商品嗎?')) {
            deleteItem(pid)
        }
    }

    //商品數量增減
    function reduceItem(pid, qty) {
        const product = items.value.find(p => p.id == pid)
        if (product != null) {
            product.quantity += qty
            //如果數量<=0 ??怎辦
            if (product.quantity <= 0) {
                deleteItem(pid)
            }
        }
        //if(product) { }
    }

    //商品金額合計
    const total = computed(() => {
        let totalPrice = 0
        items.value.forEach(i => {
            totalPrice += i.price * i.quantity
        })
        return totalPrice
    })

    return {
        items,
        addItem,
        removeItem,
        reduceItem,
        total
    }
},{persist:true})