<template>
  <div id="base-hos">
    <IndexHead />
    <div class="content-no-footer flex justify-center">
      <div class="pt-20">
        <Icon404 />
        <HomeAndBackButton />
      </div>
    </div>
    <ZzjFooter />
  </div>
</template>

<script setup>
import { IndexHead, ZzjFooter, Icon404, HomeAndBackButton } from '@/components'

defineOptions({
  name: 'Fallback404',
  meta: {
    hideInTab: true,
    title: '404页面',
  },
})
</script>

<style scoped>
</style>