<script setup lang="ts">
import card from '@/assets/icons/card-sbk.svg'
import dzyb from '@/assets/icons/card-sm.svg'
import sl from '@/assets/icons/card-sl.svg'
import sfz from '@/assets/icons/card-sfz.svg'

// 定义组件选项
defineOptions({
  name: 'CardSelect',
});

const emit = defineEmits(["selectCard"]);

function selectCard(item: any) {
  emit("selectCard", item);
}

</script>

<template>
  <el-row>
   <el-col :span="24"  @click="selectCard(1)"><div class="grid-content hos-button-lgtosm content-center justify-between">
     <img :src="card" alt="logo" /> 
     <span class="content-center text-6xl "> 手 动 输 入 </span>
  </div>
</el-col>
</el-row>
  <el-row>
   <el-col :span="24"  @click="selectCard(2)"><div class="grid-content hos-button-lgtosm content-center justify-between">
     <img :src="dzyb" alt="logo" /> 
     <span class="content-center text-6xl "> 电 子 医 保 </span>
  </div>
</el-col>
</el-row>
  <el-row>
   <el-col :span="24"  @click="selectCard(3)"><div class="grid-content hos-button-lgtosm content-center justify-between">
     <img :src="sl" alt="logo" /> 
     <span class="content-center text-6xl "> 医 保 刷 脸 </span>
  </div>
</el-col>
</el-row>
  <el-row>
   <el-col :span="24"  @click="selectCard(4)"><div class="grid-content hos-button-lgtosm content-center justify-between">
     <img :src="sfz" alt="logo" /> 
     <span class="content-center text-6xl ">刷 身 份 证</span>
  </div>
</el-col>
</el-row>
</template>

<style scoped>
/* 添加一些基本样式 */
.hos-button-lgtosm {
  padding-left: 5%;
  padding-right: 5%;
}
  .el-col {
    border-radius: 4px;
  }
  .bg-purple-dark {
    background: #99a9bf;
  }
  .bg-purple {
    background: #d3dce6;
  }
  .bg-purple-light {
    background: #e5e9f2;
  }
  .grid-content {
    margin-top: 32px;
    padding: 10px;
    border-radius: 4px;
    height: 120px;
    display: grid;
    grid-template-columns: auto auto;
    align-items: center;
    gap: 10px;
    border-radius: 4%;
    background:#d9eff4;
  }
  .grid-content span {
 color: #4a7588;
}  .grid-content img {
  height: 76%;
  object-fit: contain; /* 或 cover, fill */
}

</style>
