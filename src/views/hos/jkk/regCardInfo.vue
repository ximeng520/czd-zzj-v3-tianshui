<template>
  <div class="content-no-footer">
    <BodyTitle bodyTitle="个人建档信息确认" :initialSeconds="1800" />
    <div class="content-form w-full mt-5">
      <div class="bg-[rgba(245,245,245,0.3)] rounded-2xl shadow-lg px-8 py-10">
        <el-form :model="userCardInfo">
          <el-form-item label="姓名" prop="name">
            <template #label="{ label }">
              <span class="text-all-justify text-5xl font-bold">{{
                label
              }}</span>
            </template>
            <el-input
              v-model="userCardInfo.bfXm"
              placeholder="请输入姓名"
              @click="DwUtil.Show()"
              @blur="DwUtil.Hide()"
            />
          </el-form-item>
          <el-form-item label="性别" prop="gender">
            <template #label="{ label }">
              <span class="text-all-justify text-5xl font-bold">{{
                label
              }}</span>
            </template>
            <el-select v-model="userCardInfo.sex" placeholder="请输入性别">
              <el-option label="男" value="1" />
              <el-option label="女" value="2" />
            </el-select>
          </el-form-item>

          <el-form-item label="民族" prop="nation">
            <template #label="{ label }">
              <span class="text-all-justify text-5xl font-bold">{{
                label
              }}</span>
            </template>
            <el-select
              v-model="userCardInfo.nation"
              filterable
              :options="dictNatyOptions"
              :props="{ value: 'dictValue', label: 'dictLabel' }"
              placeholder="请选择民族"
              @click="DwUtil.Show()"
              @blur="DwUtil.Hide()"
            >
            </el-select>
          </el-form-item>

          <el-form-item label="联系电话" prop="phone">
            <template #label="{ label }">
              <span class="text-all-justify text-5xl font-bold">{{
                label
              }}</span>
            </template>
            <el-input
              v-model="userCardInfo.brPhone"
              placeholder="请输入联系电话"
              @click="DwUtil.Show('en26_num_hw')"
              @blur="DwUtil.Hide()"
            />
          </el-form-item>
          <el-form-item label="身份证号" prop="idCard">
            <template #label="{ label }">
              <span class="text-all-justify text-5xl font-bold">{{
                label
              }}</span>
            </template>
            <el-input
              v-model="userCardInfo.brSfz"
              placeholder="请输入身份证号"
              @click="DwUtil.Show()"
              @blur="DwUtil.Hide()"
            />
          </el-form-item>

          <el-form-item label="地址" prop="address">
            <template #label="{ label }">
              <span class="text-all-justify text-5xl font-bold">{{
                label
              }}</span>
            </template>
            <el-input
              v-model="userCardInfo.address"
              placeholder="请输入地址"
              @click="DwUtil.Show()"
              @blur="DwUtil.Hide()"
            />
          </el-form-item>
          <div class="py-3">
            <TwoButton
              :isShowCancel="false"
              :confirmText="'确认建档'"
              @confirm="onSubmit"
            />
          </div>
        </el-form>
      </div>
    </div>
    <HomeAndBackButton />
  </div>
  <AlertMessage v-model:dialog-visible="dialogVisible" :message="message"/>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useTerminalStore } from "@/stores/terminal";
import { BodyTitle, HomeAndBackButton, TwoButton, AlertMessage } from "@/components";
import { getDictList, reg } from "@/api";
import router from "@/router";
import { DwUtil } from "@/utils";
const dictNatyOptions = ref([]);
const dialogVisible = ref(false);
const message = ref("");

defineOptions({
  name: "HosJkkRegCardInfo",
  meta: {
    hideInTab: true,
    title: "个人建档信息确认",
  },
});

const { userCardInfo, updateUserCardInfo } = useTerminalStore();

function onSubmit() {
  reg(userCardInfo)
    .then((res) => {
      updateUserCardInfo(res as UserCardInfo);
      router.push({
        path: "/hos/common/printMsg",
        query: {
          businessType: "01",
          success: "true",
          title: "电子健康卡注册",
          message: "电子健康卡注册成功",
        },
      });
    })
    .catch((err) => {
      console.log(err);
      dialogVisible.value = true;
      message.value = err.message || "建档失败，请重试";
    });
}

onMounted(async () => {
  const dictNatyList = await getDictList("his_zy_naty");
  dictNatyOptions.value = dictNatyList || [];
  updateUserCardInfo(
    Object.assign(userCardInfo, {
      sex: userCardInfo.sex || "男",
      nation: userCardInfo.nation || "汉族",
    })
  );
});
onUnmounted(() => {
  DwUtil.Hide();
});
</script>

<style scoped>
.content-form .text-all-justify {
  width: 100%;
  text-align: justify;
  text-align-last: justify;
}

:deep(.content-form .el-form-item) {
  margin-bottom: 30px !important;
}

:deep(.content-form .el-input),
:deep(.content-form .el-form-item__content) {
  outline: 2px solid #509bec !important;
  border-radius: 15px !important;
}

:deep(.content-form .el-select__wrapper) {
  border-radius: 15px !important;
  border: none !important;
  /* outline: none !important; */
}

:deep(.content-form .el-form-item__label) {
  width: 23% !important;
  height: 90px !important;
  display: flex;
  align-items: center;
}

:deep(.content-form .el-select__selected-item),
:deep(.content-form .el-select__selection),
:deep(.content-form .el-select),
:deep(.content-form .el-select__wrapper),
:deep(.content-form .el-input__inner),
:deep(.content-form .el-input__wrapper),
:deep(.content-form .el-select__input),
:deep(.el-select-dropdown__item) {
  width: 100% !important;
  height: 90px !important;
  line-height: 90px !important;
  font-size: 48px !important;
  border-radius: 15px !important;
  padding: 0 20px !important;
  border: none !important;
  outline: none !important;
}

:deep(.content-form .el-select__suffix .el-select__icon) {
  font-size: 48px !important;
}

:deep(.content-form .el-select__selected-item),
:deep(.el-select-dropdown__item) {
  padding: 0 40px !important;
}

:deep(.content-form .el-select__selection),
:deep(.content-form .el-select),
:deep(.content-form .el-select__input),
:deep(.content-form .el-select__wrapper) {
  padding: 0 0 !important;
}
</style>

<style>
.el-select-dropdown__wrap {
  max-height: 27vh !important;
}

.el-select-dropdown__empty,
.el-select-dropdown__item {
  width: 100% !important;
  height: 90px !important;
  line-height: 90px !important;
  font-size: 48px !important;
  border-radius: 15px !important;
  padding: 0 20px !important;
}
</style>
