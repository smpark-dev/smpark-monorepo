import { useEffect } from 'react';

/** 새 글을 화면에서 봤을 때 읽었다고 알린다. 다른 탭을 보고 있으면 돌아왔을 때 알린다 */
export const useReadWhenSeen = ({ markRead }: { markRead: () => void }, hasUnread: boolean) => {
  useEffect(() => {
    if (!hasUnread) return undefined;
    const read = () => {
      if (document.visibilityState === 'visible') markRead();
    };
    read();
    document.addEventListener('visibilitychange', read);
    return () => document.removeEventListener('visibilitychange', read);
  }, [markRead, hasUnread]);
};
