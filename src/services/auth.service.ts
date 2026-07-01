import { apiClient } from '@/api/client';

export interface LoginParams {
  userId: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  roles: string[];
  userId: string;
}

export interface LogoutParams {
  refreshToken: string;
}

export interface LogoutResponse {
  status: string;
  message: string;
}

export interface RefreshParams {
  refreshToken: string | null;
}

export interface RefreshResponse {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
}

export interface RegisterParams {
  userId: string;
  password: string;
  nickname: string;
}

export interface RegisterResponse {
  status: string;
  message: string;
  data: string;
}

export const fetchLogin = async (params: LoginParams): Promise<LoginResponse> => {
  const { data } = await apiClient().post('/auth/login', params);
  return data;
};

export const fetchLogout = async (params: LogoutParams): Promise<LogoutResponse> => {
  const { data } = await apiClient().post('/auth/logout', params);
  return data;
};

export const fetchRefresh = async (params: RefreshParams): Promise<RefreshResponse> => {
  const { data } = await apiClient().post('/auth/refresh', params);
  return data;
};

export const fetchRegister = async (params: RegisterParams): Promise<RegisterResponse> => {
  const { data } = await apiClient().post('/auth/register', params);
  return data;
};
