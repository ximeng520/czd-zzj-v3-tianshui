<template>
  <div class="content-form bg-[rgb(245,245,245,0.5)] flex p-6 pt-0">
    <el-input
      v-model="innerSearchName"
      :placeholder="placeholder"
      :prefix-icon="Search"
      @click="DwUtil.Show()"
      @blur="DwUtil.Hide()"
      @input="handleInput"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { Common,DwUtil } from "@/utils";
import { Search } from '@element-plus/icons-vue'

const props = defineProps({
  placeholder: {
    type: String,
    default: '请输入你要检索信息',
  },
  searchName: {
    type: String,
    default: '',
  }
});

const emit = defineEmits<{
  (e: 'update:searchName', value: string): void
  (e: 'searchCallBack', value: string): void
}>()

// 内部状态
const innerSearchName = ref(props.searchName)

// 当用户输入时，触发 update 和回调
const handleInput = (value: string | null) => {
  const val = value ?? ''
  innerSearchName.value = val
  emit('update:searchName', val)
  // 防抖调用回调
  Common.throttle(() => {
    emit('searchCallBack', val)
  }, 500)()
}

// 监听外部 prop 变化（例如父组件重置搜索词）
watch(
  () => props.searchName,
  (newVal) => {
    if (newVal !== innerSearchName.value) {
      innerSearchName.value = newVal
    }
  }
)

defineOptions({
  name: "SearchName",
})
</script>

<style scoped>
/* 修改 input 内部 */
:deep(.el-input__wrapper) {
  height: 90px !important;
  line-height: 90px !important;
  font-size: 48px !important;
  border-radius: 15px !important;
  border: none !important;
  outline: 2px solid #509bec !important;
  box-shadow: none !important;
}

:deep(.el-input__inner) {
  height: 90px !important;
  line-height: 90px !important;
  font-size: 48px !important;
  border-radius: 15px !important;
}

/* 修改前缀图标 */
:deep(.el-input__prefix) {
  height: 90px !important;
  display: flex;
  align-items: center;
  justify-content: center;
}

:deep(.el-input__prefix i) {
  font-size: 48px !important;
}
</style>