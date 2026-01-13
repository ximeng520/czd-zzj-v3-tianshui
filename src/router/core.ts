import type { RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  {
    path: "/:pathMatch(.*)*",
    redirect: "/404",
  },
  {
    path: "/",
    name: "index",
    component: () => import("@/views/hos/face/index.vue"),
  },
  {
    path: "/check",
    name: "login",
    component: () => import("@/views/core/auth/login.vue"),
  },
  {
    path: "/404",
    name: "404",
    component: () => import("@/views/core/common/Fallback404.vue"),
  },
];

export default routes;
