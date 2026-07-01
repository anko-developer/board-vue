import { apiClient } from '@/api/client';
import { NOTICE_URL } from '@/constants/apiUrl';

export interface NoticeListParams {
  page?: number;
  limit?: number;
  search?: string;
  type?: string;
}

export interface NoticeItem {
  idx: number;
  title: string;
  content: string;
  regDate: string;
  isPrivate: string;
}

export interface NoticeListResponse {
  status: string;
  data: NoticeItem[];
  total: number;
}

export interface NoticeDetailResponse {
  status: string;
  data: {
    idx: number;
    title: string;
    content: string;
    regDate: string;
  };
}

export interface NoticePrivateCheckParams {
  idx: number;
  pwd: string;
}

export interface NoticePrivateCheckResponse {
  result: string;
}

export interface NoticeWriteParams {
  title: string;
  content: string;
}

export interface NoticeWriteResponse {
  status: string;
  message: string;
  data: { idx: number };
}

export interface NoticeEditParams {
  idx: number;
  title: string;
  content: string;
}

export interface NoticeEditResponse {
  status: string;
  message: string;
}

export interface NoticeDeleteResponse {
  status: string;
  message: string;
}

export interface NoticePrivateListResponse {
  status: string;
  data: { idx: number }[];
}

const BASE = NOTICE_URL;

export const fetchNoticeList = async (params?: NoticeListParams): Promise<NoticeListResponse> => {
  const { data } = await apiClient().get(BASE, { params });
  return data;
};

export const fetchNoticeDetail = async (idx: number): Promise<NoticeDetailResponse> => {
  const { data } = await apiClient().get(`${BASE}/${idx}`);
  return data;
};

export const fetchNoticePrivateCheck = async (
  params: NoticePrivateCheckParams
): Promise<NoticePrivateCheckResponse> => {
  const { data } = await apiClient().post(`${BASE}/${params.idx}/private-check`, {
    pwd: params.pwd,
  });
  return data;
};

export const fetchNoticePrivateList = async (): Promise<NoticePrivateListResponse> => {
  const { data } = await apiClient().get(`${BASE}/private`);
  return data;
};

export const postNotice = async (params: NoticeWriteParams): Promise<NoticeWriteResponse> => {
  const { data } = await apiClient().post(BASE, params);
  return data;
};

export const putNotice = async (params: NoticeEditParams): Promise<NoticeEditResponse> => {
  const { idx, ...body } = params;
  const { data } = await apiClient().put(`${BASE}/${idx}`, body);
  return data;
};

export const deleteNotice = async (idx: number): Promise<NoticeDeleteResponse> => {
  const { data } = await apiClient().delete(`${BASE}/${idx}`);
  return data;
};
