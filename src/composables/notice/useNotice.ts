import { useQuery, useMutation } from '@tanstack/vue-query';
import { keepPreviousData } from '@tanstack/vue-query';
import type { Ref } from 'vue';
import { NOTICE_URL } from '@/constants/apiUrl';
import {
  fetchNoticeList,
  postNotice,
  deleteNotice,
  type NoticeListParams,
  type NoticeWriteParams,
} from '@/services/notice.service';

export const useNoticeList = (params: Ref<NoticeListParams>) =>
  useQuery({
    queryKey: [NOTICE_URL, params],
    queryFn: () => fetchNoticeList(params.value),
    placeholderData: keepPreviousData,
  });

export const useNoticeWrite = () =>
  useMutation({ mutationFn: (params: NoticeWriteParams) => postNotice(params) });

export const useNoticeDelete = () =>
  useMutation({ mutationFn: (idx: number) => deleteNotice(idx) });
