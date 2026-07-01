<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { Menu, X } from '@lucide/vue';
import { useAuthStore } from '@/stores/authStore';
import { useLogoutMutation } from '@/composables/auth/useAuth';

const router = useRouter();
const auth = useAuthStore();
const logout = useLogoutMutation();
const mobileOpen = ref(false);

const NAV_ITEMS = [
  {
    label: '공지사항',
    path: 'notice',
    allowedRoles: ['ROLE_ADMIN', 'ROLE_NOTICE_USER'],
  },
  {
    label: '뉴스',
    path: 'news',
    allowedRoles: ['ROLE_ADMIN', 'ROLE_NEWS_USER'],
  },
];

const visibleNavItems = NAV_ITEMS.filter((item) =>
  auth.roles.some((role) => item.allowedRoles.includes(role))
);

async function handleLogout() {
  if (confirm('로그아웃 하시겠습니까?')) {
    try {
      const response = await logout.mutateAsync({
        refreshToken: auth.refreshToken ?? '',
      });
      if (response.status === 'success') {
        alert(response.message);
        auth.clearAuth();
        router.push('/login');
      }
    } catch {
      auth.clearAuth();
      router.push('/login');
    }
  }
}
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-40 bg-white shadow-sm">
    <div class="flex items-center h-16 px-4">
      <button
        class="sm:hidden mr-4"
        @click="mobileOpen = !mobileOpen"
      >
        <Menu :size="24" />
      </button>

      <span
        class="hidden sm:block font-semibold text-lg cursor-pointer flex-1"
        @click="router.push('/main')"
      >
        Taeha papa
      </span>

      <nav class="hidden sm:flex items-center gap-2 flex-1">
        <button
          v-for="item in visibleNavItems"
          :key="item.path"
          class="px-4 py-2 text-sm hover:bg-gray-100 rounded"
          @click="router.push(`/${item.path}`)"
        >
          {{ item.label }}
        </button>
      </nav>

      <div v-if="auth.isAuthenticated" class="hidden sm:flex items-center gap-3">
        <span class="text-sm text-gray-600">"{{ auth.userId }}님 환영합니다."</span>
        <button
          class="px-4 py-2 text-sm hover:bg-gray-100 rounded"
          @click="handleLogout"
        >
          Logout
        </button>
      </div>
    </div>

    <div
      v-if="mobileOpen"
      class="sm:hidden fixed inset-0 z-50 bg-black/50"
      @click="mobileOpen = false"
    >
      <div
        class="absolute left-0 top-0 bottom-0 w-[160px] bg-white flex flex-col"
        @click.stop
      >
        <div
          class="flex items-center justify-between px-4 py-4 border-b"
        >
          <span
            class="font-semibold cursor-pointer"
            @click="router.push('/main'); mobileOpen = false"
          >
            Taeha papa
          </span>
          <button @click="mobileOpen = false"><X :size="20" /></button>
        </div>
        <nav class="flex flex-col">
          <button
            v-for="item in visibleNavItems"
            :key="item.path"
            class="px-4 py-3 text-sm text-left hover:bg-gray-100"
            @click="router.push(`/${item.path}`); mobileOpen = false"
          >
            {{ item.label }}
          </button>
        </nav>
      </div>
    </div>
  </header>
</template>
