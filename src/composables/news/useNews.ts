import { useQuery, useMutation } from '@tanstack/vue-query';
import { keepPreviousData } from '@tanstack/vue-query';
import type { Ref } from 'vue';
import { NEWS_URL } from '@/constants/apiUrl';
import {
  fetchNewsList,
  postNews,
  deleteNews,
  type NewsListParams,
  type NewsWriteParams,
} from '@/services/news.service';

export const useNewsList = (params: Ref<NewsListParams>) =>
  useQuery({
    queryKey: [NEWS_URL, params],
    queryFn: () => fetchNewsList(params.value),
    placeholderData: keepPreviousData,
  });

export const useNewsWrite = () =>
  useMutation({ mutationFn: (params: NewsWriteParams) => postNews(params) });

export const useNewsDelete = () =>
  useMutation({ mutationFn: (idx: number) => deleteNews(idx) });
