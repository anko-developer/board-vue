import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean;
    allowedRoles?: string[];
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    component: () => import('@/pages/login/Login.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/',
    component: () => import('@/components/layouts/Layout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: '/main',
      },
      {
        path: 'main',
        component: () => import('@/pages/main/Main.vue'),
      },
      {
        path: 'notice',
        component: () => import('@/pages/notice/Notice.vue'),
        meta: {
          requiresAuth: true,
          allowedRoles: ['ROLE_ADMIN', 'ROLE_NOTICE_USER'],
        },
      },
      {
        path: 'notice/edit',
        component: () => import('@/pages/notice/NoticeEdit.vue'),
        meta: {
          requiresAuth: true,
          allowedRoles: ['ROLE_ADMIN', 'ROLE_NOTICE_USER'],
        },
      },
      {
        path: 'notice/:id',
        component: () => import('@/pages/notice/NoticeDetail.vue'),
        meta: {
          requiresAuth: true,
          allowedRoles: ['ROLE_ADMIN', 'ROLE_NOTICE_USER'],
        },
      },
      {
        path: 'news',
        component: () => import('@/pages/news/News.vue'),
        meta: {
          requiresAuth: true,
          allowedRoles: ['ROLE_ADMIN', 'ROLE_NEWS_USER'],
        },
      },
      {
        path: 'news/edit',
        component: () => import('@/pages/news/NewsEdit.vue'),
        meta: {
          requiresAuth: true,
          allowedRoles: ['ROLE_ADMIN', 'ROLE_NEWS_USER'],
        },
      },
      {
        path: 'news/:id',
        component: () => import('@/pages/news/NewsDetail.vue'),
        meta: {
          requiresAuth: true,
          allowedRoles: ['ROLE_ADMIN', 'ROLE_NEWS_USER'],
        },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to) => {
  const auth = useAuthStore();

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return '/login';
  }

  if (to.meta.allowedRoles && !auth.roles.includes('ROLE_ADMIN')) {
    const hasRole = to.meta.allowedRoles.some((r) => auth.roles.includes(r));
    if (!hasRole) return '/main';
  }
});

export default router;
