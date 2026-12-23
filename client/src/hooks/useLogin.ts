import { useMutation, useQueryClient } from '@tanstack/react-query';
import { login } from '../api/auth';
import { sessionQueryKey } from './useSession';

export function useLogin() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: login,
        onSuccess: (session) => {
            queryClient.setQueryData(sessionQueryKey, session);
        },
    });
}
