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