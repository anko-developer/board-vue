<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import dayjs from 'dayjs';
import RichTextEditor from '@/components/editor/RichTextEditor.vue';
import { useNoticeDetail, useNoticeEdit } from '@/composables/notice/useNoticeDetail';
import { editFormSchema, type EditFormErrors } from '@/schemas/editForm.schema';

const router = useRouter();
const route = useRoute();
const stateId = window.history.state?.id as string | undefined;
const beforePage = route.query.page as string | undefined;

const idx = computed(() => Number(stateId));
const { data: detailData } = useNoticeDetail(idx);
const editNotice = useNoticeEdit();

const editData = ref({
  idx: idx.value,
  title: '',
  content: '',
});

watch(
  () => detailData.value,
  (val) => {
    if (val?.data) {
      editData.value.title = val.data.title ?? '';
      editData.value.content = val.data.content?.replace(/\\"/g, '"') ?? '';
    }
  },
  { immediate: true }
);

async function handleSubmit() {
  const result = editFormSchema.safeParse({
    title: editData.value.title,
    content: editData.value.content,
  });

  if (!result.success) {
    const fieldErrors: EditFormErrors = {};
    result.error.issues.forEach((issue) => {
      const field = issue.path[0] as keyof EditFormErrors;
      if (!fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    });
    alert(Object.values(fieldErrors)[0]);
    return;
  }

  if (!confirm('수정하시겠습니까?')) return;

  try {
    const response = await editNotice.mutateAsync(editData.value);
    alert(response.message);
    if (response.status === 'success') {
      router.push(
        `/notice/${stateId}?currentTime=${dayjs().format('YYYYMMDDHHmmss')}&page=${beforePage}`
      );
    }
  } catch (error) {
    console.error(error);
  }
}

function handleClickCancel() {
  router.push(`/notice/${stateId}?page=${beforePage}`);
}
</script>

<template>
  <div class="border-b border-gray-400 pb-[12px] mb-[20px]">
    <input
      v-model="editData.title"
      type="text"
      placeholder="제목을 입력해주세요."
      class="w-full px-3 py-2 border border-gray-400 rounded text-sm"
    />
  </div>
  <RichTextEditor v-model="editData.content" />
  <div class="flex justify-center mt-[30px] gap-[10px]">
    <button
      class="px-6 py-3 border border-gray-400 rounded text-sm hover:bg-gray-50"
      @click="handleClickCancel"
    >
      취소
    </button>
    <button
      class="px-6 py-3 bg-gray-800 text-white rounded text-sm hover:bg-gray-700"
      @click="handleSubmit"
    >
      저장
    </button>
  </div>
</template>
