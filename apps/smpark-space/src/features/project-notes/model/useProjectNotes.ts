'use client';

import { useQuery } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';

import { loadProjectNotes } from '../api/projectNotes';

/**
 * 주인만 보는 면접 노트. 주인인지는 리소스 서버가 정하고, 아니면 내용을 아예 보내지 않는다.
 * smpark 계정이 아니면 묻지도 않는다.
 */
export const useProjectNotes = () => {
  const { data: session, status } = useSession();
  const isSmpark = session?.provider === 'smpark' && !session.error;
  const query = useQuery({
    // 다른 사람이 로그인하면 앞 사람의 것이 보이지 않게 계정을 열쇠에 넣는다
    queryKey: ['project-notes', session?.user.id],
    queryFn: loadProjectNotes,
    enabled: isSmpark,
    // 파일을 올릴 때만 바뀐다. 장을 옮길 때마다 다시 받지 않는다
    staleTime: Infinity,
    retry: 1,
  });
  return {
    data: query.data,
    isError: query.isError,
    refetch: query.refetch,
    isSmpark,
    isChecking: status === 'loading',
  };
};
