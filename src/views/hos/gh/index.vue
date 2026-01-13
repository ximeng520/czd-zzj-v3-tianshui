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
  name: 'HosGhIndex',
  meta: {
    hideInTab: true,
    title: '挂号首页',
  },
})
</script>

<style scoped>
</style>