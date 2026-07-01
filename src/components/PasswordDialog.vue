<script setup lang="ts">
import { ref } from 'vue';
import {
  DialogRoot,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
} from 'reka-ui';

const props = defineProps<{
  open: boolean;
  selectIdx: number;
}>();

const emit = defineEmits<{
  close: [];
  submit: [pwd: string, selectIdx: number];
}>();

const pwd = ref('');

function handleSubmit() {
  if (pwd.value.trim() === '') {
    alert('비밀번호를 입력해주세요.');
    return;
  }
  emit('submit', pwd.value, props.selectIdx);
  pwd.value = '';
  emit('close');
}
</script>

<template>
  <DialogRoot :open="open" @update:open="(v) => !v && $emit('close')">
    <DialogPortal>
      <DialogOverlay class="fixed inset-0 bg-black/50 z-50" />
      <DialogContent
        class="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-lg shadow-xl w-[300px]"
      >
        <div class="p-6">
          <DialogTitle class="text-lg font-semibold mb-4">비밀번호 확인</DialogTitle>
          <input
            v-model="pwd"
            type="password"
            placeholder="비밀번호를 입력해주세요."
            class="w-full px-3 py-2 border border-gray-400 rounded text-sm"
            @keyup.enter="handleSubmit"
          />
          <div class="flex justify-end gap-2 mt-6">
            <button
              class="px-6 py-3 border border-gray-400 rounded text-sm hover:bg-gray-50"
              @click="$emit('close')"
            >
              취소
            </button>
            <button
              class="px-6 py-3 border border-gray-400 rounded text-sm hover:bg-gray-50"
              @click="handleSubmit"
            >
              확인
            </button>
          </div>
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
