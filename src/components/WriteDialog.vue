<script setup lang="ts">
import { ref } from 'vue';
import {
  DialogRoot,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
} from 'reka-ui';
import RichTextEditor from '@/components/editor/RichTextEditor.vue';

defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  close: [];
  submit: [formData: { title: string; content: string }];
}>();

const formData = ref({ title: '', content: '' });

function handleSubmit() {
  if (formData.value.title.trim() === '') {
    alert('제목을 입력해주세요.');
    return;
  }
  if (formData.value.content.replace(/<[^>]*>/g, '').trim() === '') {
    alert('내용을 입력해주세요.');
    return;
  }
  emit('submit', { ...formData.value });
  formData.value = { title: '', content: '' };
  emit('close');
}
</script>

<template>
  <DialogRoot :open="open" @update:open="(v) => !v && $emit('close')">
    <DialogPortal>
      <DialogOverlay class="fixed inset-0 bg-black/50 z-50" />
      <DialogContent
        class="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-lg shadow-xl w-full max-w-[700px] max-h-[90vh] overflow-y-auto"
      >
        <div class="p-6">
          <DialogTitle class="text-lg font-semibold mb-4">게시물 작성</DialogTitle>
          <input
            v-model="formData.title"
            type="text"
            placeholder="제목을 입력해주세요."
            class="w-full px-3 py-2 border border-gray-400 rounded text-sm mb-3"
          />
          <RichTextEditor v-model="formData.content" />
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
              저장
            </button>
          </div>
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
