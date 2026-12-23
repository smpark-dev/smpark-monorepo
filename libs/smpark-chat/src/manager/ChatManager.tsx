import { useEffect, useState } from 'react';

import '../styles/theme.css';
import '../styles/dialog.css';
import './manager.css';

import { Conversation } from './Conversation';
import { RoomList } from './RoomList';
import { useChatState } from './useChatState';
import { useDisconnected } from './useDisconnected';

import type { Manager } from '../core';
import type { ReactNode } from 'react';

export type ChatManagerProps = {
  manager: Manager;
  /** 열어 둔 방. 주소에 적어 두면 새로고침과 뒤로 가기가 그대로 된다 */
  roomId?: string;
  onSelect: (roomId?: string) => void;
  /** 방문자가 보던 화면의 주소를 알아보기 쉬운 말로 바꾼다 */
  renderPage?: (page: string) => ReactNode;
};

/** 답하는 사람의 화면. 왼쪽은 목록, 오른쪽은 대화. 놓인 자리를 가득 채운다 */
export const ChatManager = ({
  manager,
  roomId,
  onSelect,
  renderPage = (page) => page,
}: ChatManagerProps) => {
  const { rooms, loaded, thread, connection } = useChatState(manager);
  // 쓰다 만 답은 방마다 남겨 둔다. 다른 사람에게 잘못 보내지 않게 한다
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const disconnected = useDisconnected(connection);

  useEffect(() => {
    manager.open(roomId);
    return () => manager.open(undefined);
  }, [manager, roomId]);

  return (
    <div className='smpChat smpChat__view smpChat__manager' data-open={Boolean(roomId)}>
      <RoomList rooms={rooms} loaded={loaded} roomId={roomId} onSelect={onSelect} />
      {roomId && thread?.roomId === roomId ? (
        <Conversation
          key={roomId}
          manager={manager}
          thread={thread}
          room={rooms.find(({ id }) => id === roomId)}
          online={connection === 'online'}
          draft={drafts[roomId] ?? ''}
          onDraft={(draft) => setDrafts((all) => ({ ...all, [roomId]: draft }))}
          onBack={() => onSelect(undefined)}
          renderPage={renderPage}
        />
      ) : (
        <p className='smpChat__dialog__empty smpChat__section__managerDialog'>
          왼쪽에서 대화를 골라 주세요.
        </p>
      )}
      <p className='smpChat__dialog__offline' role='status'>
        {disconnected && '다시 연결하고 있어요'}
      </p>
    </div>
  );
};
