import { useQuery, useMutation } from '@tanstack/vue-query';
import { keepPreviousData } from '@tanstack/vue-query';
import type { Ref } from 'vue';
import { NEWS_URL } from '@/constants/apiUrl';
import {
  fetchNewsDetail,
  fetchNewsPrivateList,
  putNews,
  fetchNewsPrivateCheck,
  type NewsEditParams,
  type NewsPrivateCheckParams,
} from '@/services/news.service';

export const useNewsDetail = (idx: Ref<number>, options?: { staleTime?: number }) =>
  useQuery({
    queryKey: [`${NEWS_URL}/{idx}`, idx],
    queryFn: () => fetchNewsDetail(idx.value),
    placeholderData: keepPreviousData,
    staleTime: options?.staleTime ?? 0,
    refetchOnMount: 'always',
  });

export const useNewsEdit = () =>
  useMutation({ mutationFn: (params: NewsEditParams) => putNews(params) });

export const useNewsPrivateCheck = () =>
  useMutation({
    mutationFn: (params: NewsPrivateCheckParams) => fetchNewsPrivateCheck(params),
  });

export const useNewsPrivateList = () =>
  useQuery({
    queryKey: [`${NEWS_URL}/private`],
    queryFn: fetchNewsPrivateList,
    staleTime: 30000,
  });
