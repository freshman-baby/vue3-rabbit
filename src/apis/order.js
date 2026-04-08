import request from '@/utils/http'
import { useUserStore } from '@/stores/userStore'

export const getUserOrder = (params)=>{
    const userStore = useUserStore()
    return request({
        url:'/member/order',
        method:'GET',
        headers:{
            'Authorization':`${userStore.userInfo.token}`
        },
        params
    })
}