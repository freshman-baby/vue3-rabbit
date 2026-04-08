import request from '@/utils/http'
import { useUserStore } from '@/stores/userStore'

export const getOrderAPI = (id)=>{
    const userStore = useUserStore()
    return request({
        url:`/member/order/${id}`,
        headers:{
            'Authorization':`${userStore.userInfo.token}`
        }
    })
}