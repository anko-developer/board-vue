<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';
import { useLoginMutation } from '@/composables/auth/useAuth';

const router = useRouter();
const auth = useAuthStore();
const login = useLoginMutation();

const formData = ref({ userId: '', password: '' });
const idError = ref('');
const passwordError = ref('');

function validate() {
  let isValid = true;
  if (formData.value.userId.length < 4) {
    idError.value = '아이디는 4자 이상이어야 합니다.';
    isValid = false;
  } else {
    idError.value = '';
  }
  if (formData.value.password.length < 4) {
    passwordError.value = '비밀번호는 4자 이상이어야 합니다.';
    isValid = false;
  } else {
    passwordError.value = '';
  }
  return isValid;
}

const notReady = () => alert('준비 중입니다.');

async function handleSubmit() {
  if (!validate()) return;
  try {
    const { accessToken, refreshToken, expiresIn, roles, userId } =
      await login.mutateAsync(formData.value);
    auth.setAuth({ accessToken, refreshToken, expiresIn, roles, userId });
    alert('로그인 성공');
    router.push('/main');
  } catch {
    alert('아이디 또는 비밀번호가 올바르지 않습니다.');
  }
}
</script>

<template>
  <div
    class="relative min-h-dvh flex items-center justify-center p-4 sm:p-8 before:content-[''] before:block before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(ellipse_at_50%_50%,hsl(210,100%,97%),hsl(0,0%,100%))] before:bg-no-repeat"
  >
    <div
      class="flex flex-col w-full p-8 gap-4 sm:max-w-[450px] border border-gray-200 rounded-lg shadow-md bg-white"
    >
      <h1 class="text-[clamp(2rem,10vw,2.15rem)] font-bold">Sign In</h1>

      <form class="flex flex-col w-full gap-4" @submit.prevent="handleSubmit">
        <div class="flex flex-col gap-1">
          <label for="userId" class="text-sm font-medium">User ID</label>
          <input
            id="userId"
            v-model="formData.userId"
            type="text"
            name="userId"
            placeholder="아이디를 입력해주세요."
            autocomplete="username"
            autofocus
            class="w-full px-3 py-2 border rounded text-sm"
            :class="idError ? 'border-red-500' : 'border-gray-300'"
          />
          <span v-if="idError" class="text-xs text-red-500">{{ idError }}</span>
        </div>

        <div class="flex flex-col gap-1">
          <label for="password" class="text-sm font-medium">Password</label>
          <input
            id="password"
            v-model="formData.password"
            type="password"
            name="password"
            placeholder="비밀번호를 입력해주세요."
            autocomplete="current-password"
            class="w-full px-3 py-2 border rounded text-sm"
            :class="passwordError ? 'border-red-500' : 'border-gray-300'"
          />
          <span v-if="passwordError" class="text-xs text-red-500">{{ passwordError }}</span>
        </div>

        <button
          type="submit"
          class="w-full py-2 bg-gray-800 text-white rounded text-sm hover:bg-gray-700"
        >
          Sign in
        </button>
      </form>

      <div class="flex items-center gap-2">
        <div class="flex-1 h-px bg-gray-200" />
        <span class="text-sm text-gray-400">or</span>
        <div class="flex-1 h-px bg-gray-200" />
      </div>

      <div class="flex flex-col gap-3">
        <button
          class="w-full py-2 border border-gray-300 rounded text-sm hover:bg-gray-50"
          @click="notReady"
        >
          구글 로그인
        </button>
        <button
          class="w-full py-2 border border-gray-300 rounded text-sm hover:bg-gray-50"
          @click="notReady"
        >
          페이스북 로그인
        </button>
        <p class="text-center text-sm">
          계정이 없으신가요?
          <button
            class="underline text-sm"
            type="button"
            @click="notReady"
          >
            회원가입
          </button>
        </p>
      </div>
    </div>
  </div>
</template>
