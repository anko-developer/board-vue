import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAuthStore = defineStore(
  'auth',
  () => {
    const accessToken = ref<string | null>(null);
    const refreshToken = ref<string | null>(null);
    const tokenExpiresAt = ref<number | null>(null);
    const roles = ref<string[]>([]);
    const userId = ref<string | null>(null);
    const isAuthenticated = ref(false);

    function setAuth(params: {
      accessToken: string;
      refreshToken: string;
      expiresIn: number;
      roles: string[];
      userId?: string;
    }) {
      accessToken.value = params.accessToken;
      refreshToken.value = params.refreshToken;
      tokenExpiresAt.value = Date.now() + params.expiresIn * 1000;
      roles.value = params.roles;
      userId.value = params.userId ?? null;
      isAuthenticated.value = true;
    }

    function clearAuth() {
      accessToken.value = null;
      refreshToken.value = null;
      tokenExpiresAt.value = null;
      roles.value = [];
      userId.value = null;
      isAuthenticated.value = false;
    }

    return {
      accessToken,
      refreshToken,
      tokenExpiresAt,
      roles,
      userId,
      isAuthenticated,
      setAuth,
      clearAuth,
    };
  },
  {
    persist: {
      storage: sessionStorage,
    },
  }
);
