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
  name: 'HosMoreIndex',
  meta: {
    hideInTab: true,
    title: '首页更多',
  },
})
</script>

<style scoped>
</style>