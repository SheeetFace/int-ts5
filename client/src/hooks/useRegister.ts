import { useMutation, useQueryClient } from '@tanstack/react-query';
import { register } from '../api/auth';
import { sessionQueryKey } from './useSession';

export function useRegister() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: register,
    onSuccess: (session) => {
      queryClient.setQueryData(sessionQueryKey, session);
    },
  });
}
