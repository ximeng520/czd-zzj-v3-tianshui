import { request } from "@/utils";

export function getDutyDept(kssj: string) {
  return request.post("/gh/getDutyDept", { kssj });
}

export function getDoctor(data: any) {
  return request.post("/gh/getDoctor", data);
}


export function getDoctorTime(data: any) {
  return request.post("/gh/getDoctorTime", data);
}
