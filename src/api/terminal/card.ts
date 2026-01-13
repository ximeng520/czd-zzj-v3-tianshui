import { request } from "@/utils";

export function getUserCardInfo(userCardInfo: Partial<UserCardInfo>) {
  return request.post<UserCardInfo>("/card/query", userCardInfo);
}

export function reg(userCardInfo: UserCardInfo) {
  return request.post<UserCardInfo>("/card/reg", userCardInfo);
}