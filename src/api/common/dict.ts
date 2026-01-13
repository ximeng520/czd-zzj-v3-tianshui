import { request } from "@/utils";

export function getDictList(dictType: string) {
  return request.post("/dict/listByDictType", { dictType });
}