
import {
    createRouter,
    createWebHistory
} from "vue-router"

import { useAuthStore } from '@/stores/auth'

const router = createRouter({
    history: createWebHistory(
        import.meta.env.BASE_URL),
    routes: [{
            path: "/",
            name: "home",
            component: () => import("@/views/HomeView.vue"),
        },
        {
            path: "/about",
            name: "about",
            component: () => import("@/views/AboutView.vue"),
        },
        //會員註冊
        {
            path: "/regist",
            name: "regist",
            component: () => import("@/views/RegistView.vue"),
        },
        //會員登入
        {
            path: "/login",
            name: "login",
            component: () => import("@/views/LoginView.vue"),
        },
        //贊助我
        {
            path: "/donate",
            name: "donate",
            component: () => import("@/views/DonateView.vue"),
        },
        {
            path: '/shop',
            children: [
                //線上購物
                {
                    path: 'list',
                    name: 'shop',
                    component: () => import('@/views/ShopView.vue')
                },
                //商品資訊
                {
                    path: 'product',
                    name: 'product',
                    component: () => import('@/views/ShopProductView.vue')
                },
                //線上購物2
                {
                    path: 'list2',
                    name: 'shop2',
                    component: () => import('@/views/ShopView2.vue')
                },
                //商品資訊2
                {
                    path: 'product2/:id',
                    name: 'product2',
                    component: () => import('@/views/ShopProductView2.vue')
                }
            ]
        },
        {
            path: '/member',
            meta: { requireMember: true },
            children: [
                //購物車
                {
                    path: 'cart',
                    name: 'cart',
                    component: () => import('@/views/ShopCartView.vue')
                },
                //結帳
                {
                    path: 'checkout',
                    name: 'checkout',
                    component: () => import('@/views/ShopCheckoutView.vue')
                },
                //訂單紀錄
                {
                    path: 'order',
                    name: 'order',
                    component: () => import('@/views/ShopOrderView.vue')
                },
            ]
        },

        //商品管理
        {
            path: "/admin/product",
            name: "admin-product",
            component: () => import("@/views/admin/ProductView.vue"),
        },
        //商品管理2
        {
            path: "/admin/product2",
            meta: { requireAdmin: true },
            name: "admin-product2",
            component: () => import("@/views/admin/ProductView2.vue"),
        },

        //以上都找不到的時候，會進到最後一個路由設定
        {
            path: '/:pathMatch(.*)*',
            name: 'notFound',
            component: () => import('@/views/NotFoundView.vue')
        }
    ],
})


//加入全域守衛
router.beforeEach((to) => {
  const authStore = useAuthStore()
  // 需要 member 角色（未登入或非 member → 導向登入）
  if (
    (to.meta.requireMember && !authStore.isLoggedIn)||
    (to.meta.requireMember && authStore.isLoggedIn && authStore.isAdmin)
  ) {
    return { path: "/login" }
  }
  // 需要 admin 角色（未登入或非 admin → 導向登入）
  if (to.meta.requireAdmin && !authStore.isAdmin) {
    return { path: "/login" }
  }
})


export default router