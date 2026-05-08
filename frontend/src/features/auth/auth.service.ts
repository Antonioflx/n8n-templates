import { api } from "@/lib/service/api";
import type { LoginSchema } from "./login/zod";

export type AuthTokensDto = { accessToken: string };
export type MeDto = { sub: string; email: string };

export const authService = {
  login: (dto: LoginSchema) => api.post<AuthTokensDto>("/auth/login", dto),
  logout: () => api.post<void>("/auth/logout"),
  refresh: () => api.post<AuthTokensDto>("/auth/refresh"),
  me: () => api.get<MeDto>("/auth/me"),
};
