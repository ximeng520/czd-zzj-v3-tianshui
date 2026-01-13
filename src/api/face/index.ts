import { request } from "@/utils";

export function getCardZyInfo(userCardInfo: Partial<UserCardInfo>) {
  return request.post<UserCardInfo>("/tsey/getZyxx", userCardInfo);
}
