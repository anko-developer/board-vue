<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import BoardTable from '@/components/BoardTable.vue';
import BoardHeader from '@/components/BoardHeader.vue';
import SearchBar from '@/components/SearchBar.vue';
import WriteDialog from '@/components/WriteDialog.vue';
import PasswordDialog from '@/components/PasswordDialog.vue';
import { useNoticeList, useNoticeWrite, useNoticeDelete } from '@/composables/notice/useNotice';
import { useNoticePrivateCheck } from '@/composables/notice/useNoticeDetail';
import { useVerifyPasswordStore } from '@/stores/verifyPasswordStore';
import { PAGINATION_LIMIT } from '@/constants/pagination';
import type { BoardInfo } from '@/types/boardInfo';
import type { SearchOption } from '@/constants/search';

const router = useRouter();
const route = useRoute();
const verifyStore = useVerifyPasswordStore();

const beforePage = route.query.page as string | undefined;
const page = ref(beforePage ? Number(beforePage) : 1);
const searchInfo = ref<{ type: string; search: string }>({ type: 'All', search: '' });
const openWriteDialog = ref(false);
const openPasswordDialog = ref(false);
const selectIdx = ref<number | null>(null);

const params = computed(() => ({
  page: page.value,
  limit: PAGINATION_LIMIT,
  ...searchInfo.value,
}));

const { data, isLoading, isError, refetch } = useNoticeList(params);
const writeNotice = useNoticeWrite();
const privateCheck = useNoticePrivateCheck();
const deleteNotice = useNoticeDelete();

function handleRowClick(item: BoardInfo) {
  if (item.isPrivate === 'Y') {
    if (verifyStore.isVerify('notice', item.idx)) {
      router.push(`/notice/${item.idx}?page=${page.value}`);
    } else {
      selectIdx.value = item.idx;
      openPasswordDialog.value = true;
    }
  } else {
    router.push(`/notice/${item.idx}?page=${page.value}`);
  }
}

function handleChangePage(value: number) {
  page.value = value;
}

function handleClickSearch(info: { type: SearchOption; search: string }) {
  page.value = 1;
  searchInfo.value = info;
}

async function handleSubmitWrite(formData: { title: string; content: string }) {
  try {
    const response = await writeNotice.mutateAsync(formData);
    if (response.status === 'success') {
      refetch();
    }
  } catch (error) {
    console.error(error);
  }
}

async function handleSubmitPassword(pwd: string, idx: number) {
  try {
    const response = await privateCheck.mutateAsync({ idx, pwd });
    if (response.result === 'success') {
      verifyStore.addVerifyIdx('notice', idx);
      router.push(`/notice/${idx}?page=${page.value}`);
    } else {
      alert('비밀번호가 일치하지 않습니다.');
    }
  } catch (error) {
    console.error(error);
  }
}

async function handleClickDelete(idx: string) {
  try {
    const response = await deleteNotice.mutateAsync(Number(idx));
    if (response.status === 'success') {
      refetch();
    }
  } catch (error) {
    console.error(error);
  }
}

onMounted(() => {
  const deletedId = window.history.state?.deletedId as string | undefined;
  if (deletedId) {
    const { deletedId: _, ...rest } = window.history.state;
    window.history.replaceState(rest, '');
    handleClickDelete(deletedId);
  }
});
</script>

<template>
  <BoardHeader @click-dialog="openWriteDialog = true" />
  <BoardTable
    :data="data?.data ?? []"
    :is-loading="isLoading"
    :is-error="isError"
    :total="data?.total ?? 0"
    :current-page="page - 1"
    @click-row="handleRowClick"
    @change-page="handleChangePage"
  />
  <SearchBar @click-search="handleClickSearch" />
  <WriteDialog
    :key="openWriteDialog ? 'write-open' : 'write-close'"
    :open="openWriteDialog"
    @close="openWriteDialog = false"
    @submit="handleSubmitWrite"
  />
  <PasswordDialog
    :key="openPasswordDialog ? 'password-open' : 'password-close'"
    :open="openPasswordDialog"
    :select-idx="selectIdx ?? 0"
    @close="openPasswordDialog = false"
    @submit="handleSubmitPassword"
  />
</template>
