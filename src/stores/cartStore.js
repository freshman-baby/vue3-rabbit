// 封装购物车模块

import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { useUserStore } from "./userStore";
import { insertCartAPI,findNewCartListAPI,delCartAPI } from "@/apis/cart";

export const useCartStore = defineStore('cart', () => {
    const userStore = useUserStore()
    const isLogin = computed(() => userStore.userInfo.token)
    // 定义stat
    const cartList = ref([])

    // 获取最新购物车列表action
    const updateNewList = async ()=>{
        const res = await findNewCartListAPI()
        cartList.value = res.result
    }

    const addCart = async (goods) => {
        const { skuId,count } = goods
        if (isLogin.value) {
            // 登录之后的加入购物车逻辑
            await insertCartAPI({skuId,count})
            updateNewList()
        } else {
            // 添加购物车操作
            // 已添加过 count+1
            // 没有添加过 直接push
            const item = cartList.value.find((item) => goods.skuId === item.skuId)
            if (item) {
                item.count++
            } else {
                cartList.value.push(goods)
            }
        }

    }
    // 删除
    const delCart =async (skuId) => {
        if(isLogin.value){
            // 调用接口实现接口购物车中的删除功能
            await delCartAPI([skuId])
            updateNewList()
        }else{
            cartList.value = cartList.value.filter(item => item.skuId !== skuId)
        }
    }

    // 清除购物车
    const clearCart = ()=>{
        cartList.value = []
    }



    // 单选功能
    const singleCheck = (skuId, selected) => {
        const item = cartList.value.find(item => item.skuId === skuId)
        item.selected = selected
    }
    // 全选功能
    const allCheck = (selected) => {
        cartList.value.forEach(item => item.selected = selected)
    }

    // 计算属性
    // 总得数量
    const allCount = computed(() => {
        return cartList.value.reduce((a, c) => { return a + c.count }, 0)
    })
    const allPrice = computed(() => {
        return cartList.value.reduce((a, c) => { return a + c.count * c.price }, 0)
    })
    // 已选择数量
    const selectedCount = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => { return a + c.count }, 0))
    // 已选择商品价钱合计
    const selectedPrice = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => { return a + c.count * c.price }, 0))
    // 是否全选
    const isAll = computed(() => cartList.value.every(item => item.selected === true))
    // 总价
    return {
        cartList,
        allCount,
        allPrice,
        isAll,
        selectedCount,
        selectedPrice,
        addCart,
        delCart,
        singleCheck,
        allCheck,
        clearCart,
        updateNewList
    }
}, {
    persist: true
})