import { useQuery, useMutation } from '@tanstack/vue-query';
import { keepPreviousData } from '@tanstack/vue-query';
import type { Ref } from 'vue';
import { NOTICE_URL } from '@/constants/apiUrl';
import {
  fetchNoticeDetail,
  fetchNoticePrivateList,
  putNotice,
  fetchNoticePrivateCheck,
  type NoticeEditParams,
  type NoticePrivateCheckParams,
} from '@/services/notice.service';

export const useNoticeDetail = (idx: Ref<number>, options?: { staleTime?: number }) =>
  useQuery({
    queryKey: [`${NOTICE_URL}/{idx}`, idx],
    queryFn: () => fetchNoticeDetail(idx.value),
    placeholderData: keepPreviousData,
    staleTime: options?.staleTime ?? 0,
    refetchOnMount: 'always',
  });

export const useNoticeEdit = () =>
  useMutation({ mutationFn: (params: NoticeEditParams) => putNotice(params) });

export const useNoticePrivateCheck = () =>
  useMutation({
    mutationFn: (params: NoticePrivateCheckParams) => fetchNoticePrivateCheck(params),
  });

export const useNoticePrivateList = () =>
  useQuery({
    queryKey: [`${NOTICE_URL}/private`],
    queryFn: fetchNoticePrivateList,
    staleTime: 30000,
  });
