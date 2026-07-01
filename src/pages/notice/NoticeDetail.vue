<script setup lang="ts">
import { computed, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import dayjs from 'dayjs';
import { useNoticeDetail, useNoticePrivateList } from '@/composables/notice/useNoticeDetail';
import { useVerifyPasswordStore } from '@/stores/verifyPasswordStore';

const router = useRouter();
const route = useRoute();
const id = computed(() => Number(route.params.id));
const beforePage = route.query.page as string | undefined;

const { data, isLoading, isError } = useNoticeDetail(id);
const { data: privateListData } = useNoticePrivateList();
const verifyStore = useVerifyPasswordStore();

watch(
  privateListData,
  (list) => {
    if (!list) return;
    const isPrivate = list.data.some((item) => item.idx === id.value);
    if (isPrivate && !verifyStore.isVerify('notice', id.value)) {
      router.push('/notice');
    }
  },
  { immediate: true }
);

const content = computed(() =>
  data.value?.data?.content?.replace(/\\"/g, '"') ?? ''
);

function handleClickDelete() {
  if (confirm('글을 정말 삭제하시겠습니까?')) {
    router.push({
      path: `/notice`,
      query: { page: beforePage },
      state: { deletedId: String(id.value) },
    });
  }
}

function handleClickEdit() {
  router.push({
    path: '/notice/edit',
    query: { page: beforePage },
    state: { id: String(id.value) },
  });
}
</script>

<template>
  <div v-if="isLoading">로딩 중 입니다.</div>
  <div v-else-if="isError">Error</div>
  <div v-else-if="!data?.data?.content">No data</div>
  <template v-else>
    <div class="border-b border-gray-400 pb-[12px] mb-[20px]">
      <div class="flex justify-between">
        <h2 class="text-xl font-semibold flex items-center">{{ data.data.title }}</h2>
        <div class="flex gap-[10px]">
          <button
            class="px-4 py-2 text-sm hover:bg-gray-50 rounded"
            @click="handleClickEdit"
          >
            수정
          </button>
          <button
            class="px-4 py-2 text-sm hover:bg-gray-50 rounded"
            @click="handleClickDelete"
          >
            삭제
          </button>
        </div>
      </div>
      <p class="text-sm text-gray-600 mt-1">
        {{ dayjs(data.data.regDate).format('YYYY.MM.DD') }}
      </p>
    </div>
    <div
      class="overflow-hidden prose prose-sm max-w-none"
      v-html="content"
    />
    <div class="flex justify-center mt-[30px]">
      <button
        class="px-6 py-3 border border-gray-400 rounded text-sm hover:bg-gray-50"
        @click="router.push(`/notice?page=${beforePage ?? 1}`)"
      >
        목록으로
      </button>
    </div>
  </template>
</template>
