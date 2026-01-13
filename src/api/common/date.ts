import { request } from "@/utils";

export function getDateList(days: string = "7") {
  return request.post("/date/getDate", { days });
}
