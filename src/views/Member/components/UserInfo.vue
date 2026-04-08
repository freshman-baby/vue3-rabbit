<template>
    <div class="home-overview">
        <!-- 用户信息 -->
        <div class="user-meta">
            <div class="avatar">
                <img :src="userStore.userInfo?.avatar" />
            </div>
            <h4>{{ userStore.userInfo?.account }}</h4>
        </div>
        <div class="item">
            <a href="javascript:;">
                <span class="iconfont icon-hy"></span>
                <p>会员中心</p>
            </a>
            <a href="javascript:;">
                <span class="iconfont icon-aq"></span>
                <p>安全设置</p>
            </a>
            <a href="javascript:;" @click="show">
                <span class="iconfont icon-dw"></span>
                <p>地址管理</p>
            </a>
        </div>
    </div>
    <div class="like-container">
        <div class="home-panel">
            <div class="header">
                <h4 data-v-bcb266e0="">猜你喜欢</h4>
            </div>
            <div class="goods-list">
                <Goodstem v-for="goods in likeList" :key="goods.id" :goods="goods" />
            </div>
        </div>
    </div>
    <!-- 收获地址 -->
    <el-dialog v-model="showDialog" title="查看收货地址" width="30%" center>
        <div class="addressWrapper">
            <div class="address-card" v-for="item in checkInfo.userAddresses" :key="item.id">
                <div class="card-header">
                    <span class="receiver">{{ item.receiver }}</span>
                </div>
                <div class="card-body">
                    <div class="contact">
                        <i class="iconfont icon-shouji"></i>
                        <span>{{ item.contact }}</span>
                    </div>
                    <div class="address">
                        <i class="iconfont icon-dingwei"></i>
                        <span>{{ item.fullLocation }} {{ item.address }}</span>
                    </div>
                </div>
                <div class="card-footer">
                    <a href="javascript:;" class="action-btn" @click="editAddress(item)">
                        <i class="iconfont icon-bianji"></i> 编辑
                    </a>
                    <a href="javascript:;" class="action-btn delete" @click="deleteAddress(item.id)">
                        <i class="iconfont icon-shanchu"></i> 删除
                    </a>
                </div>
            </div>
        </div>
    </el-dialog>
</template>

<script setup lang='js'>
import { useUserStore } from '@/stores/userStore';
import { getLikeListAPI } from '@/apis/user';
import { onMounted, ref } from 'vue';
import Goodstem from '@/views/Home/components/Goodstem.vue';
import { getCheckInfoAPI, delAddressAPI } from '@/apis/checkout';

const userStore = useUserStore()

const likeList = ref([])
const getLikeList = async () => {
    const res = await getLikeListAPI({ limit: 4 })
    likeList.value = res.result
}

onMounted(() => getLikeList())

const showDialog = ref(false)
const show = () => {
    console.log('111');
    showDialog.value = true
    getCheckInfo()
}
const checkInfo = ref({}) // 订单对象
const getCheckInfo = async () => {
    const res = await getCheckInfoAPI()
    checkInfo.value = res.result
}
// 编辑地址
const editAddress = async (item) => {
    console.log('编辑地址:', item)
    // TODO: 实现编辑功能
}

// 删除地址
const deleteAddress = async (id) => {
    // TODO: 实现删除功能
    await delAddressAPI(id)
    getCheckInfo()
}

</script>

<style scoped lang="scss">
.home-overview {
    height: 132px;
    background: url(@/assets/images/center-bg.png) no-repeat center / cover;
    display: flex;

    .user-meta {
        flex: 1;
        display: flex;
        align-items: center;

        .avatar {
            width: 85px;
            height: 85px;
            border-radius: 50%;
            overflow: hidden;
            margin-left: 60px;

            img {
                width: 100%;
                height: 100%;
            }
        }

        h4 {
            padding-left: 26px;
            font-size: 18px;
            font-weight: normal;
            color: white;
        }
    }

    .item {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: space-around;

        &:first-child {
            border-right: 1px solid #f4f4f4;
        }

        a {
            color: white;
            font-size: 16px;
            text-align: center;

            .iconfont {
                font-size: 32px;
            }

            p {
                line-height: 32px;
            }
        }
    }
}

.like-container {
    margin-top: 20px;
    border-radius: 4px;
    background-color: #fff;
}

.home-panel {
    background-color: #fff;
    padding: 0 20px;
    margin-top: 20px;
    height: 400px;

    .header {
        height: 66px;
        border-bottom: 1px solid #f5f5f5;
        padding: 18px 0;
        display: flex;
        justify-content: space-between;
        align-items: baseline;

        h4 {
            font-size: 22px;
            font-weight: 400;
        }

    }

    .goods-list {
        display: flex;
        justify-content: space-around;
    }
}

// 地址卡片样式
.addressWrapper {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.address-card {
    background: linear-gradient(135deg, #f8fffc 0%, #fff 100%);
    border: 1px solid #e5e5e5;
    border-left: 4px solid #27ba9b;
    border-radius: 10px;
    padding: 18px 20px;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    &:hover {
        border-color: #27ba9b;
        box-shadow: 0 6px 20px rgba(39, 186, 155, 0.15);
        transform: translateY(-2px);
    }

    .card-header {
        margin-bottom: 14px;

        .receiver {
            font-size: 17px;
            font-weight: 600;
            color: #333;
            letter-spacing: 0.5px;
        }
    }

    .card-body {
        display: flex;
        flex-direction: column;
        gap: 8px;

        .contact,
        .address {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            font-size: 14px;
            line-height: 1.6;

            i {
                color: #27ba9b;
                font-size: 15px;
                margin-top: 3px;
                flex-shrink: 0;
            }

            span {
                color: #666;
            }
        }
    }

    .card-footer {
        display: flex;
        justify-content: flex-end;
        gap: 12px;
        margin-top: 14px;
        padding-top: 14px;
        border-top: 1px dashed #e5e5e5;

        .action-btn {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            font-size: 13px;
            color: #666;
            text-decoration: none;
            padding: 6px 14px;
            border-radius: 4px;
            transition: all 0.2s ease;

            &:hover {
                color: #27ba9b;
                background: rgba(39, 186, 155, 0.1);
            }

            &.delete:hover {
                color: #e74c3c;
                background: rgba(231, 76, 60, 0.1);
            }

            i {
                font-size: 14px;
            }
        }
    }
}
</style>