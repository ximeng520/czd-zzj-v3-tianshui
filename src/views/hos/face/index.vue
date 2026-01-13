<!-- eslint-disable no-console -->
<script lang="ts" setup>
import { onMounted, reactive } from 'vue';

// import { alert } from '@vben/common-ui';
import { faceIndexMenu }from '@/hooks';

// import { Result } from 'ant-design-vue';
import { useYW } from '@/api/face/useYW';
import  router  from '@/router';
import { HosMessage } from "@/utils";
import { IndexHead, ZzjFooter } from "@/components";


defineOptions({
  name: 'HosFaceZyIndex',
  meta: {
    hideInTab: true,
    title: '首页',
  },
});

const { initYW } = useYW();
const { getMenuList } = faceIndexMenu();

const state = reactive({
  isActive: false,
});
onMounted(async () => {
  console.log('hosMenu', '初始化');
  handleInit();
});
const handleInit = async () => {
  console.log('hosMenu', '初始化失败');
  const success = await initYW();
  console.log('success', success);
  if (success) {
    console.log('hosMenu', '初始化成功');
    state.isActive = true;
  } else {
    console.log('hosMenu', '初始化失败');
    state.isActive = false;
  }
};
function goNext( item: any) {
  if (item.nextPage) {
      console.log("to.path",item)
    router.push(item.nextPage);
  } else {
    HosMessage.showMessage("功能暂未开放", "error");
  }
}
</script>
<!-- 首页 -->
<template>
  <div id="base-hos">
    <IndexHead />
    <div class="content-no-footer">
      <div class="flex pt-6">
        <div class="pt-6 flex-1 h-full flex flex-col">
          <div
            v-for="item in getMenuList('left')"
            @click="goNext(item)"
            class="w-full pr-3 mb-6 relative transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.98]"
          >
            <div>
              <img :src="item.imgUrl" alt="loading" class="w-full" />
            </div>
            <div class="absolute h-full top-0 left-8">
              <div
                :class="[
                  'flex flex-col', 'h-full justify-center',
                ]"
              >
                <span class="text-white text-4xl font-bold pl-2">{{
                  item.name
                }}</span>
                <span class="text-white text-1xl font-bold p-2">{{
                  item.des
                }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="pt-6 flex-1 h-full flex flex-col">
          <div
            v-for="item in getMenuList('right')"
            class="w-full pl-3 mb-6 relative transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.98]"
            @click="goNext(item)"
          >
            <div>
              <img :src="item.imgUrl" alt="loading" class="w-full" />
            </div>
            <div class="absolute h-full top-0 left-8">
              <div
                :class="[
                  'flex flex-col', 'h-full justify-center',
                ]"
              >
                <span class="text-white text-4xl font-bold pl-2">{{
                  item.name
                }}</span>
                <span class="text-white text-1xl font-bold p-2">{{
                  item.des
                }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="flex justify-between gap-6 pt-6">
        <div
          v-for="item in getMenuList('foot')"
          class="flex-1 bg-white rounded-xl shadow-sm hover:shadow-md cursor-pointer transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.98]"
          @click="goNext(item)"
        >
          <div class="w-full flex justify-center pt-8">
            <img :src="item.imgUrl" alt="icon" class="w-1/2" />
          </div>
          <div class="px-4 pb-4 text-center">
            <span class="text-gray-800 text-2xl">{{ item.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
  <ZzjFooter />
</template>

<style scoped>
.tell-menu {
  .item-button,
  .item-button-two.item-button {
    display: flex;
    width: calc(100% / 2 - 15px);
    height: 100px;
    margin: calc(15px / 2) 0;
    font-weight: bold;
    cursor: pointer;
    background: rgb(255 255 255 / 50%);
    box-shadow: 0 0 10px rgb(236 220 220 / 60%);
  }

  .item-button-two {
    width: calc(100% / 2 - 15px);
    height: 200px;
    margin: 0;
    zoom: 1;

    .item-button {
      flex-direction: column;
      width: calc((100% - 15px) / 2);
    }
  }
}

/* 布局2 */
.tell-menu {
  .item-botton-left,
  .item-botton-right {
    width: calc(50%);
    height: 400px;
    margin: 15px 7.5px 0;
  }

  .item-botton-left {
    background: rgb(255 255 255 / 50%);
    box-shadow: 0 0 10px rgb(236 220 220 / 60%);
  }

  .item-botton-right {
    .item-botton-right-item {
      width: 100%;
      height: calc((100% - 15px) / 2);
      background: rgb(255 255 255 / 50%);
      box-shadow: 0 0 10px rgb(236 220 220 / 60%);
    }
  }

  .item-botton-bottom {
    width: calc(100% - 15px);
    height: 180px;
    margin: 15px 7.5px 0;
    background: rgb(255 255 255 / 50%);
    box-shadow: 0 0 10px rgb(236 220 220 / 60%);
  }
}

.custom-alert-style {
  /* 弹框整体样式 */
  .ant-modal {
    overflow: hidden;
    border-radius: 12px;
  }

  /* 内容区域样式 */
  .ant-modal-body {
    padding: 32px 24px;
    text-align: center;
  }

  /* 按钮区域样式 */
  .ant-modal-footer {
    padding: 16px 24px;
    background: #fafafa;

    .ant-btn {
      min-width: 100px;
      height: 40px;
      border-radius: 6px;
    }
  }
}
</style>
