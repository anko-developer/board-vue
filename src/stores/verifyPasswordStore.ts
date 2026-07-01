import { defineStore } from 'pinia';
import { ref } from 'vue';

export type BoardType = 'notice' | 'news';

export const useVerifyPasswordStore = defineStore(
  'verifyPassword',
  () => {
    const noticeVerifyIds = ref<number[]>([]);
    const newsVerifyIds = ref<number[]>([]);

    function addVerifyIdx(boardType: BoardType, idx: number) {
      const ids = boardType === 'notice' ? noticeVerifyIds : newsVerifyIds;
      if (!ids.value.includes(idx)) {
        ids.value = [...ids.value, idx];
      }
    }

    function isVerify(boardType: BoardType, idx: number): boolean {
      const ids = boardType === 'notice' ? noticeVerifyIds : newsVerifyIds;
      return ids.value.includes(idx);
    }

    return { noticeVerifyIds, newsVerifyIds, addVerifyIdx, isVerify };
  },
  {
    persist: {
      storage: sessionStorage,
    },
  }
);
