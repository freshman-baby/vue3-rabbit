import request from '@/utils/http'
import { useUserStore } from '@/stores/userStore'

// 获取详情接口
export const getCheckInfoAPI = ()=>{
    const userStore = useUserStore()
    return request({
        url:'/member/order/pre',
        headers:{
            'Authorization':`${userStore.userInfo.token}`
        }
    })
}

// 创建订单
export const createOrderAPI = (data)=>{
    const userStore = useUserStore()
    return request({
        url:'/member/order',
        method:'POST',
        headers:{
            'Authorization':`${userStore.userInfo.token}`
        },
        data
    })
}

// 添加地址
export const addAddressAPI = (data)=>{
    const userStore = useUserStore()
    return request({
        url:'/member/address',
        method:'POST',
        headers:{
            'Authorization':`${userStore.userInfo.token}`
        },
        data
    })
}

// 添加地址
export const upAddressAPI = (data)=>{
    const userStore = useUserStore()
    return request({
        url:`/member/address/${data.id}`,
        method:'PUT',
        headers:{
            'Authorization':`${userStore.userInfo.token}`
        },
        data
    })
}

// 添加地址
export const delAddressAPI = (id)=>{
    const userStore = useUserStore()
    return request({
        url:`/member/address/${id}`,
        method:'DELETE',
        headers:{
            'Authorization':`${userStore.userInfo.token}`
        }
    })
}
