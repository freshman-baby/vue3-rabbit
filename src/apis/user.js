// 封装所有和用户相关的接口逻辑

import require from '@/utils/http'

export const loginAPI = ({account,password})=>{
    return require({
        url:'/login',
        method:'POST',
        data:{
            account,
            password
        }
    })
}

export const getLikeListAPI = ({limit=4})=>{
    return require({
        url:'/goods/relevant',
        params:{
            limit
        }
    })
}

