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
  name: 'HosCommonIndex',
  meta: {
    hideInTab: true,
    title: '医院公共首页',  
  },
})
</script>

<style scoped>
</style>