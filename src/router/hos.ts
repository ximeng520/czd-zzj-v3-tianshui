import type { RouteRecordRaw } from "vue-router";

type metaPath = {
  hideInTab?: boolean;
  title: string;
};
const pathView: Record<
  string,
  {
    meta: metaPath;
    name: string;
  }
> = import.meta.glob("/src/views/hos/**/*.vue", {
  eager: true,
  import: "default",
});
const components = import.meta.glob("/src/views/hos/**/*.vue");
const routeAutos: RouteRecordRaw[] = Object.entries(pathView).map(
  ([path, { meta = { title: "" }, name }]) => {
    const component = components[path];
    path = path.replace("src/views/", "").replace(".vue", "");
    return {
      component,
      meta,
      name,
      path,
    } as RouteRecordRaw;
  }
);
// 新增动态路由整合方法
function getRouteForAuto(routeAutos: RouteRecordRaw[]) {
  const aa: { [key: string]: RouteRecordRaw[] } = {};
  routeAutos.forEach((item) => {
    const path = item.path;
    let pathKey = path.substring(1, path.lastIndexOf("/")).split("/").join("-");
    pathKey = pathKey === "hos" || pathKey === "hos-index" ? "hos" : pathKey;
    if (!aa[pathKey]) {
      aa[pathKey] = [];
    }
    aa[pathKey]?.push(item);
  });
  const aArray: RouteRecordRaw[] = [];
  Object.keys(aa).forEach((key) => {
    const indexRoute = <RouteRecordRaw>aa[key]?.find((item) => {
      return <string>item.path === "/hos/index"
        ? true
        : (<string>item.path).includes("index");
    });
    const indexRouteChild = <RouteRecordRaw[]>aa[key]?.filter((item) => {
      return <string>item.path === "/hos/index/index"
        ? true
        : !(<string>item.path).includes("index");
    });
    // indexRoute['children']! = indexRouteChild.map(item=>({...item ,path: (item.path).substring((item.path).lastIndexOf("/")+1)}));
    console.log("indexRouteChild", indexRouteChild);
    indexRoute.children = indexRouteChild;
    aArray.push(indexRoute);
  });
  return aArray;
}
const dyRouteAutos = getRouteForAuto(routeAutos);

export default dyRouteAutos;
