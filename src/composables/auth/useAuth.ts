import { useMutation } from '@tanstack/vue-query';
import {
  fetchLogin,
  fetchLogout,
  fetchRefresh,
  fetchRegister,
  type LoginParams,
  type LogoutParams,
  type RefreshParams,
  type RegisterParams,
} from '@/services/auth.service';

export const useLoginMutation = () =>
  useMutation({ mutationFn: (params: LoginParams) => fetchLogin(params) });

export const useLogoutMutation = () =>
  useMutation({ mutationFn: (params: LogoutParams) => fetchLogout(params) });

export const useRefreshMutation = () =>
  useMutation({ mutationFn: (params: RefreshParams) => fetchRefresh(params) });

export const useRegisterMutation = () =>
  useMutation({ mutationFn: (params: RegisterParams) => fetchRegister(params) });
