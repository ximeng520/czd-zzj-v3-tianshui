import { request } from "@/utils";

export function login<T>(loginParams: LoginParams) {
  return request.post<T>(
    "/terminal/login",
    loginParams
  );
}

export function loginOut() {
  return request.get(
    "/terminal/loginOut",
  );
}

export function getTerminalInfo() {
  return request.get("/terminal/info");
}
