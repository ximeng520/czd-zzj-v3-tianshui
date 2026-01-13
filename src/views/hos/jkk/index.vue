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
  name: 'HosJkkIndex',
  meta: {
    hideInTab: true,
    title: '就诊卡首页',
  },
})
</script>

<style scoped>
</style>