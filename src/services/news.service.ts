import { apiClient } from '@/api/client';
import { NEWS_URL } from '@/constants/apiUrl';

export interface NewsListParams {
  page?: number;
  limit?: number;
  search?: string;
  type?: string;
}

export interface NewsItem {
  idx: number;
  title: string;
  content: string;
  regDate: string;
  isPrivate: string;
}

export interface NewsListResponse {
  status: string;
  data: NewsItem[];
  total: number;
}

export interface NewsDetailResponse {
  status: string;
  data: {
    idx: number;
    title: string;
    content: string;
    regDate: string;
  };
}

export interface NewsPrivateCheckParams {
  idx: number;
  pwd: string;
}

export interface NewsPrivateCheckResponse {
  result: string;
}

export interface NewsWriteParams {
  title: string;
  content: string;
}

export interface NewsWriteResponse {
  status: string;
  message: string;
  data: { idx: number };
}

export interface NewsEditParams {
  idx: number;
  title: string;
  content: string;
}

export interface NewsEditResponse {
  status: string;
  message: string;
}

export interface NewsDeleteResponse {
  status: string;
  message: string;
}

export interface NewsPrivateListResponse {
  status: string;
  data: { idx: number }[];
}

const BASE = NEWS_URL;

export const fetchNewsList = async (params?: NewsListParams): Promise<NewsListResponse> => {
  const { data } = await apiClient().get(BASE, { params });
  return data;
};

export const fetchNewsDetail = async (idx: number): Promise<NewsDetailResponse> => {
  const { data } = await apiClient().get(`${BASE}/${idx}`);
  return data;
};

export const fetchNewsPrivateCheck = async (
  params: NewsPrivateCheckParams
): Promise<NewsPrivateCheckResponse> => {
  const { data } = await apiClient().post(`${BASE}/${params.idx}/private-check`, {
    pwd: params.pwd,
  });
  return data;
};

export const fetchNewsPrivateList = async (): Promise<NewsPrivateListResponse> => {
  const { data } = await apiClient().get(`${BASE}/private`);
  return data;
};

export const postNews = async (params: NewsWriteParams): Promise<NewsWriteResponse> => {
  const { data } = await apiClient().post(BASE, params);
  return data;
};

export const putNews = async (params: NewsEditParams): Promise<NewsEditResponse> => {
  const { idx, ...body } = params;
  const { data } = await apiClient().put(`${BASE}/${idx}`, body);
  return data;
};

export const deleteNews = async (idx: number): Promise<NewsDeleteResponse> => {
  const { data } = await apiClient().delete(`${BASE}/${idx}`);
  return data;
};
