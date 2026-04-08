// 封装倒计时逻辑函数

import { computed, onUnmounted, ref } from "vue"
import dayjs from "dayjs"

export const useCountDown = ()=>{
    // 1.响应式的数据
    const timer = ref(null)
    const time = ref(0)
    // 格式化时间 为 xx分xx秒
    const formatTime = computed(()=>time.value>=60?dayjs.unix(time.value).format('mm分ss秒'):dayjs.unix(time.value).format('ss秒'))
    // 2.开启倒计时的函数
    const start = (currentTime)=>{
        // 开始倒计时逻辑
        // 核心逻辑的编写：每隔一秒就减一
        time.value = currentTime
        timer.value = setInterval(()=>{
            time.value -= 1
        },1000)
    }
    // 组件销毁时清除定时器
    onUnmounted(() => {
        if (timer.value) {
            clearInterval(timer.value)
        }
    })
    return {
        formatTime,
        start
    }
}