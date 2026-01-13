<template>
  <div id="base-hos">
    <IndexHead />
    <router-view />
    <ZzjFooter />
  </div>
</template>

<script setup>
import { IndexHead, ZzjFooter } from '@/components'

defineOptions({
  name: 'HosInfoIndex',
  meta: {
    hideInTab: true,
    title: '医院信息首页',  
  },
})
</script>

<style scoped>
</style>