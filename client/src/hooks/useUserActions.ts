import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { blockUsers, deleteUsers, deleteUnverified, unblockUsers } from '../api/users';
import { notify } from '../lib/notify';
import { sessionQueryKey } from './useSession';
import { usersQueryKey } from './useUsers';
import type { SessionUser } from '../api/auth';

export function useUserActions() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  function complete(affected: number, verb: string, selfAffected: boolean) {
    if (selfAffected) {
      queryClient.clear();
      notify.info(`Your account was ${verb.toLowerCase()} — you have been signed out.`);
      navigate('/login', { replace: true });
      return;
    }
    queryClient.invalidateQueries({ queryKey: usersQueryKey });
    notify.success(`${verb} ${affected} user(s).`);
  }

  const fail = (error: Error) => notify.failure(error.message);
  const session = () => queryClient.getQueryData<SessionUser>(sessionQueryKey);

  const block = useMutation({
    mutationFn: blockUsers,
    onSuccess: (res, ids) => complete(res.affected, 'Blocked', !!session() && ids.includes(session()!.id)),
    onError: fail,
  });

  const unblock = useMutation({
    mutationFn: unblockUsers,
    onSuccess: (res) => complete(res.affected, 'Unblocked', false),
    onError: fail,
  });

  const remove = useMutation({
    mutationFn: deleteUsers,
    onSuccess: (res, ids) => complete(res.affected, 'Deleted', !!session() && ids.includes(session()!.id)),
    onError: fail,
  });

  const purge = useMutation({
    mutationFn: deleteUnverified,
    onSuccess: (res) => complete(res.affected, 'Deleted', session()?.status === 'unverified'),
    onError: fail,
  });

  return { block, unblock, remove, purge };
}