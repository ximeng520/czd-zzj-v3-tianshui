<!-- eslint-disable n/no-extraneous-import -->
<script setup lang="ts">
import ZzjNav from "./ZzjNnv.vue";

defineOptions({
  name: "IndexHead",
});
</script>

<template>
  <div class="banner">
    <ZzjNav />
    <div class="banner-bg w-full shadow-lg overflow-hidden rounded-2xl">
      <img
        src="@/assets/hos/bg/index_banner.jpg"
        alt=""
        class="w-full h-full"
      />
    </div>
  </div>
</template>

<style scoped>
  .banner-bg{
    height: calc(100vh * 0.3);
  }
</style>
