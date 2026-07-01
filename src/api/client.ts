import axios, { type AxiosInstance, type ResponseType } from 'axios';
import qs from 'qs';
import { useAuthStore } from '@/stores/authStore';
import router from '@/router';
import { AUTH_REFRESH_URL } from '@/constants/apiUrl';

type ApiClientType = 'default' | 'long' | 'extra-long' | 'file';

const TIMEOUTS: Record<ApiClientType, number> = {
  default: 60 * 1000,
  long: 3 * 60 * 1000,
  'extra-long': 5 * 60 * 1000,
  file: 5 * 60 * 1000,
};

const instances = new Map<string, AxiosInstance>();

let refreshPromise: Promise<string> | null = null;

const createInstance = (type: ApiClientType, responseType?: ResponseType): AxiosInstance => {
  const instance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    responseType,
    timeout: TIMEOUTS[type],
    paramsSerializer: (params) => qs.stringify(params, { arrayFormat: 'repeat' }),
  });

  instance.interceptors.request.use((config) => {
    const auth = useAuthStore();
    if (auth.accessToken) {
      config.headers.Authorization = `Bearer ${auth.accessToken}`;
    }
    return config;
  });

  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      const auth = useAuthStore();

      if (
        error.response?.status === 401 &&
        !originalRequest._retry &&
        auth.refreshToken
      ) {
        originalRequest._retry = true;

        try {
          if (!refreshPromise) {
            refreshPromise = axios
              .post(`${import.meta.env.VITE_API_URL}${AUTH_REFRESH_URL}`, {
                refreshToken: auth.refreshToken,
              })
              .then(({ data }) => {
                const { accessToken: newAccessToken, expiresIn } = data;
                auth.setAuth({
                  accessToken: newAccessToken,
                  refreshToken: auth.refreshToken!,
                  expiresIn,
                  roles: auth.roles,
                  ...(auth.userId ? { userId: auth.userId } : {}),
                });
                return newAccessToken as string;
              })
              .finally(() => {
                refreshPromise = null;
              });
          }

          const newAccessToken = await refreshPromise;
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return instance(originalRequest);
        } catch (refreshError) {
          auth.clearAuth();
          router.push('/login');
          return Promise.reject(refreshError);
        }
      }

      return Promise.reject(error);
    }
  );

  return instance;
};

export const apiClient = (
  type: ApiClientType = 'default',
  responseType?: ResponseType,
): AxiosInstance => {
  const cacheKey = `${type}-${responseType ?? 'json'}`;
  if (!instances.has(cacheKey)) {
    instances.set(cacheKey, createInstance(type, responseType));
  }
  return instances.get(cacheKey)!;
};
