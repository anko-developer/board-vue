<script setup lang="ts">
import { computed } from 'vue';
import { Lock } from '@lucide/vue';
import dayjs from 'dayjs';
import type { BoardInfo } from '@/types/boardInfo';

const props = defineProps<{
  data: BoardInfo[];
  isLoading: boolean;
  isError: boolean;
  total: number;
  currentPage: number;
}>();

const emit = defineEmits<{
  clickRow: [item: BoardInfo];
  changePage: [value: number];
}>();

const pageCount = computed(() => Math.ceil(props.total / 10));

const boardData = computed(() =>
  props.data.map((item) => ({
    ...item,
    regDate: dayjs(item.regDate).format('YYYY.MM.DD'),
  }))
);

const pageNumbers = computed(() => {
  const total = pageCount.value;
  const current = props.currentPage + 1;
  const delta = 2;
  const range: number[] = [];
  for (
    let i = Math.max(1, current - delta);
    i <= Math.min(total, current + delta);
    i++
  ) {
    range.push(i);
  }
  return range;
});
</script>

<template>
  <table class="table-fixed w-full">
    <colgroup>
      <col class="w-[18%]" />
      <col class="w-auto" />
      <col class="w-[18%]" />
    </colgroup>
    <thead>
      <tr>
        <th
          class="px-[8px] py-[12px] bg-gray-100 border-t border-b border-t-black border-b-gray-200 font-bold"
        >
          번호
        </th>
        <th
          class="px-[8px] py-[12px] bg-gray-100 border-t border-b border-t-black border-b-gray-200 font-bold"
        >
          제목
        </th>
        <th
          class="px-[8px] py-[12px] bg-gray-100 border-t border-b border-t-black border-b-gray-200 font-bold"
        >
          날짜
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-if="isLoading">
        <td
          colspan="3"
          class="text-center py-[16px] h-[400px] xl:h-[240px]"
        >
          로딩 중...
        </td>
      </tr>
      <tr v-else-if="isError">
        <td
          colspan="3"
          class="text-center py-[16px] text-red-500 h-[400px] xl:h-[240px]"
        >
          에러 발생
        </td>
      </tr>
      <tr v-else-if="boardData.length === 0">
        <td colspan="3" class="text-center py-[16px] h-[570px]">
          게시물이 없습니다.
        </td>
      </tr>
      <template v-else>
        <tr
          v-for="(item, index) in boardData"
          :key="item.idx"
          class="cursor-pointer border-b border-gray-200"
          @click="emit('clickRow', item)"
        >
          <td class="px-[8px] py-[16px] font-normal text-gray-600 text-center">
            {{ total - (currentPage * 10 + index) }}
          </td>
          <td
            class="px-[8px] py-[16px] font-normal text-gray-600 text-left flex items-center gap-1"
          >
            <span class="truncate">{{ item.title }}</span>
            <Lock v-if="item.isPrivate === 'Y'" :size="16" />
          </td>
          <td class="px-[8px] py-[16px] font-normal text-gray-600 text-center">
            {{ item.regDate }}
          </td>
        </tr>
      </template>
    </tbody>
  </table>

  <div v-if="total > 0" class="flex items-center justify-center gap-1 mt-[16px]">
    <button
      class="px-3 py-1 rounded border border-gray-300 text-sm disabled:opacity-40"
      :disabled="currentPage + 1 <= 1"
      @click="emit('changePage', currentPage)"
    >
      이전
    </button>
    <button
      v-for="num in pageNumbers"
      :key="num"
      class="px-3 py-1 rounded border text-sm"
      :class="
        num === currentPage + 1
          ? 'bg-gray-800 text-white border-gray-800'
          : 'border-gray-300 hover:bg-gray-50'
      "
      @click="emit('changePage', num)"
    >
      {{ num }}
    </button>
    <button
      class="px-3 py-1 rounded border border-gray-300 text-sm disabled:opacity-40"
      :disabled="currentPage + 1 >= pageCount"
      @click="emit('changePage', currentPage + 2)"
    >
      다음
    </button>
  </div>
</template>
