// 封装banner轮播图代码
import { ref, onMounted } from "vue"
import { getBannerAPI } from '@/apis/home';


export function usrBanner() {
    const bannerList = ref([])

    const getBanner = async () => {
        const res = await getBannerAPI({
            distributionSite: '2'
        })

        bannerList.value = res.data.result
    }

    onMounted(() => {
        getBanner()
    })

    return {
        bannerList
    }
}